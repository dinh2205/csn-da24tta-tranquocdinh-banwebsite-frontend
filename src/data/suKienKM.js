import { useState } from 'react';
import { doc, ghi } from '../utils/luuTru';
import { useDongBo } from '../utils/useDongBo';
import { SU_KIEN_CO_SAN } from './suKienCoSan';
import { BAT_TET } from '../utils/batTet';

// Sự kiện khuyến mãi admin TỰ TẠO theo chủ đề (vd 20/11, Tết, Noel) ở trang /admin/khuyen-mai.
// Hiện thành 1 tab trong khối Khuyến mãi ở Trang chủ (banner, màu nền, màu nhấn, đếm ngược, các mẫu áp dụng)
// và thành 1 thẻ sự kiện trong trang quản trị. Lưu trên trình duyệt (chưa có backend):
//   wd_su_kien_km: [{ id, ten, anh, batDau, ketThuc, giam, mauNen, mauNhan, dsMau, tat }]
//     anh       : banner dạng data URL (đã nén webp lúc tải lên)
//     batDau    : ngày 'YYYY-MM-DD' + gioBatDau 'HH:MM' (mặc định 00:00), ketThuc: ngày 'YYYY-MM-DD' + gioKetThuc 'HH:MM' (mặc định 23:59, tính tới giây 59)
//     mauNen    : màu nền khối khuyến mãi, mauNhan: màu tab đang chọn, ô đếm ngược, nút
//     dsMau     : id các mẫu áp dụng; tat: true = tạm ẩn khỏi Trang chủ
//     mauThe    : màu thân thẻ mẫu trong sự kiện; anhNhan: logo nhãn gắn góc phải ảnh thẻ (data URL, nền trong suốt được)
//     giam      : % giảm THẬT: trong thời gian sự kiện, giá mẫu áp dụng = giá gốc × (100 − giam)% (apGiaSuKien)
export const KHOA_SU_KIEN = 'wd_su_kien_km';
export const SU_KIEN_DOI_SK = 'wd-su-kien-km-doi';

// SỰ KIỆN CÓ SẴN (data/suKienCoSan.js): khai báo trong mã nguồn nên trình duyệt nào / xóa localStorage vẫn có.
// docSuKien gộp: sự kiện đã lưu trên trình duyệt (admin sửa thì bản lưu cùng id ghi đè bản có sẵn) + sự kiện có sẵn chưa lưu, chưa bị xóa.
// Admin xóa sự kiện có sẵn thì ghi id vào wd_su_kien_da_xoa để không tự hiện lại
const KHOA_DA_XOA = 'wd_su_kien_da_xoa';
const docDaXoa = () => {
    const ds = doc(KHOA_DA_XOA, []);
    return Array.isArray(ds) ? ds : [];
};
export const docSuKien = () => {
    const daLuu = doc(KHOA_SU_KIEN, []);
    const ds = Array.isArray(daLuu) ? daLuu : [];
    const daXoa = docDaXoa();
    const coSan = SU_KIEN_CO_SAN.filter((s) => !daXoa.includes(s.id) && !ds.some((x) => x.id === s.id));
    return [...coSan, ...ds].filter((s) => BAT_TET || s.id !== 'sk-tet');
};
// Trả về false khi không lưu được (thường do ảnh banner quá nặng, hết dung lượng trình duyệt)
export const luuSuKien = (ds) => {
    const ok = ghi(KHOA_SU_KIEN, ds);
    if (ok) window.dispatchEvent(new Event(SU_KIEN_DOI_SK));
    return ok;
};
export const xoaSuKien = (id) => {
    if (SU_KIEN_CO_SAN.some((s) => s.id === id)) ghi(KHOA_DA_XOA, [...new Set([...docDaXoa(), id])]);
    const daLuu = doc(KHOA_SU_KIEN, []);
    return luuSuKien((Array.isArray(daLuu) ? daLuu : []).filter((s) => s.id !== id));
};

