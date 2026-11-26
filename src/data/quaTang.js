import { mauGoc } from './mauWeb';
import { tinhTienDon } from './donHang';
import { doc, ghi } from '../utils/luuTru';

// QUÀ TẶNG KHÁCH HÀNG (chưa có backend nên lưu trên trình duyệt):
//  1. Khách thân thiết: tổng chi tiêu đủ MOC_CHI_TIEU (3,5 triệu) thì khách được tự chọn 1 mẫu giá tới GIA_MAU_QUA (300k) miễn phí
//     (thiệp quà hiện khi mở web + dải nhắc ở Tài khoản → Tổng quan).
//     Quà là 1 đơn giá 0 đ có quaTang: true → hiện trong Đơn hàng của khách, tải mã nguồn như mẫu đã mua.
//  2. Sinh nhật: đúng ngày sinh (hồ sơ tài khoản) web tặng 1 mẫu (khách tự chọn) + 1 voucher giảm GIAM_SINH_NHAT % cho đơn từ 500k,
//     dùng 1 lần, hạn HAN_VOUCHER_SN ngày. Khách mở web sẽ thấy thiệp chúc mừng sinh nhật kèm mã (components/chung/ThiepQua.jsx).
// Quà sinh nhật = TẶNG 1 MẪU (giá tới GIA_MAU_QUA, khách tự chọn trong thiệp) + VOUCHER giảm GIAM_SINH_NHAT % cho 1 đơn từ DON_TOI_THIEU_SN
export const GIAM_SINH_NHAT = 30;
export const DON_TOI_THIEU_SN = 500000;
export const HAN_VOUCHER_SN = 7;
// Chống gian lận: ngày sinh chỉ đặt 1 lần (TaiKhoanContext) và phải được XÁC MINH: khách tải ảnh giấy tờ (Thông tin cá nhân),
// admin xem rồi Duyệt / Từ chối (Quản trị → Khách hàng), duyệt xong ảnh bị xóa. xacMinhNgaySinh: 'cho-duyet' | 'da-duyet' | 'tu-choi'

// ===== Tài khoản khách mẫu để chạy thử: 10 đơn, chi tiêu 4,9 triệu, sinh nhật 24/11 =====
// Đăng nhập: truclam@gmail.com / truclam123 (tài khoản test)
export const TAI_KHOAN_DEMO = {
    hoTen: 'Trúc Lam',
    email: 'truclam@gmail.com',
    sdt: '0900000010',
    matKhau: 'truclam123',
    ngaySinh: '2001-11-24',
    xacMinhNgaySinh: 'da-duyet',
    gioiTinh: 'nu',
    anh: '',
};
// 10 đơn có sẵn của khách mẫu (mỗi đơn 1 mẫu, tổng 4.900.000 đ ≥ mốc 3,5 triệu), luôn có kể cả khi xóa dữ liệu trình duyệt
const GIA_DON_DEMO = 490000;
const DS_MAU_DEMO = ['BHNovaTech', 'BHTechBazaar', 'BHLunaFashion', 'BHLocoFashion', 'BHMocVan', 'BHElearn', 'BHGlowSkin', 'GTDaiKim', 'GTSouth', 'GTVietRoof'];
const NGAY_DON = ['2026-11-02', '2026-11-03', '2026-11-05', '2026-11-07', '2026-11-09', '2026-11-11', '2026-11-13', '2026-11-15', '2026-11-18', '2026-11-20'];
export const DON_CO_SAN = DS_MAU_DEMO.map((id) => mauGoc.find((m) => m.id === id))
    .filter(Boolean)
    .map((m, i) => ({
        ma: `DHVIP${String(i + 1).padStart(2, '0')}`,
        email: TAI_KHOAN_DEMO.email,
        ngay: NGAY_DON[i],
        // giá cố định 490.000 đ / đơn (tổng 4,9 triệu = đủ 1 mốc quà): không lấy giá mẫu hiện tại, đổi bảng giá không làm tăng số quà
        items: [{ id: m.id, gia: GIA_DON_DEMO }],
        nguoiMua: { hoTen: TAI_KHOAN_DEMO.hoTen, sdt: TAI_KHOAN_DEMO.sdt, ghiChu: '' },
        trangThai: 'da-thanh-toan',
        coSan: true,
    }));

