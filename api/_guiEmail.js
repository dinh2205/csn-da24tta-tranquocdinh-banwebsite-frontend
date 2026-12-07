import nodemailer from 'nodemailer';
import { lenh } from './_luuTru.js';

// GỬI EMAIL CHO KHÁCH KHI ĐƠN ĐÃ THANH TOÁN: xác nhận đơn + link tải mã nguồn từng mẫu. Gửi bằng Gmail của shop.
// Biến môi trường trên Vercel (không có tiền tố VITE_, chỉ ở máy chủ):
//   GMAIL_USER          địa chỉ Gmail gửi đi
//   GMAIL_APP_PASSWORD  mật khẩu ứng dụng 16 ký tự (KHÔNG phải mật khẩu Gmail)
// Chưa khai báo thì bỏ qua, thanh toán vẫn chạy bình thường.
//
// Gọi ở 3 chỗ vì không biết việc nào xảy ra trước: SePay báo tiền về, web gửi đơn lên, admin chốt tay.
// Khóa email:<mã> trong kho giữ cho mỗi đơn chỉ gửi 1 lần; gửi lỗi thì gỡ khóa để lần gọi sau gửi lại.

const EMAIL_DUNG = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;
export const emailDung = (e) => EMAIL_DUNG.test(e ?? '');
export const tongDon = (d) => d.items.reduce((t, it) => t + (Number(it.gia) || 0), 0) - (Number(d.giamGia) || 0);

const tien = (v) => `${Number(v).toLocaleString('vi-VN')} đ`;
export const sach = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const diaChiWeb = () => `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || 'csn-da24tta-tranquocdinh-banwebsite.vercel.app'}`;

export const coGmail = () => !!(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
// Khung chung của mọi email: đầu thư xanh đậm + nội dung
export const khungThu = (noiDung) => `<div style="max-width:560px;margin:auto;font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#0f172a">
<div style="background:#0b1f4d;color:#fff;padding:20px 24px;font-size:20px;font-weight:bold">Website Design</div>
<div style="padding:24px;border:1px solid #e2e8f0">${noiDung}</div></div>`;
// Gửi 1 email { to, subject, html, text } bằng Gmail của shop; lỗi thì ném ra cho nơi gọi xử lý
export const guiThu = (thu) => {
    const { GMAIL_USER, GMAIL_APP_PASSWORD } = process.env;
    return nodemailer
        .createTransport({
            service: 'gmail',
            auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD.replace(/\s/g, '') },
            connectionTimeout: 5000,
            greetingTimeout: 5000,
            socketTimeout: 8000,
        })
        .sendMail({ from: { name: 'Website Design', address: GMAIL_USER }, ...thu });
};

// Link file mã nguồn của mẫu; mẫu không có file (vd admin tự thêm) thì trả về null
async function linkTai(id) {
    if (!/^[\w-]+$/.test(id)) return null;
    const url = `${diaChiWeb()}/mau-web/${id}/nguon.zip`;
    try {
        const r = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(3000) });
        return r.ok ? url : null;
    } catch {
        return null;
    }
}

async function soanEmail(don) {
    const mau = await Promise.all(don.items.map(async (it) => ({ ten: it.ten || it.id, gia: it.gia, link: await linkTai(it.id) })));
    const trangDon = `${diaChiWeb()}/tai-khoan/don-hang`;
    const dong = mau
        .map(
            (m) => `<tr>
<td style="padding:12px 0;border-bottom:1px solid #e2e8f0"><b>${sach(m.ten)}</b><br>${m.link ? `<a href="${m.link}" style="color:#2563eb">Tải mã nguồn (.zip)</a>` : `<a href="${trangDon}" style="color:#2563eb">Xem trong Lịch sử mua hàng</a>`}</td>
<td style="padding:12px 0;border-bottom:1px solid #e2e8f0;text-align:right;white-space:nowrap">${tien(m.gia)}</td></tr>`
        )
        .join('');
    const html = khungThu(`<p>Chào ${sach(don.nguoiMua?.hoTen || 'bạn')},</p>
<p>Đơn hàng <b>#${don.ma}</b> đã được thanh toán. Cảm ơn bạn đã mua mẫu website.</p>
<table style="width:100%;border-collapse:collapse">${dong}
${don.giamGia ? `<tr><td style="padding:8px 0">Giảm giá</td><td style="text-align:right">-${tien(don.giamGia)}</td></tr>` : ''}
<tr><td style="padding:8px 0"><b>Tổng cộng</b></td><td style="text-align:right"><b>${tien(tongDon(don))}</b></td></tr></table>
<p>Bạn có thể tải lại mẫu ở <a href="${trangDon}" style="color:#2563eb">Lịch sử mua hàng</a>. Cần hỗ trợ, hãy trả lời email này kèm mã đơn.</p>`);
    const text = [
        `Chào ${don.nguoiMua?.hoTen || 'bạn'},`,
        `Đơn hàng #${don.ma} đã được thanh toán.`,
        ...mau.map((m) => `- ${m.ten}: ${tien(m.gia)}\n  ${m.link ?? trangDon}`),
        `Tổng cộng: ${tien(tongDon(don))}`,
        `Tải lại mẫu: ${trangDon}`,
    ].join('\n');
    return { subject: `Đơn hàng #${don.ma} đã thanh toán – tải mã nguồn`, html, text };
}

// Đơn đã trả chưa: admin chốt tay, hoặc SePay báo đủ tiền (chuTien: nội dung khóa tt:<mã>)
export const donDaTra = (don, chuTien) => don.trangThai === 'da-thanh-toan' || (don.trangThai === 'cho-xac-nhan' && !!chuTien && JSON.parse(chuTien).soTien >= tongDon(don));

// Đơn đã trả đủ (hoặc admin đã chốt) và chưa gửi email thì gửi. Không bao giờ ném lỗi: email hỏng không được làm hỏng thanh toán
export async function guiEmailNeuDaTra(ma) {
    if (!coGmail()) return 'chua-cai';
    const khoa = `email:${ma}`;
    let giuKhoa = false;
    try {
        const [chuDon, chuTien] = await Promise.all([lenh('HGET', 'don', ma), lenh('GET', `tt:${ma}`)]);
        if (!chuDon) return 'chua-co-don';
        const don = JSON.parse(chuDon);
        if (!donDaTra(don, chuTien)) return 'chua-tra';
        if (!emailDung(don.email)) return 'email-sai';

        giuKhoa = (await lenh('SET', khoa, 'dang-gui', 'NX', 'EX', 60)) === 'OK';
        if (!giuKhoa) return 'da-gui';
        await guiThu({ to: don.email, ...(await soanEmail(don)) });
        giuKhoa = false; // đã gửi: từ đây không gỡ khóa nữa
        await lenh('SET', khoa, 'da-gui');
        return 'vua-gui';
    } catch (e) {
        console.error(`Gửi email đơn ${ma} lỗi:`, e.message);
        if (giuKhoa) await lenh('DEL', khoa).catch(() => {});
        return 'loi';
    }
}