// SỬA SỰ KIỆN CÓ SẴN (Siêu sale, Black Friday, Flash sale – khai báo trong utils/nhanMau.js): admin sửa trong cùng hộp
// "Sửa sự kiện" như sự kiện tự tạo, phần sửa ghi đè lên bản gốc:
//   wd_su_kien_goc: { [id]: { ten, anh, batDau, gioBatDau, ketThuc, gioKetThuc, giam, dsMau, tat } }
//     sieu-sale    : tên, banner, thời gian, tạm ẩn (mẫu = các mẫu giảm đúng 50%, đổi bằng cách sửa giá mẫu)
//     black-friday : tên, banner, thời gian, % giảm, mẫu áp dụng, tạm ẩn
//     flash-sale   : tên, banner, tạm ẩn (tự đổi 5 mẫu mỗi ngày nên không chọn thời gian / mẫu)
export const KHOA_SUA_GOC = 'wd_su_kien_goc';
const docTatCaSuaGoc = () => {
    const o = doc(KHOA_SUA_GOC, {});
    return o && typeof o === 'object' && !Array.isArray(o) ? o : {};
};
export const docSuaGoc = (id) => docTatCaSuaGoc()[id] ?? null;
export const luuSuaGoc = (id, sua) => {
    const ok = ghi(KHOA_SUA_GOC, { ...docTatCaSuaGoc(), [id]: sua });
    if (ok) window.dispatchEvent(new Event(SU_KIEN_DOI_SK));
    return ok;
};
// Bỏ phần đã sửa, trả sự kiện có sẵn về như ban đầu
export const khoiPhucGoc = (id) => {
    const { [id]: _bo, ...conLai } = docTatCaSuaGoc();
    const ok = ghi(KHOA_SUA_GOC, conLai);
    if (ok) window.dispatchEvent(new Event(SU_KIEN_DOI_SK));
    return ok;
};

// gioBatDau / gioKetThuc: giờ 'HH:MM' admin chọn (sự kiện cũ chưa có giờ thì tính từ 00:00 tới 23:59)
export const moc = (s) => ({
    batDau: new Date(`${s.batDau}T${s.gioBatDau || '00:00'}:00`).getTime(),
    ketThuc: new Date(`${s.ketThuc}T${s.gioKetThuc || '23:59'}:59`).getTime(),
});

// Danh sách sự kiện tự tạo, tự cập nhật khi admin sửa (cùng tab hoặc tab khác)
export function useSuKienKM() {
    const [ds, setDs] = useState(docSuKien);
    useDongBo(KHOA_SU_KIEN, SU_KIEN_DOI_SK, () => setDs(docSuKien()));
    // Sửa sự kiện có sẵn ở tab khác cũng vẽ lại
    const [, setPhien] = useState(0);
    useDongBo(KHOA_SUA_GOC, SU_KIEN_DOI_SK, () => setPhien((p) => p + 1));
    return ds;
}

// Màu chữ đọc rõ trên 1 màu nền (nền sáng → chữ xanh đậm, nền tối → chữ trắng)
export const chuTren = (hex) => {
    const n = parseInt(String(hex).replace('#', ''), 16);
    const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    return 0.299 * r + 0.587 * g + 0.114 * b > 160 ? '#0b1f4d' : '#ffffff';
};

// Nền khối: màu chủ đề, hai mép trên dưới tối hơn một chút cho có chiều sâu
export const nenKhoi = (mau) => `linear-gradient(180deg, color-mix(in srgb, ${mau} 78%, black), ${mau} 45%, color-mix(in srgb, ${mau} 78%, black))`;

