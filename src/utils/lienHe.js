import { doc, ghi } from './luuTru';

// YÊU CẦU LIÊN HỆ (khung "Để lại lời nhắn" ở trang Liên hệ) – lưu RIÊNG, không vào Tin nhắn hỗ trợ.
// Admin xem ở Tổng quan quản trị (dưới bảng đơn hàng mới nhất), đánh dấu "Đã liên hệ" khi gọi / email xong.
//   wd_lien_he: [{ ma, luc, hoTen, sdt, email, dichVu, mau: { id, ten } | null, ghiChu, emailTaiKhoan, trangThai: 'moi' | 'da-lien-he' }]
// Chưa có máy chủ nên yêu cầu chỉ lưu trên trình duyệt nơi khách gửi.
export const KHOA_LIEN_HE = 'wd_lien_he';
// Yêu cầu GẤP: khách đã mua mà gặp lỗi (không tải được, lỗi, hết hạn link, hoàn tiền...) → đẩy lên đầu, tô đỏ (Việc cần làm + bảng Yêu cầu liên hệ)
const TU_GAP = /không tải|tải không|lỗi|hết hạn|không mở|không vào|hoàn tiền|mất tiền|chưa nhận/i;
export const laGapLienHe = (x) => x.trangThai !== 'da-lien-he' && TU_GAP.test(`${x.dichVu} ${x.ghiChu}`);
export const SU_KIEN_LIEN_HE = 'wd-lien-he-doi';

// DỮ LIỆU MẪU (giả) để bảng có nội dung khi chạy demo: chỉ nạp 1 lần khi trình duyệt chưa có khóa wd_lien_he
// (admin xóa hết thì không nạp lại). Email đuôi example.com, số 0900 000 xxx – không phải người thật. duLieuMau: true
const GIO = 3600000;
const taoMau = () => {
    const bayGio = Date.now();
    return [
        { hoTen: 'Lê Thanh Tùng', sdt: '0900000101', email: 'thanhtung@example.com', dichVu: 'Tư vấn chọn mẫu', mau: { id: 'BHGlowSkin', ten: 'GlowSkin – Mỹ phẩm thiên nhiên' }, ghiChu: 'Shop mỹ phẩm handmade, cần web bán hàng có giỏ hàng, ngân sách khoảng 500k.', truoc: 30 * 24 * GIO, trangThai: 'da-lien-he' },
        { hoTen: 'Phạm Ngọc Mai', sdt: '0900000102', email: '', dichVu: 'Chỉnh sửa / tùy biến theo yêu cầu', mau: { id: 'GTDaiKim', ten: 'Đại Kim – Giới thiệu công ty' }, ghiChu: 'Muốn đổi màu chủ đạo sang xanh lá và thêm trang tuyển dụng.', truoc: 52 * GIO },
        { hoTen: 'Trần Quốc Việt', sdt: '0900000103', email: 'quocviet@example.com', dichVu: 'Cài đặt & đưa website lên mạng', mau: null, ghiChu: 'Đã mua mẫu, nhờ hỗ trợ gắn tên miền riêng và hosting.', truoc: 26 * GIO },
        { hoTen: 'Nguyễn Hoài An', sdt: '0900000104', email: 'hoaian@example.com', dichVu: 'Mua mẫu website', mau: { id: 'BHTechBazaar', ten: 'TechBazaar – Cửa hàng công nghệ' }, ghiChu: 'Mẫu này có bản tiếng Anh không? Cần trong tuần này.', truoc: 9 * GIO },
        { hoTen: 'Võ Minh Khang', sdt: '0900000105', email: '', dichVu: 'Hỗ trợ sau mua (lỗi, tải mã nguồn)', mau: { id: 'BHElearn', ten: 'Elearn Academy – Học online' }, ghiChu: 'Không tải được file mã nguồn, báo lỗi hết hạn link.', truoc: 3 * GIO },
        { hoTen: 'Đặng Thu Trang', sdt: '0900000106', email: 'thutrang@example.com', dichVu: 'Hợp tác', mau: null, ghiChu: 'Bên mình là agency nhỏ, muốn mua số lượng nhiều mẫu, xin báo giá sỉ.', truoc: 0.5 * GIO },
    ].map(({ truoc, ...x }, i) => ({ ma: `LH${String(i + 1).padStart(3, '0')}`, luc: new Date(bayGio - truoc).toISOString(), trangThai: 'moi', emailTaiKhoan: null, duLieuMau: true, ...x }));
};

