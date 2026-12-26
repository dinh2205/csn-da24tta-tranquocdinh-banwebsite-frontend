import { coKho, lenh, timMaDon } from './_luu-tru.js';

export default async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    const ma = timMaDon(req.query?.ma);
    if (!ma) return res.status(400).json({ loi: 'Thiếu mã đơn' });
    if (!coKho()) return res.status(200).json({ daTra: false, chuaCai: true });

    const du = await lenh('GET', `tt:${ma}`);
    if (!du) return res.status(200).json({ daTra: false });
    const { soTien, luc } = JSON.parse(du);
    return res.status(200).json({ daTra: true, soTien, luc });
}