// Nén ảnh người dùng chọn (banner, logo nhãn): thu về rộng tối đa rongToiDa px, lưu webp (nhẹ để vừa bộ nhớ trình duyệt)
export const nenAnh = (tep, rongToiDa = 2400) =>
    new Promise((xong, loi) => {
        const dt = new FileReader();
        dt.onerror = () => loi(new Error('Không đọc được ảnh'));
        dt.onload = () => {
            const anh = new Image();
            anh.onerror = () => loi(new Error('Tệp không phải ảnh'));
            anh.onload = () => {
                const ti = Math.min(1, rongToiDa / anh.width);
                const c = document.createElement('canvas');
                c.width = Math.round(anh.width * ti);
                c.height = Math.round(anh.height * ti);
                c.getContext('2d').drawImage(anh, 0, 0, c.width, c.height);
                xong({ anh: c.toDataURL('image/webp', 0.82), rong: c.width, cao: c.height });
            };
            anh.src = dt.result;
        };
        dt.readAsDataURL(tep);
    });

// Đang trong thời gian sự kiện (và không tạm ẩn)?
export const dangDienRa = (s, bayGio = Date.now()) => {
    const { batDau, ketThuc } = moc(s);
    return !s.tat && bayGio >= batDau && bayGio <= ketThuc;
};

// Sự kiện chưa kết thúc (đang diễn ra hoặc sắp diễn ra) và không tạm ẩn
export const chuaKetThuc = (s, bayGio = Date.now()) => !s.tat && bayGio <= moc(s).ketThuc;

// ÁP GIÁ SỰ KIỆN cho danh sách mẫu (gọi ở data/mauWeb.js mỗi lần làm mới mẫu).
// Mẫu đã chọn vào 1 sự kiện tự tạo CHƯA KẾT THÚC thì thuộc RIÊNG sự kiện đó: gắn suKienTuTao (thẻ đổi màu + nhãn sự kiện)
// nên không hiện ở Siêu sale / Flash Sale / Black Friday (xem utils/nhanMau.js) hay sự kiện khác.
//  - Đang diễn ra: giaGoc = giá gốc, gia = giảm đúng giam % (làm tròn nghìn)
//  - Sắp diễn ra: giữ giá gốc (bỏ giảm giá của sự kiện khác), chờ tới giờ mới giảm
// 1 mẫu nằm ở nhiều sự kiện thì ưu tiên sự kiện đang diễn ra giảm nhiều nhất, rồi sự kiện sắp diễn ra gần nhất.
export const apGiaSuKien = (ds, bayGio = Date.now()) => {
    const conHan = docSuKien().filter((s) => chuaKetThuc(s, bayGio));
    if (conHan.length === 0) return ds;
    return ds.map((m) => {
        const sk = conHan
            .filter((s) => (s.dsMau ?? []).includes(m.id))
            .sort((a, b) => Number(dangDienRa(b, bayGio)) - Number(dangDienRa(a, bayGio)) || (b.giam ?? 0) - (a.giam ?? 0) || moc(a).batDau - moc(b).batDau)[0];
        if (!sk) return m;
        const goc = m.giaGoc || m.gia;
        const nhan = { id: sk.id, ten: sk.ten, anhNhan: sk.anhNhan, mauThe: sk.mauThe, mauNhan: sk.mauNhan, sapDienRa: !dangDienRa(sk, bayGio) };
        const giaDaNghi = m.giaDaNghi ?? { gia: m.gia, giaGoc: m.giaGoc };
        if (nhan.sapDienRa) return { ...m, gia: goc, giaGoc: null, suKienTuTao: nhan, giaDaNghi };
        // giamTheoMau: (tùy chọn) mức giảm riêng từng mẫu, vd Giáng Sinh giảm 20–50%; không có thì dùng giam chung
        const giam = Math.min(100, Math.max(0, Number(sk.giamTheoMau?.[m.id] ?? sk.giam) || 0));
        if (!giam) return { ...m, gia: goc, giaGoc: null, suKienTuTao: nhan, giaDaNghi };
        // giaDaNghi: giá đã khai báo, để form sửa mẫu ở trang quản trị không lưu nhầm giá sự kiện
        return { ...m, giaGoc: goc, gia: Math.round((goc * (100 - giam)) / 100 / 1000) * 1000, suKienTuTao: nhan, giaDaNghi: m.giaDaNghi ?? { gia: m.gia, giaGoc: m.giaGoc } };
    });
};
