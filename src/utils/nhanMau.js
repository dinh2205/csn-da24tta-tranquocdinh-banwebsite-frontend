import { docSuaGoc, moc } from '../data/suKienKM';

// Nhãn của mẫu: dùng chung cho thẻ, bộ lọc và trang chi tiết

export const laKhuyenMai = (mau) => !!mau.giaGoc && mau.giaGoc > mau.gia;

// Phần trăm giảm, làm tròn
export const phanTramGiam = (mau) => (laKhuyenMai(mau) ? Math.round((1 - mau.gia / mau.giaGoc) * 100) : 0);

// Siêu sale: sự kiện đặc biệt, chỉ mẫu giảm ĐÚNG GIAM_DAC_BIET %.
export const GIAM_DAC_BIET = 50;
// Mẫu đang thuộc sự kiện admin tự tạo (suKienTuTao) thì không tính vào Siêu sale / Flash Sale / Black Friday
export const laDacBiet = (mau) => !mau.suKienTuTao && !mau.blackFridayGiam && phanTramGiam(mau) === GIAM_DAC_BIET;
// Thời gian gốc của 2 sự kiện có sẵn, dạng YYYY-MM-DD (cả ngày: 00:00 ngày đầu → 23:59:59 ngày cuối).
// Admin sửa ở /admin/khuyen-mai thì lấy bản đã sửa (data/suKienKM.js, docSuaGoc), nên luôn gọi hàm thoiGian...() khi cần, không lưu sẵn
// Gia hạn tới hết 15/12/2026 (lúc đầu 20–30/11)
const GOC_SIEU_SALE = { batDau: '2026-11-20', ketThuc: '2026-12-15' };
export const GOC_BLACK_FRIDAY = { batDau: '2026-11-20', ketThuc: '2026-12-15' };
const thoiGianGoc = (id, goc) => moc(docSuaGoc(id)?.batDau ? docSuaGoc(id) : goc);
// { batDau, ketThuc } tính bằng mili giây
export const thoiGianSieuSale = () => thoiGianGoc('sieu-sale', GOC_SIEU_SALE);
export const thoiGianBlackFriday = () => thoiGianGoc('black-friday', GOC_BLACK_FRIDAY);
// Số ngày còn lại của Siêu sale, tính cả hôm nay (0 = đã kết thúc)
export const soNgayConSale = (homNay = new Date()) => Math.max(0, Math.ceil((thoiGianSieuSale().ketThuc - homNay) / 86400000));
// Sự kiện có sẵn admin đã bấm "Tạm ẩn khỏi Trang chủ"
export const anGoc = (id) => !!docSuaGoc(id)?.tat;

// Flash Sale: mẫu giảm từ GIAM_FLASH_TOI_DA % trở xuống; mỗi đợt chỉ 5 mẫu được giảm, còn lại về giá gốc (utils/flashSale.js)
export const GIAM_FLASH_TOI_DA = 29;
export const laFlashSale = (mau) => !mau.suKienTuTao && !mau.blackFridayGiam && laKhuyenMai(mau) && phanTramGiam(mau) <= GIAM_FLASH_TOI_DA;

// Black Friday: chỉ các mẫu dưới đây, kèm % giảm THẬT (giá đổi trong thời gian sự kiện, xem apGiaBlackFriday).
// Muốn thêm / bớt mẫu hoặc đổi % thì sửa danh sách này. Chọn mẫu chưa có giá gốc để không trùng Siêu sale / Flash Sale
export const MAU_BLACK_FRIDAY = {
    BHTechBazaar: 50,
    BHPhoneHub: 50,
    BHZenvo: 50,
    BHSofaStudio: 50,
    GTThanDong: 50,
    BHGlowSkin: 50,
    GTDaiKim: 50,
    GTMekong: 50,
    GTLauAnVien: 50,
    LDKohi: 50,
};
// Danh sách mẫu Black Friday đang dùng: admin đã sửa (mẫu + % giảm chung) thì lấy bản sửa, chưa thì lấy MAU_BLACK_FRIDAY
export const mauBlackFriday = () => {
    const s = docSuaGoc('black-friday');
    return Array.isArray(s?.dsMau) ? Object.fromEntries(s.dsMau.map((id) => [id, Math.min(100, Math.max(0, Number(s.giam) || 0))])) : MAU_BLACK_FRIDAY;
};
export const laBlackFriday = (mau) => !mau.suKienTuTao && !!mau.blackFridayGiam;
// Gắn nhãn Black Friday cho các mẫu trong danh sách; trong thời gian sự kiện giảm giá thật (làm tròn nghìn đồng), ngoài thời gian giữ giá cũ.
// giaDaNghi: giá đã khai báo, để form sửa mẫu ở trang quản trị không lưu nhầm giá sự kiện
export const apGiaBlackFriday = (ds, bayGio = Date.now()) => {
    const { batDau, ketThuc } = thoiGianBlackFriday();
    const dangChay = bayGio >= batDau && bayGio <= ketThuc;
    const dsGiam = mauBlackFriday();
    return ds.map((m) => {
        const giam = dsGiam[m.id];
        if (!giam || m.suKienTuTao) return m; // đang thuộc sự kiện tự tạo thì theo sự kiện đó
        if (!dangChay) return { ...m, blackFridayGiam: giam };
        const goc = m.giaGoc || m.gia;
        return { ...m, blackFridayGiam: giam, giaGoc: goc, gia: Math.round((goc * (100 - giam)) / 100 / 1000) * 1000, giaDaNghi: m.giaDaNghi ?? { gia: m.gia, giaGoc: m.giaGoc } };
    });
};
export const daHetBlackFriday = () => Date.now() > thoiGianBlackFriday().ketThuc;

// Nhãn "Mới": có cờ moi: true VÀ đăng trong SO_NGAY_MOI ngày gần đây (trước đây không tính ngày nên gần như mẫu nào cũng "Mới")
const SO_NGAY_MOI = 21;
export const laMoi = (mau) => mau.moi === true && Date.now() - new Date(`${mau.ngayTao.slice(0, 10)}T00:00:00`).getTime() < (SO_NGAY_MOI + 1) * 86400000;

// Xếp hạng bán chạy dùng chung (Mẫu bán chạy + Mẫu nổi bật): nhiều lượt bán trước,
// bằng lượt thì điểm đánh giá cao trước, rồi nhiều lượt đánh giá trước
export const soSanhBanChay = (a, b) => b.luotBan - a.luotBan || b.danhGia.diem - a.danhGia.diem || b.danhGia.luot - a.danhGia.luot;
