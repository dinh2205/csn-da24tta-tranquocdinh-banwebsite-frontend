// THANH TOÁN BẰNG QR CHUYỂN KHOẢN (VietQR) + TỰ ĐỘNG XÁC NHẬN QUA SEPAY.
// Khách quét mã bằng app ngân hàng bất kỳ hoặc ZaloPay / MoMo, mã đã điền sẵn số tiền + nội dung (mã đơn).
// Tiền vào số VA → SePay báo cho máy chủ (api/sepay-webhook.js) → web hỏi lại (api/kiem-tra-thanh-toan.js)
// → đủ tiền thì đơn tự chuyển "Đã thanh toán". Máy chủ chưa cài / chạy thử trên máy thì vẫn còn nút chốt tay ở Quản trị.
//
// soTaiKhoan là số tài khoản ảo (VA) BIDV tạo qua SePay: tiền chuyển vào VA về thẳng tài khoản chính 8823324743,
// nhưng chỉ tiền vào VA thì SePay mới báo được. Số tài khoản không phải thông tin bí mật (in trên QR cho khách xem)
export const NGAN_HANG = {
    maNganHang: 'BIDV',
    tenNganHang: 'BIDV - CN Trà Vinh',
    soTaiKhoan: '96247WEBDESIGN',
    chuTaiKhoan: 'TRAN QUOC DINH',
};

// Ảnh mã QR có sẵn số tiền + nội dung chuyển khoản (dịch vụ ảnh miễn phí của VietQR, kiểu qr_only: chỉ mã, không logo / chữ)
export const linkQR = (soTien, noiDung) =>
    `https://img.vietqr.io/image/${NGAN_HANG.maNganHang}-${NGAN_HANG.soTaiKhoan}-qr_only.svg?amount=${soTien}&addInfo=${encodeURIComponent(noiDung)}&accountName=${encodeURIComponent(NGAN_HANG.chuTaiKhoan)}`;

// Nội dung chuyển khoản: mã đơn + tên web, vd "DH7K3F9Q WEBSITEDESIGN" (máy chủ tìm mã DH + 6 ký tự trong nội dung)
export const noiDungCK = (maDon) => `${maDon} WEBSITEDESIGN`;

// Mã đơn ngẫu nhiên DH + 6 ký tự (bỏ chữ dễ nhầm O/0, I/1): khách ở mọi máy đều ra mã khác nhau, không đụng nhau
const KY_TU = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const taoMaDon = (daCo = []) => {
    let ma;
    do ma = 'DH' + Array.from({ length: 6 }, () => KY_TU[Math.floor(Math.random() * KY_TU.length)]).join('');
    while (daCo.includes(ma));
    return ma;
};

// Hỏi máy chủ đơn đã được trả chưa. Lỗi mạng / chưa có máy chủ (chạy thử trên máy) thì coi như chưa trả
export async function kiemTraThanhToan(ma) {
    try {
        const r = await fetch(`/api/kiem-tra-thanh-toan?ma=${encodeURIComponent(ma)}`, { cache: 'no-store' });
        if (!r.ok || !r.headers.get('content-type')?.includes('json')) return { daTra: false };
        return await r.json();
    } catch {
        return { daTra: false };
    }
}

// ===== ĐƠN HÀNG CHUNG TRÊN MÁY CHỦ (api/don-hang.js) =====
// Lỗi mạng / chưa có máy chủ (chạy thử trên máy) thì bỏ qua: đơn vẫn lưu trên trình duyệt như cũ
const goiApi = async (url, tuyChon = {}) => {
    try {
        const r = await fetch(url, { cache: 'no-store', ...tuyChon, headers: { 'Content-Type': 'application/json', ...tuyChon.headers } });
        if (!r.headers.get('content-type')?.includes('json')) return { ok: false, maLoi: r.status };
        return { ok: r.ok, maLoi: r.status, ...(await r.json()) };
    } catch {
        return { ok: false, maLoi: 0 };
    }
};
// Khách: gửi đơn vừa tạo lên máy chủ để admin thấy
// nhap = true: mới mở mã QR (đơn nháp, tiền về máy chủ tự chốt). keepalive: khách đóng trang ngay thì tin vẫn gửi đi
export const guiDonLenMay = (don, nhap = false) => goiApi('/api/don-hang', { method: 'POST', keepalive: true, body: JSON.stringify({ don, nhap }) });
// Khách bật / tắt nhận email chúc mừng sinh nhật (api/sinh-nhat.js)
export const datEmailSinhNhat = (dsMa, ngaySinh, bat) => goiApi('/api/sinh-nhat', { method: 'POST', body: JSON.stringify({ dsMa, ngaySinh, bat }) });
// Khách: lấy trạng thái mới nhất của các đơn theo mã
export const layDonTheoMa = (dsMa) => goiApi(`/api/don-hang?ma=${encodeURIComponent(dsMa.join(','))}`);

// Admin: khóa quản trị (giống biến ADMIN_API_KEY trên Vercel) nhập 1 lần ở trang Quản trị → Đơn hàng, lưu trên máy admin
const KHOA_QT = 'wd_khoa_quan_tri';
export const docKhoaQuanTri = () => {
    try {
        return localStorage.getItem(KHOA_QT) ?? '';
    } catch {
        return '';
    }
};
export const luuKhoaQuanTri = (k) => {
    try {
        k ? localStorage.setItem(KHOA_QT, k) : localStorage.removeItem(KHOA_QT);
    } catch {
        // trình duyệt chặn lưu thì thôi
    }
};
export const layTatCaDonMay = (khoa) => goiApi('/api/don-hang?tatCa=1', { headers: { 'x-khoa-quan-tri': khoa } });
export const doiTrangThaiDonMay = (khoa, ma, trangThai) => goiApi('/api/don-hang', { method: 'PATCH', headers: { 'x-khoa-quan-tri': khoa }, body: JSON.stringify({ ma, trangThai }) });