// ===== 1. Khách thân thiết: chi tiêu đủ mốc thì được TỰ CHỌN 1 mẫu miễn phí =====
// Cứ mỗi MOC_CHI_TIEU tổng chi tiêu (không tính đơn quà) = 1 quà; khách chọn 1 mẫu giá tới GIA_MAU_QUA mà mình chưa có
export const MOC_CHI_TIEU = 3500000;
export const GIA_MAU_QUA = 300000;
export const tongChiTieu = (dsDon, email) => dsDon.filter((d) => d.email === email && !d.quaTang).reduce((t, d) => t + tinhTienDon(d).tong, 0);
export const demMauDaMua = (dsDon, email) => dsDon.filter((d) => d.email === email && !d.quaTang).reduce((t, d) => t + d.items.length, 0);
// Quà tri ân VIP đã nhận (không tính mẫu tặng sinh nhật)
export const quaDaNhan = (dsDon, email) => dsDon.filter((d) => d.email === email && d.quaTang && !d.quaSinhNhat);
// Còn bao nhiêu quà khách chưa chọn
export const quaConNo = (dsDon, email) => Math.max(0, Math.floor(tongChiTieu(dsDon, email) / MOC_CHI_TIEU) - quaDaNhan(dsDon, email).length);
// Mẫu được chọn làm quà: đang bán, giá tới GIA_MAU_QUA, khách chưa có (rẻ → đắt)
export const mauChonQua = (dsMau, dsDon, email) => {
    const daCo = new Set(dsDon.filter((d) => d.email === email).flatMap((d) => d.items.map((it) => it.id)));
    return dsMau.filter((m) => !m.daAn && m.gia > 1000 && m.gia <= GIA_MAU_QUA && !daCo.has(m.id)).sort((a, b) => b.gia - a.gia);
};

// COMBO QUÀ VIP: ghép từng cặp mẫu được chọn (đắt nhất với rẻ nhất còn lại) → các combo 2 mẫu giá trị gần bằng nhau
export const comboQua = (dsMau, dsDon, email) => {
    const ds = mauChonQua(dsMau, dsDon, email);
    return Array.from({ length: Math.floor(ds.length / 2) }, (_, i) => [ds[i], ds[ds.length - 1 - i]]);
};

