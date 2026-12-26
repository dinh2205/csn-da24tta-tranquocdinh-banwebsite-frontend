import { chotDonNhap, coKho, lenh, timMaDon } from './_luu-tru.js';
import { guiEmailNeuDaTra } from './_gui-email.js';

export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).json({ success: false });

    const khoa = process.env.SEPAY_API_KEY;
    if (!khoa || req.headers.authorization !== `Apikey ${khoa}`) return res.status(401).json({ success: false, loi: 'Sai khóa' });
    if (!coKho()) return res.status(500).json({ success: false, loi: 'Chưa cài kho lưu trữ' });

    const gd = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body ?? {});
    if (gd.transferType !== 'in') return res.status(200).json({ success: true, boQua: 'tien-ra' });

    const ma = timMaDon(gd.code) || timMaDon(gd.content) || timMaDon(gd.description);
    if (!ma) return res.status(200).json({ success: true, boQua: 'khong-co-ma-don' });

    const daCo = await lenh('GET', `tt:${ma}`);
    const truoc = daCo ? JSON.parse(daCo) : null;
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
    await lenh('SET', `tt:${ma}`, JSON.stringify(moi), 'EX', 60 * 60 * 24 * 90);
    await chotDonNhap(ma);
    await guiEmailNeuDaTra(ma);
    return res.status(200).json({ success: true, ma });
}