export const docLienHe = () => {
    const ds = doc(KHOA_LIEN_HE, null);
    if (Array.isArray(ds)) return ds;
    const mau = taoMau();
    ghi(KHOA_LIEN_HE, mau);
    return mau;
};
const ghiDs = (ds) => {
    const ok = ghi(KHOA_LIEN_HE, ds);
    window.dispatchEvent(new Event(SU_KIEN_LIEN_HE));
    return ok;
};

// Thêm 1 yêu cầu, trả về mã (vd LH003) hoặc null nếu không lưu được
export const themLienHe = (duLieu) => {
    const ds = docLienHe();
    const ma = `LH${String(ds.length + 1).padStart(3, '0')}`;
    return ghiDs([...ds, { ma, luc: new Date().toISOString(), trangThai: 'moi', ...duLieu }]) ? ma : null;
};

export const doiTrangThaiLienHe = (ma, trangThai) => ghiDs(docLienHe().map((x) => (x.ma === ma ? { ...x, trangThai } : x)));
export const xoaLienHe = (ma) => ghiDs(docLienHe().filter((x) => x.ma !== ma));
// Xóa nhiều yêu cầu một lần (admin tick chọn)
export const xoaNhieuLienHe = (dsMa) => ghiDs(docLienHe().filter((x) => !dsMa.includes(x.ma)));

// CHỐNG SPAM khung liên hệ: mỗi số điện thoại
//  - cách nhau ít nhất GIAN_CACH_GUI giây giữa 2 lần gửi
//  - tối đa TOI_DA_MOI_NGAY yêu cầu trong 24 giờ
//  - không gửi lại y hệt nội dung (cùng dịch vụ + mẫu + ghi chú) đang chờ liên hệ
// Trả về câu báo lỗi, hoặc null nếu được gửi
export const GIAN_CACH_GUI = 120;
export const TOI_DA_MOI_NGAY = 3;
export const kiemTraSpam = ({ sdt, dichVu, mau, ghiChu }) => {
    const bayGio = Date.now();
    const cuaSo = docLienHe().filter((x) => x.sdt === sdt && !x.duLieuMau);
    const ganNhat = cuaSo.reduce((t, x) => Math.max(t, new Date(x.luc).getTime()), 0);
    const conCho = Math.ceil(GIAN_CACH_GUI - (bayGio - ganNhat) / 1000);
    if (conCho > 0) return `Bạn vừa gửi yêu cầu rồi, vui lòng chờ ${conCho} giây nữa nhé. Cần gấp, gọi 0989 264 583.`;
    if (cuaSo.filter((x) => bayGio - new Date(x.luc).getTime() < 86400000).length >= TOI_DA_MOI_NGAY)
        return `Số điện thoại này đã gửi ${TOI_DA_MOI_NGAY} yêu cầu trong hôm nay. Đội ngũ sẽ liên hệ lại sớm, cần gấp gọi 0989 264 583.`;
    const trung = cuaSo.some((x) => x.trangThai !== 'da-lien-he' && x.dichVu === dichVu && (x.mau?.id ?? null) === (mau?.id ?? null) && x.ghiChu.trim().toLowerCase() === ghiChu.trim().toLowerCase());
    if (trung) return 'Yêu cầu này đã được gửi và đang chờ đội ngũ liên hệ, bạn không cần gửi lại.';
    return null;
};
