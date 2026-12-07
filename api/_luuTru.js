// Kho lưu chung trên máy chủ (Upstash Redis qua REST, gói miễn phí). Thêm Upstash từ Vercel → Storage là có sẵn
// biến môi trường; tên biến khác nhau tùy cách thêm nên đọc cả 2 kiểu. KHÔNG dùng tiền tố VITE_ (khóa bí mật chỉ ở máy chủ)
const URL_KHO = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const KHOA_KHO = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export const coKho = () => !!(URL_KHO && KHOA_KHO);

// Gửi 1 lệnh Redis, vd ['SET', 'tt:DH7K3F9Q', '...'] → kết quả lệnh
export async function lenh(...thamSo) {
    const r = await fetch(URL_KHO, {
        method: 'POST',
        headers: { Authorization: `Bearer ${KHOA_KHO}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(thamSo),
    });
    if (!r.ok) throw new Error(`Kho lỗi ${r.status}`);
    return (await r.json()).result;
}

// Mã đơn trong nội dung chuyển khoản: DH + 6 ký tự (ngân hàng có thể đổi chữ thường / bỏ dấu cách nên chuẩn hóa trước)
export const timMaDon = (chu) => String(chu ?? '').toUpperCase().match(/DH[A-Z0-9]{6}/)?.[0] ?? null;

// ĐƠN NHÁP nhap:<mã>: web gửi lên ngay lúc khách MỞ mã QR, giữ 7 ngày rồi tự xóa (khách mở QR rồi bỏ thì không thành đơn).
// Có tiền về thì chuyển thành đơn thật ở đây, nên khách đóng trang ngay sau khi quét vẫn có đơn + email
export async function chotDonNhap(ma) {
    const nhap = await lenh('GET', `nhap:${ma}`);
    if (nhap) await lenh('HSETNX', 'don', ma, nhap);
}
