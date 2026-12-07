import { coKho, lenh, timMaDon } from './_luuTru.js';
import { coGmail, diaChiWeb, donDaTra, emailDung, guiThu, khungThu, sach } from './_guiEmail.js';

// EMAIL CHÚC MỪNG SINH NHẬT
//   POST /api/sinh-nhat { dsMa, ngaySinh, bat }   khách bật / tắt nhận email (Tài khoản → Thông tin cá nhân)
//        Máy chủ không có đăng nhập nên dùng MÃ ĐƠN ĐÃ TRẢ để xác nhận: email lấy từ đơn đó, không nhận email từ trình duyệt
//        (không ai đăng ký hộ email người khác được). Chỉ lưu ngày + tháng, không lưu năm sinh
//   GET  /api/sinh-nhat                           Vercel Cron gọi mỗi sáng khoảng 8h (vercel.json), cần biến CRON_SECRET
// Kho: hash "sn" (email → { ten, ngay: 'MM-DD' }), sn-gui:<email>:<năm> để mỗi năm chỉ gửi 1 lần

function thuSinhNhat(ten) {
    const web = diaChiWeb();
    // Quà giống data/quaTang.js (GIAM_SINH_NHAT, DON_TOI_THIEU_SN, SO_NGAY_TUAN_SN, GIA_MAU_QUA): đổi bên đó thì đổi ở đây
    const qua = 'Tài khoản đã xác minh ngày sinh được tặng 1 mẫu website (giá tới 300.000 đ) và voucher giảm 30% cho đơn từ 500.000 đ, nhận trong 7 ngày kể từ sinh nhật.';
    return {
        subject: `Chúc mừng sinh nhật ${ten}!`.replace(/[\r\n]+/g, ' '),
        html: khungThu(`<p style="font-size:22px;font-weight:bold;color:#db2777;margin-top:0">Chúc mừng sinh nhật ${sach(ten)}!</p>
<p>Website Design chúc bạn tuổi mới nhiều sức khỏe, niềm vui và thành công.</p>
<p>${qua}</p>
<p><a href="${web}/tai-khoan" style="display:inline-block;background:#db2777;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold">Mở thiệp sinh nhật</a></p>
<p style="font-size:12px;color:#64748b">Bạn nhận email này vì đã bật nhận lời chúc sinh nhật. Muốn dừng, bỏ tick ở Tài khoản → Thông tin cá nhân hoặc trả lời email này.</p>`),
        text: `Chúc mừng sinh nhật ${ten}!\nWebsite Design chúc bạn tuổi mới nhiều sức khỏe, niềm vui và thành công.\n${qua}\nMở thiệp: ${web}/tai-khoan\nMuốn dừng nhận email này: bỏ tick ở Tài khoản → Thông tin cá nhân.`,
    };
}

export default async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    if (!coKho()) return res.status(503).json({ loi: 'Chưa cài kho lưu trữ' });

    if (req.method === 'POST') {
        const than = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body ?? {});
        const dsMa = (Array.isArray(than.dsMa) ? than.dsMa : []).slice(0, 20).map(timMaDon).filter(Boolean);
        const ngay = String(than.ngaySinh ?? '').match(/^\d{4}-((?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01]))$/)?.[1];
        if (dsMa.length === 0 || (than.bat && !ngay)) return res.status(400).json({ loi: 'Thiếu đơn hàng / ngày sinh' });
        const [dsDon, dsTien] = await Promise.all([lenh('HMGET', 'don', ...dsMa), lenh('MGET', ...dsMa.map((m) => `tt:${m}`))]);
        const don = dsDon.map((x) => x && JSON.parse(x)).find((d, i) => d && donDaTra(d, dsTien[i]) && emailDung(d.email));
        if (!don) return res.status(404).json({ loi: 'Chưa có đơn đã thanh toán' });
        if (than.bat) await lenh('HSET', 'sn', don.email, JSON.stringify({ ten: don.nguoiMua?.hoTen || 'bạn', ngay }));
        else await lenh('HDEL', 'sn', don.email);
        return res.status(200).json({ ok: true });
    }

    if (req.method === 'GET') {
        const khoa = process.env.CRON_SECRET;
        if (!khoa || req.headers.authorization !== `Bearer ${khoa}`) return res.status(401).json({ loi: 'Sai khóa' });
        if (!coGmail()) return res.status(503).json({ loi: 'Chưa cài Gmail' });
        const vn = new Date(Date.now() + 7 * 3600000); // giờ Việt Nam
        const nam = vn.getUTCFullYear();
        const homNay = [vn.toISOString().slice(5, 10)];
        // Sinh 29/2: năm không nhuận thì chúc ngày 1/3 (giống cách web tính tuần sinh nhật)
        if (homNay[0] === '03-01' && new Date(Date.UTC(nam, 1, 29)).getUTCMonth() !== 1) homNay.push('02-29');

        const phang = (await lenh('HGETALL', 'sn')) ?? [];
        const kq = { daGui: 0, loi: 0 };
        for (let i = 0; i < phang.length; i += 2) {
            const email = phang[i];
            const k = JSON.parse(phang[i + 1]);
            if (!homNay.includes(k.ngay)) continue;
            const khoaGui = `sn-gui:${email}:${nam}`;
            if ((await lenh('SET', khoaGui, '1', 'NX', 'EX', 60 * 60 * 24 * 300)) !== 'OK') continue;
            try {
                await guiThu({ to: email, ...thuSinhNhat(k.ten) });
                kq.daGui++;
            } catch (e) {
                console.error('Gửi email sinh nhật lỗi:', e.message);
                await lenh('DEL', khoaGui).catch(() => {});
                kq.loi++;
            }
        }
        return res.status(200).json(kq);
    }
    return res.status(405).json({ loi: 'Không hỗ trợ' });
}
