import { dinhDangGia } from '../utils/chuyenDoi';
import { doc, ghi } from '../utils/luuTru';
import { GIA_TRI_VOUCHER, timVoucher } from '../utils/voucherDiem';
import { kiemTraMaSinhNhat } from './quaTang';

// Mã giảm giá dùng ở trang Giỏ hàng. Chưa có backend nên mã chỉ kiểm tra ở trình duyệt.
// Admin thêm / sửa / tắt mã ở trang /admin/khuyen-mai: danh sách lưu ở localStorage (KHOA_MA_GIAM), chưa sửa lần nào thì dùng danh sách mặc định dưới đây.
//   kieu          : 'phan-tram' (giảm theo %) hoặc 'tien' (giảm số tiền cố định)
//   giaTri        : số % hoặc số tiền giảm
//   giamToiDa     : (tùy chọn) giảm nhiều nhất bao nhiêu tiền, cho mã giảm theo %
//   donToiThieu   : (tùy chọn) tạm tính tối thiểu
//   soMauToiThieu : (tùy chọn) số mẫu tối thiểu trong giỏ
//   hetHan        : (tùy chọn) ngày hết hạn 'YYYY-MM-DD', sau ngày này mã không dùng được
//   tat           : (tùy chọn) true = admin tạm tắt, khách nhập sẽ báo mã không còn hiệu lực
const MA_MAC_DINH = [
    { ma: 'WELCOME10', moTa: 'Giảm 10%, tối đa 100.000 đ', kieu: 'phan-tram', giaTri: 10, giamToiDa: 100000 },
    { ma: 'GIAM50K', moTa: 'Giảm 50.000 đ cho đơn từ 300.000 đ', kieu: 'tien', giaTri: 50000, donToiThieu: 300000 },
    { ma: 'COMBO20', moTa: 'Giảm 20% khi mua từ 2 mẫu', kieu: 'phan-tram', giaTri: 20, soMauToiThieu: 2 },
    { ma: 'HE2025', moTa: 'Ưu đãi hè 2025', kieu: 'phan-tram', giaTri: 15, hetHan: '2025-08-31' },
];

// Mã gợi ý hiện dưới ô nhập, bấm vào là điền sẵn
export const MA_GOI_Y = 'WELCOME10';

// Số tiền mã giảm được cho 1 tạm tính (không giảm quá số tiền của đơn)
const tinhTienGiam = (m, tamTinh) => {
    let giam = m.kieu === 'phan-tram' ? Math.round((tamTinh * m.giaTri) / 100) : m.giaTri;
    if (m.giamToiDa) giam = Math.min(giam, m.giamToiDa);
    return Math.min(giam, tamTinh);
};

// Kiểm tra mã với giỏ hàng hiện tại.
// Trả về { ok: true, ma, moTa, giam } hoặc { ok: false, loi } (loi là câu báo cho người dùng)
export const kiemTraMa = (nhap, { tamTinh, soMau, email, giaMax }) => {
    const ma = nhap.trim().toUpperCase();
    if (!ma) return { ok: false, loi: 'Vui lòng nhập mã giảm giá' };
    const m = docMaGiam().find((x) => x.ma === ma);
    if (!m) {
        // Không phải mã của admin: thử voucher sinh nhật (giảm 75% mẫu đắt nhất trong giỏ), rồi voucher đổi từ điểm thưởng
        const sn = kiemTraMaSinhNhat(email, ma, giaMax);
        if (sn) return sn;
        const v = timVoucher(email, ma);
        if (!v) return { ok: false, loi: `Mã "${ma}" không tồn tại` };
        if (v.daDung) return { ok: false, loi: `Mã ${ma} đã được dùng cho đơn #${v.daDung.maDon}` };
        return { ok: true, ma, moTa: `Voucher điểm thưởng ${dinhDangGia(GIA_TRI_VOUCHER)}`, giam: Math.min(GIA_TRI_VOUCHER, tamTinh), voucherDiem: true };
    }
    if (m.tat) return { ok: false, loi: `Mã ${ma} hiện không còn hiệu lực` };
    if (m.hetHan && new Date() > new Date(`${m.hetHan}T23:59:59`)) {
        return { ok: false, loi: `Mã ${ma} đã hết hạn ngày ${m.hetHan.split('-').reverse().join('/')}` };
    }
    if (m.donToiThieu && tamTinh < m.donToiThieu) return { ok: false, loi: `Mã ${ma} chỉ áp dụng cho đơn từ ${dinhDangGia(m.donToiThieu)}` };
    if (m.soMauToiThieu && soMau < m.soMauToiThieu) return { ok: false, loi: `Mã ${ma} cần mua từ ${m.soMauToiThieu} mẫu trở lên` };
    return { ok: true, ma, moTa: m.moTa, giam: tinhTienGiam(m, tamTinh) };
};

// ===== Quản trị mã giảm giá (/admin/khuyen-mai) =====
export const KHOA_MA_GIAM = 'wd_ma_giam';
export const SU_KIEN_DOI_MA = 'wd-ma-giam-doi';
export const docMaGiam = () => {
    const ds = doc(KHOA_MA_GIAM, null);
    return Array.isArray(ds) ? ds : MA_MAC_DINH;
};
const ghiMaGiam = (ds) => {
    ghi(KHOA_MA_GIAM, ds);
    window.dispatchEvent(new Event(SU_KIEN_DOI_MA));
};
// Mô tả tự sinh từ điều kiện của mã (hiện ở giỏ hàng và trang quản trị)
export const moTaMa = (m) => {
    const phan = [m.kieu === 'phan-tram' ? `Giảm ${m.giaTri}%` : `Giảm ${dinhDangGia(m.giaTri)}`];
    if (m.kieu === 'phan-tram' && m.giamToiDa) phan.push(`tối đa ${dinhDangGia(m.giamToiDa)}`);
    if (m.donToiThieu) phan.push(`đơn từ ${dinhDangGia(m.donToiThieu)}`);
    if (m.soMauToiThieu) phan.push(`mua từ ${m.soMauToiThieu} mẫu`);
    return phan.join(', ');
};
export const hetHanMa = (m) => !!m.hetHan && new Date() > new Date(`${m.hetHan}T23:59:59`);
// Lưu mã (thêm mới hoặc sửa theo maCu). Trả về câu lỗi nếu trùng mã, null nếu lưu được
export const luuMaGiam = (m, maCu) => {
    const ds = docMaGiam();
    if (m.ma !== maCu && ds.some((x) => x.ma === m.ma)) return `Mã ${m.ma} đã tồn tại`;
    const moi = { ...m, moTa: m.moTa?.trim() || moTaMa(m) };
    ghiMaGiam(maCu ? ds.map((x) => (x.ma === maCu ? moi : x)) : [moi, ...ds]);
    return null;
};
export const xoaMaGiam = (ma) => ghiMaGiam(docMaGiam().filter((x) => x.ma !== ma));
export const batTatMaGiam = (ma) => ghiMaGiam(docMaGiam().map((x) => (x.ma === ma ? { ...x, tat: !x.tat } : x)));
