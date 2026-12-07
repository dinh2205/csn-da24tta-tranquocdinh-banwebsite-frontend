import { chotDonNhap, coKho, lenh, timMaDon } from './_luuTru.js';
import { guiEmailNeuDaTra, tongDon } from './_guiEmail.js';

// ĐƠN HÀNG CHUNG trên máy chủ (kho Upstash): khách mua ở máy nào thì admin ở máy khác cũng thấy.
//   POST  /api/don-hang                   khách gửi đơn vừa tạo (luôn lưu là 'cho-xac-nhan', không tin trạng thái từ trình duyệt)
//         thêm { nhap: true }             khách vừa mở mã QR: lưu đơn nháp, tiền về mới thành đơn (xem _luuTru.js)
//   GET   /api/don-hang?ma=DH..,DH..      khách xem lại đơn của mình theo mã (mã ngẫu nhiên nên người khác khó đoán)
//   GET   /api/don-hang?tatCa=1           admin xem tất cả đơn          ┐ cần header "x-khoa-quan-tri" đúng
//   PATCH /api/don-hang {ma, trangThai}   admin chốt tay / hủy đơn       ┘ biến môi trường ADMIN_API_KEY
// Trạng thái "đã thanh toán" tính ở máy chủ: admin đã chốt tay, hoặc SePay đã báo nhận đủ tiền (khóa tt:<mã>)
// Kho: hash "don" (mã → đơn dạng JSON), tt:<mã> do api/sepay-webhook.js ghi

const TRANG_THAI_ADMIN = ['da-thanh-toan', 'da-huy', 'cho-xac-nhan'];
const laAdmin = (req) => !!process.env.ADMIN_API_KEY && req.headers['x-khoa-quan-tri'] === process.env.ADMIN_API_KEY;

// Gắn trạng thái thật cho danh sách đơn: đơn chưa chốt tay thì xem SePay đã báo đủ tiền chưa
async function ganTrangThai(ds) {
    const cho = ds.filter((d) => d.trangThai === 'cho-xac-nhan');
    if (cho.length === 0) return ds;
    const tt = await lenh('MGET', ...cho.map((d) => `tt:${d.ma}`));
    const daTra = new Map(cho.map((d, i) => [d.ma, tt[i] ? JSON.parse(tt[i]) : null]));
    return ds.map((d) => {
        const gd = daTra.get(d.ma);
        return gd && gd.soTien >= tongDon(d) ? { ...d, trangThai: 'da-thanh-toan', ngayXacNhan: gd.luc, tuDong: true } : d;
    });
}

export default async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    if (!coKho()) return res.status(503).json({ loi: 'Chưa cài kho lưu trữ' });
    const than = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body ?? {});

    if (req.method === 'POST') {
        const d = than.don ?? {};
        const ma = timMaDon(d.ma);
        if (!ma || ma !== d.ma) return res.status(400).json({ loi: 'Mã đơn không hợp lệ' });
        if (!Array.isArray(d.items) || d.items.length === 0 || d.items.length > 50) return res.status(400).json({ loi: 'Đơn không có mẫu' });
        if (await lenh('HEXISTS', 'don', ma)) {
            await guiEmailNeuDaTra(ma);
            return res.status(200).json({ ok: true, daCo: true });
        }
        const sach = {
            ma,
            email: String(d.email ?? '').slice(0, 120),
            ngay: String(d.ngay ?? '').slice(0, 10),
            lucDat: new Date().toISOString(),
            items: d.items.map((it) => ({ id: String(it.id).slice(0, 60), ten: String(it.ten ?? '').slice(0, 120), gia: Math.max(0, Number(it.gia) || 0) })),
            maGiam: String(d.maGiam ?? '').slice(0, 30),
            giamGia: Math.max(0, Number(d.giamGia) || 0),
            nguoiMua: { hoTen: String(d.nguoiMua?.hoTen ?? '').slice(0, 80), sdt: String(d.nguoiMua?.sdt ?? '').slice(0, 15), ghiChu: String(d.nguoiMua?.ghiChu ?? '').slice(0, 500) },
            trangThai: 'cho-xac-nhan',
        };
        if (than.nhap) {
            await lenh('SET', `nhap:${ma}`, JSON.stringify(sach), 'EX', 60 * 60 * 24 * 7);
            // Tiền về nhanh hơn cả tin này thì chốt luôn
            if (await lenh('GET', `tt:${ma}`)) {
                await chotDonNhap(ma);
                await guiEmailNeuDaTra(ma);
            }
            return res.status(200).json({ ok: true });
        }
        await lenh('HSETNX', 'don', ma, JSON.stringify(sach));
        // Trả tự động: tiền về trước, web gửi đơn lên sau → gửi email ở đây
        await guiEmailNeuDaTra(ma);
        return res.status(200).json({ ok: true });
    }

    if (req.method === 'GET') {
        if (req.query?.tatCa) {
            if (!laAdmin(req)) return res.status(401).json({ loi: 'Sai khóa quản trị' });
            const phang = (await lenh('HGETALL', 'don')) ?? [];
            const ds = [];
            for (let i = 1; i < phang.length; i += 2) ds.push(JSON.parse(phang[i]));
            return res.status(200).json({ don: await ganTrangThai(ds) });
        }
        const dsMa = String(req.query?.ma ?? '')
            .split(',')
            .map(timMaDon)
            .filter(Boolean)
            .slice(0, 50);
        if (dsMa.length === 0) return res.status(400).json({ loi: 'Thiếu mã đơn' });
        const kq = await lenh('HMGET', 'don', ...dsMa);
        return res.status(200).json({ don: await ganTrangThai(kq.filter(Boolean).map((x) => JSON.parse(x))) });
    }

    if (req.method === 'PATCH') {
        if (!laAdmin(req)) return res.status(401).json({ loi: 'Sai khóa quản trị' });
        const ma = timMaDon(than.ma);
        if (!ma || !TRANG_THAI_ADMIN.includes(than.trangThai)) return res.status(400).json({ loi: 'Thiếu mã đơn / trạng thái' });
        const cu = await lenh('HGET', 'don', ma);
        if (!cu) return res.status(404).json({ loi: 'Không có đơn' });
        const moi = { ...JSON.parse(cu), trangThai: than.trangThai, ...(than.trangThai === 'da-thanh-toan' && { ngayXacNhan: new Date().toISOString() }) };
        await lenh('HSET', 'don', ma, JSON.stringify(moi));
        await guiEmailNeuDaTra(ma); // admin chốt tay
        return res.status(200).json({ ok: true, don: moi });
    }

    return res.status(405).json({ loi: 'Không hỗ trợ' });
}
