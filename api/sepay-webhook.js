import { chotDonNhap, coKho, lenh, timMaDon } from './_luuTru.js';
import { guiEmailNeuDaTra } from './_guiEmail.js';

// SePay gọi vào đây mỗi khi tài khoản VA 96247WEBDESIGN có tiền vào (cấu hình ở SePay → Tích hợp WebHooks).
// Kiểm tra khóa API (SePay gửi header "Authorization: Apikey <khóa>"), tìm mã đơn trong nội dung chuyển khoản
// rồi ghi "đã trả" vào kho: tt:<mã đơn> = { soTien, luc, maGD }. Web hỏi lại qua /api/kiem-tra-thanh-toan
export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).json({ success: false });

    const khoa = process.env.SEPAY_API_KEY;
    if (!khoa || req.headers.authorization !== `Apikey ${khoa}`) return res.status(401).json({ success: false, loi: 'Sai khóa' });
    if (!coKho()) return res.status(500).json({ success: false, loi: 'Chưa cài kho lưu trữ' });

    const gd = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body ?? {});
    // Chỉ xét tiền vào; tiền ra (bạn tự chuyển đi) bỏ qua
    if (gd.transferType !== 'in') return res.status(200).json({ success: true, boQua: 'tien-ra' });

    const ma = timMaDon(gd.code) || timMaDon(gd.content) || timMaDon(gd.description);
    if (!ma) return res.status(200).json({ success: true, boQua: 'khong-co-ma-don' });

    const daCo = await lenh('GET', `tt:${ma}`);
    const truoc = daCo ? JSON.parse(daCo) : null;
    // SePay có thể gọi lại cùng 1 giao dịch: cùng maGD thì không cộng 2 lần; khác giao dịch (khách chuyển 2 lần) thì cộng dồn
    if (truoc?.dsGD?.includes(gd.id)) {
        await chotDonNhap(ma);
        await guiEmailNeuDaTra(ma);
        return res.status(200).json({ success: true, trung: true });
    }
    const moi = {
        soTien: (truoc?.soTien ?? 0) + Number(gd.transferAmount || 0),
        luc: gd.transactionDate ?? new Date().toISOString(),
        dsGD: [...(truoc?.dsGD ?? []), gd.id],
    };
    // Giữ 90 ngày là đủ đối chiếu
    await lenh('SET', `tt:${ma}`, JSON.stringify(moi), 'EX', 60 * 60 * 24 * 90);
    // Chuyển đơn nháp (lưu lúc mở mã QR) thành đơn thật rồi gửi email, không cần khách còn mở trang
    await chotDonNhap(ma);
    await guiEmailNeuDaTra(ma);
    return res.status(200).json({ success: true, ma });
}
