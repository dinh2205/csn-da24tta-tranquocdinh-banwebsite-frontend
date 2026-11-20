import { doc, ghi } from './luuTru';

// Voucher đổi từ điểm thưởng (trang Tài khoản → Tổng quan → thẻ Điểm thưởng).
// Lưu theo email: wd_doi_qua: { 'email@gmail.com': [{ ngay, diem, ma, daDung?: { maDon, ngay } }], ... }
// Mỗi voucher giảm GIA_TRI_VOUCHER, chỉ chủ tài khoản dùng được và dùng 1 lần.
export const KHOA_DOI_QUA = 'wd_doi_qua';
export const MOC_DOI_QUA = 500; // số điểm cho 1 lần đổi
export const GIA_TRI_VOUCHER = 50000;

export const docDoiQua = () => doc(KHOA_DOI_QUA, {});
export const voucherCuaToi = (email) => (email ? docDoiQua()[email] ?? [] : []);

// Mã voucher ngẫu nhiên, vd WD-7K3Q9P
const taoMaVoucher = () => `WD-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

// Đổi MOC_DOI_QUA điểm lấy 1 voucher. Trả về mã vừa tạo
export const doiVoucher = (email) => {
    const tat = docDoiQua();
    const ma = taoMaVoucher();
    tat[email] = [...(tat[email] ?? []), { ngay: new Date().toISOString().slice(0, 10), diem: MOC_DOI_QUA, ma }];
    ghi(KHOA_DOI_QUA, tat);
    return ma;
};

// Tìm voucher (của đúng tài khoản) theo mã khách nhập ở giỏ hàng
export const timVoucher = (email, ma) => voucherCuaToi(email).find((v) => v.ma === ma) ?? null;

// Đánh dấu đã dùng sau khi tạo đơn có áp mã này
export const danhDauDaDung = (email, ma, maDon) => {
    const tat = docDoiQua();
    if (!tat[email]) return;
    tat[email] = tat[email].map((v) => (v.ma === ma ? { ...v, daDung: { maDon, ngay: new Date().toISOString().slice(0, 10) } } : v));
    ghi(KHOA_DOI_QUA, tat);
};
