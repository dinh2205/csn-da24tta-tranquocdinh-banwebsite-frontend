import nodemailer from 'nodemailer';
import { lenh } from './_luuTru.js';

// GỬI EMAIL CHO KHÁCH KHI ĐƠN ĐÃ THANH TOÁN: xác nhận đơn + link tới trang nhận mẫu (/nhan-mau/<mã đơn>). Gửi bằng Gmail của shop.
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

// Thư xác nhận đơn. Giữ cho khỏi vào Thư rác: chỉ 1 link về trang nhận mẫu (không gắn link .zip, không chèn ảnh),
// tiêu đề và lời lẽ như thư giao dịch, bản chữ thường (text) cùng nội dung với bản HTML
function soanEmail(don) {
    const ten = don.nguoiMua?.hoTen || 'bạn';
    const trang = `${diaChiWeb()}/nhan-mau/${don.ma}`;
    const o = 'padding:10px 0;border-bottom:1px solid #e2e8f0';
    const dong = don.items.map((it) => `<tr><td style="${o}">${sach(it.ten || it.id)}</td><td style="${o};text-align:right;white-space:nowrap">${tien(it.gia)}</td></tr>`).join('');
    const html = khungThu(`<p style="margin-top:0">Chào ${sach(ten)},</p>
<p>Website Design đã nhận được thanh toán cho đơn hàng <b>${don.ma}</b>. Cảm ơn bạn đã mua hàng.</p>
<table style="width:100%;border-collapse:collapse">${dong}
${don.giamGia ? `<tr><td style="${o}">Giảm giá</td><td style="${o};text-align:right">-${tien(don.giamGia)}</td></tr>` : ''}
<tr><td style="padding:10px 0"><b>Tổng cộng</b></td><td style="text-align:right"><b>${tien(tongDon(don))}</b></td></tr></table>
<p><a href="${trang}" style="color:#2563eb;font-weight:bold">Xem đơn hàng và nhận mẫu</a></p>
<p>Cần hỗ trợ, bạn trả lời thư này kèm mã đơn nhé.</p>`);
    const text = [
        `Chào ${ten},`,
        `Website Design đã nhận được thanh toán cho đơn hàng ${don.ma}. Cảm ơn bạn đã mua hàng.`,
        [...don.items.map((it) => `- ${it.ten || it.id}: ${tien(it.gia)}`), ...(don.giamGia ? [`Giảm giá: -${tien(don.giamGia)}`] : []), `Tổng cộng: ${tien(tongDon(don))}`].join('\n'),
        `Xem đơn hàng và nhận mẫu: ${trang}`,
        'Cần hỗ trợ, bạn trả lời thư này kèm mã đơn nhé.',
    ].join('\n\n');
    return { subject: `Xác nhận đơn hàng ${don.ma}`, html, text };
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
        await guiThu({ to: don.email, ...soanEmail(don) });
        giuKhoa = false; // đã gửi: từ đây không gỡ khóa nữa
        await lenh('SET', khoa, 'da-gui');
        return 'vua-gui';
    } catch (e) {
        console.error(`Gửi email đơn ${ma} lỗi:`, e.message);
        if (giuKhoa) await lenh('DEL', khoa).catch(() => {});
        return 'loi';
    }
}