// Đơn quà tặng: giá 0 đ, đã thanh toán, ghi chú lý do
// sinhNhat: true = mẫu tặng sinh nhật (ghi chú khác, không trừ vào quà VIP)
export const taoDonQua = (email, hoTen, mau, sinhNhat = false) => ({
    ma: `QT${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    email,
    ngay: new Date().toISOString().slice(0, 10),
    // mau: 1 mẫu hoặc mảng (combo 2 mẫu quà tri ân VIP)
    items: (Array.isArray(mau) ? mau : [mau]).map((m) => ({ id: m.id, gia: 0 })),
    nguoiMua: { hoTen, sdt: '', ghiChu: sinhNhat ? 'Quà sinh nhật: tặng 1 mẫu website' : `Quà tri ân VIP: combo 2 mẫu website (chi tiêu từ ${MOC_CHI_TIEU.toLocaleString('vi-VN')} đ)` },
    trangThai: 'da-thanh-toan',
    quaTang: true,
    ...(sinhNhat && { quaSinhNhat: true }),
    lucDat: new Date().toISOString(),
});

// ===== 2. Voucher sinh nhật =====
//   wd_voucher_sinh_nhat: { 'email': [{ ma, nam, ngayTao, hetHan, daDung?: { maDon, ngay } }] }
const KHOA_SN = 'wd_voucher_sinh_nhat';
const chuoiNgay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const docSN = () => doc(KHOA_SN, {});
// Điều kiện nhận quà sinh nhật: tài khoản đã có ít nhất 1 đơn ĐÃ THANH TOÁN (không tính đơn quà tặng)
export const soDonDaMua = (email) =>
    [...DON_CO_SAN, ...doc('wd_don_hang', [])].filter((d) => d.email === email && !d.quaTang && d.trangThai !== 'cho-xac-nhan' && d.trangThai !== 'da-huy').length;
export const voucherSinhNhat = (email) => (email ? docSN()[email] ?? [] : []);

// Hôm nay có phải sinh nhật không (so ngày + tháng của ngaySinh 'YYYY-MM-DD')
export const laSinhNhat = (ngaySinh, homNay = new Date()) => !!ngaySinh && ngaySinh.slice(5, 10) === chuoiNgay(homNay).slice(5, 10);
// TUẦN SINH NHẬT: từ đúng ngày sinh năm nay đến hết SO_NGAY_TUAN_SN - 1 ngày sau (vd sinh 24/11 → 24/11–30/11).
// Trong tuần này mới nhận được voucher: khách được duyệt giấy tờ trễ vài ngày vẫn có quà
export const SO_NGAY_TUAN_SN = 7;
export const trongTuanSinhNhat = (ngaySinh, homNay = new Date()) => {
    if (!ngaySinh) return false;
    const h = new Date(homNay.getFullYear(), homNay.getMonth(), homNay.getDate());
    const [, th, ng] = ngaySinh.split('-').map(Number);
    // Sinh nhật năm nay (nếu đầu năm mà sinh nhật cuối năm trước vẫn trong tuần thì xét năm trước)
    for (const nam of [h.getFullYear(), h.getFullYear() - 1]) {
        const cach = Math.round((h - new Date(nam, th - 1, ng)) / 86400000);
        if (cach >= 0 && cach < SO_NGAY_TUAN_SN) return true;
    }
    return false;
};

// Tài khoản theo email (đọc thẳng danh sách đã lưu; khách mẫu thì lấy bản có sẵn)
const layTaiKhoan = (email) => {
    const tk = doc('wd_tai_khoan', []).find((t) => t.email === email);
    return email === TAI_KHOAN_DEMO.email ? { ...TAI_KHOAN_DEMO, ...tk, xacMinhNgaySinh: tk?.xacMinhNgaySinh ?? TAI_KHOAN_DEMO.xacMinhNgaySinh } : tk;
};
// Ngày sinh đã được admin duyệt giấy tờ chưa
export const daXacMinhNS = (tk) => tk?.xacMinhNgaySinh === 'da-duyet';
// Tài khoản khác cùng họ tên + ngày sinh (đang chờ / đã duyệt): dấu hiệu 1 người dùng cùng giấy tờ cho nhiều tài khoản
const chuan = (t) => (t ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/\s+/g, ' ').trim();
export const trungGiayTo = (dsTaiKhoan, tk) =>
    dsTaiKhoan.filter((t) => t.email !== tk.email && t.ngaySinh === tk.ngaySinh && chuan(t.hoTen) === chuan(tk.hoTen) && ['cho-duyet', 'da-duyet'].includes(t.xacMinhNgaySinh));
// Hôm nay sinh nhật VÀ đủ điều kiện nhận quà (dùng cho nhãn ở trang quản trị)
export const duQuaSinhNhat = (tk) => !!tk?.testSinhNhat || (trongTuanSinhNhat(tk?.ngaySinh) && soDonDaMua(tk?.email) > 0 && daXacMinhNS(tk?.email === TAI_KHOAN_DEMO.email ? layTaiKhoan(tk.email) : tk));

// Gọi khi khách mở web: đúng ngày sinh mà năm nay chưa nhận thì tạo voucher. Trả về voucher năm nay (nếu có)
export const nhanVoucherSinhNhat = (user) => {
    if (!user?.email || user.vaiTro === 'admin') return null;
    const homNay = new Date();
    const nam = homNay.getFullYear();
    const ds = voucherSinhNhat(user.email);
    const tk = layTaiKhoan(user.email) ?? user;
    // CHẾ ĐỘ TEST (admin bật ở Quản trị → Khách hàng): luôn trong tuần sinh nhật, luôn có 1 voucher còn dùng được (dùng rồi thì tạo mã mới)
    if (tk?.testSinhNhat) {
        const conDung = ds.find((v) => v.adminTang && !v.daDung && homNay <= new Date(`${v.hetHan}T23:59:59`));
        if (conDung) return conDung;
        const het = new Date(homNay);
        het.setDate(het.getDate() + HAN_VOUCHER_SN);
        const moi = { ma: `SN30-${Math.random().toString(36).slice(2, 6).toUpperCase()}`, nam, ngayTao: chuoiNgay(homNay), hetHan: chuoiNgay(het), adminTang: true, test: true };
        ghi(KHOA_SN, { ...docSN(), [user.email]: [...ds, moi] });
        return moi;
    }
    // Voucher chỉ có giá trị khi ngày sinh đã được xác minh (hoặc admin tự tay tặng)
    const coDon = soDonDaMua(user.email) > 0;
    const coRoi = ds.find((v) => v.nam === nam && (v.adminTang || (coDon && daXacMinhNS(tk))));
    if (coRoi) return coRoi;
    if (!coDon || !trongTuanSinhNhat(user.ngaySinh, homNay) || !daXacMinhNS(tk) || ds.some((v) => v.nam === nam)) return null;
    const het = new Date(homNay);
    het.setDate(het.getDate() + HAN_VOUCHER_SN);
    const moi = { ma: `SN30-${Math.random().toString(36).slice(2, 6).toUpperCase()}`, nam, ngayTao: chuoiNgay(homNay), hetHan: chuoiNgay(het) };
    ghi(KHOA_SN, { ...docSN(), [user.email]: [...ds, moi] });
    return moi;
};

// Kiểm tra mã sinh nhật ở giỏ hàng: giảm GIAM_SINH_NHAT % tổng đơn (tamTinh), đơn phải từ DON_TOI_THIEU_SN
export const kiemTraMaSinhNhat = (email, ma, giaMax, tamTinh = 0) => {
    const v = voucherSinhNhat(email).find((x) => x.ma === ma);
    if (!v) return null;
    if (!v.adminTang && soDonDaMua(email) === 0) return { ok: false, loi: `Mã ${ma} chỉ dành cho khách đã mua ít nhất 1 đơn hàng` };
    if (!v.adminTang && !daXacMinhNS(layTaiKhoan(email))) return { ok: false, loi: `Mã ${ma} không hợp lệ: ngày sinh của tài khoản chưa được xác minh` };
    if (v.daDung) return { ok: false, loi: `Mã ${ma} đã được dùng cho đơn #${v.daDung.maDon}` };
    if (new Date() > new Date(`${v.hetHan}T23:59:59`)) return { ok: false, loi: `Mã ${ma} đã hết hạn ngày ${v.hetHan.split('-').reverse().join('/')}` };
    if (tamTinh < DON_TOI_THIEU_SN) return { ok: false, loi: `Mã ${ma} áp dụng cho đơn từ ${DON_TOI_THIEU_SN.toLocaleString('vi-VN')} đ` };
    return { ok: true, ma, moTa: `Quà sinh nhật: giảm ${GIAM_SINH_NHAT}% đơn từ 500k`, giam: Math.round((tamTinh * GIAM_SINH_NHAT) / 100 / 1000) * 1000, voucherSinhNhat: true };
};
// Admin tự tay tặng voucher sinh nhật (Quản trị → Khách hàng), bỏ qua điều kiện 30 ngày. adminTang: true.
// Năm nay đã có voucher admin tặng thì không tạo thêm. Thiệp tự mở khi khách vào web
export const tangVoucherSinhNhat = (email) => {
    const nam = new Date().getFullYear();
    const ds = voucherSinhNhat(email);
    if (ds.some((v) => v.nam === nam && v.adminTang)) return null;
    const homNay = new Date();
    const het = new Date(homNay);
    het.setDate(het.getDate() + HAN_VOUCHER_SN);
    const moi = { ma: `SN30-${Math.random().toString(36).slice(2, 6).toUpperCase()}`, nam, ngayTao: chuoiNgay(homNay), hetHan: chuoiNgay(het), adminTang: true };
    // Bỏ voucher không hợp lệ năm nay (nếu có) để thiệp hiện đúng mã mới
    ghi(KHOA_SN, { ...docSN(), [email]: [...ds.filter((v) => v.nam !== nam), moi] });
    return moi;
};
export const daTangVoucherSN = (email) => voucherSinhNhat(email).some((v) => v.nam === new Date().getFullYear() && v.adminTang);

export const dungMaSinhNhat = (email, ma, maDon) => {
    const tat = docSN();
    if (!tat[email]) return;
    tat[email] = tat[email].map((v) => (v.ma === ma ? { ...v, daDung: { maDon, ngay: chuoiNgay(new Date()) } } : v));
    ghi(KHOA_SN, tat);
};

// Đánh dấu đã nhận mẫu tặng sinh nhật (mỗi voucher 1 mẫu)
export const ghiMauSinhNhat = (email, ma, mau, maDon) => {
    const tat = docSN();
    if (!tat[email]) return;
    tat[email] = tat[email].map((v) => (v.ma === ma ? { ...v, mauQua: { id: mau.id, ten: mau.ten, maDon } } : v));
    ghi(KHOA_SN, tat);
};

// ===== Thiệp đã xem (để không hiện lại mỗi lần mở trang) =====
const KHOA_DA_XEM = 'wd_thiep_da_xem';
export const daXemThiep = (id) => doc(KHOA_DA_XEM, []).includes(id);
export const danhDauXemThiep = (id) => ghi(KHOA_DA_XEM, [...new Set([...doc(KHOA_DA_XEM, []), id])]);
