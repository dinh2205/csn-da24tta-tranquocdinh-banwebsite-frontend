import { coKho, lenh, timMaDon } from './_luuTru.js';

// Web hỏi: GET /api/kiem-tra-thanh-toan?ma=DH7K3F9Q → { daTra, soTien }.
// Chỉ trả lời có / không và số tiền đã nhận, không lộ thông tin gì khác. Mã đơn ngẫu nhiên nên khó đoán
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
