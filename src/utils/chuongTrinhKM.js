import { docSuKien, docSuaGoc, moc } from '../data/suKienKM';
import { GIAM_FLASH_TOI_DA, laBlackFriday, laDacBiet, laFlashSale, thoiGianBlackFriday, thoiGianSieuSale } from './nhanMau';

// Áp phần admin đã sửa (tên, banner, tạm ẩn) lên 1 sự kiện có sẵn; coSan: true để thẻ hiện nút Sửa + Khôi phục
// goc: dữ liệu mở sẵn trong hộp Sửa sự kiện (cùng dạng sự kiện tự tạo: ngày 'YYYY-MM-DD', giờ 'HH:MM', id mẫu)
const hai = (n) => String(n).padStart(2, '0');
const ngayChu = (ms) => { const d = new Date(ms); return `${d.getFullYear()}-${hai(d.getMonth() + 1)}-${hai(d.getDate())}`; };
const gioChu = (ms) => { const d = new Date(ms); return `${hai(d.getHours())}:${hai(d.getMinutes())}`; };
const apSuaGoc = (c) => {
    const s = docSuaGoc(c.id);
    const goc = {
        ten: c.ten,
        batDau: ngayChu(c.batDau),
        gioBatDau: gioChu(c.batDau),
        ketThuc: ngayChu(c.ketThuc),
        gioKetThuc: gioChu(c.ketThuc),
        giam: parseInt(c.giam, 10) || 0,
        dsMau: c.dsMau.map((m) => m.id),
        ...s,
        id: c.id,
        coSan: true,
    };
    return { ...c, coSan: true, daSua: !!s, ten: s?.ten || c.ten, anh: s?.anh || undefined, tat: !!s?.tat, goc };
};

// Các chương trình khuyến mãi theo thời gian (dùng ở trang quản trị Tổng quan và Khuyến mãi).
// Cuối danh sách là các sự kiện admin tự tạo (data/suKienKM.js, tuTao: true, có ảnh banner riêng ở anh).
// Thời gian và cách chọn mẫu lấy từ utils/nhanMau.js (Siêu sale, Black Friday) và utils/flashSale.js (Flash Sale đổi mẫu mỗi ngày).
//   trangThai: 'dang-chay' | 'sap-dien-ra' | 'da-ket-thuc'
export const layChuongTrinh = (dsMau, bayGio = Date.now()) => {
    const dauNgay = new Date(bayGio);
    dauNgay.setHours(0, 0, 0, 0);
    const mauBF = dsMau.filter(laBlackFriday);
    return [
        {
            id: 'sieu-sale',
            ten: 'Siêu sale mẫu website',
            nhan: 'Siêu sale',
            giam: '50%',
            ...thoiGianSieuSale(),
            dsMau: dsMau.filter(laDacBiet),
        },
        {
            id: 'black-friday',
            ten: 'Black Friday',
            nhan: 'Black Friday',
            giam: `${Math.max(0, ...mauBF.map((m) => m.blackFridayGiam))}%`,
            ...thoiGianBlackFriday(),
            dsMau: mauBF,
        },
        {
            id: 'flash-sale',
            ten: 'Flash sale 24h',
            nhan: 'Flash sale',
            giam: `${GIAM_FLASH_TOI_DA}%`,
            batDau: dauNgay.getTime(),
            ketThuc: dauNgay.getTime() + 86400000 - 1000,
            dsMau: dsMau.filter(laFlashSale),
        },
    ].map(apSuaGoc).concat([
        ...docSuKien().map((k) => ({
            id: k.id,
            ten: k.ten,
            nhan: k.ten,
            giam: `${k.giam ?? 0}%`,
            ...moc(k),
            dsMau: dsMau.filter((m) => (k.dsMau ?? []).includes(m.id)),
            anh: k.anh,
            tuTao: true,
            tat: !!k.tat,
            goc: k,
        })),
    ]).map((c) => ({ ...c, trangThai: bayGio < c.batDau ? 'sap-dien-ra' : bayGio > c.ketThuc ? 'da-ket-thuc' : 'dang-chay' }));
};

// Chương trình nổi bật để hiện ở Tổng quan: đang chạy và nhiều mẫu áp dụng nhất (không có thì lấy chương trình sắp diễn ra gần nhất)
export const chuongTrinhNoiBat = (dsMau, bayGio = Date.now()) => {
    const ds = layChuongTrinh(dsMau, bayGio);
    return (
        ds.filter((c) => !c.tat && c.trangThai === 'dang-chay' && c.dsMau.length).sort((a, b) => b.dsMau.length - a.dsMau.length)[0] ??
        ds.filter((c) => !c.tat && c.trangThai === 'sap-dien-ra').sort((a, b) => a.batDau - b.batDau)[0] ??
        null
    );
};
