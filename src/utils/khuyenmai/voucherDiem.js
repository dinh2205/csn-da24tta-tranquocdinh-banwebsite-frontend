import { doc, ghi } from '../luuTru';

export const KHOA_DOI_QUA = 'wd_doi_qua';
export const MOC_DOI_QUA = 500;
export const GIA_TRI_VOUCHER = 50000;

export const docDoiQua = () => doc(KHOA_DOI_QUA, {});
export const voucherCuaToi = (email) => (email ? docDoiQua()[email] ?? [] : []);

const taoMaVoucher = () => `WD-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

export const doiVoucher = (email) => {
    const tat = docDoiQua();
    const ma = taoMaVoucher();
    tat[email] = [...(tat[email] ?? []), { ngay: new Date().toISOString().slice(0, 10), diem: MOC_DOI_QUA, ma }];
    ghi(KHOA_DOI_QUA, tat);
    return ma;
};

export const timVoucher = (email, ma) => voucherCuaToi(email).find((v) => v.ma === ma) ?? null;

export const traLaiVoucher = (email, ma, maDon) => {
    const tat = docDoiQua();
    if (!tat[email]) return;
    tat[email] = tat[email].map((v) => (v.ma === ma && v.daDung?.maDon === maDon ? { ...v, daDung: undefined } : v));
    ghi(KHOA_DOI_QUA, tat);
};

export const danhDauDaDung = (email, ma, maDon) => {
    const tat = docDoiQua();
    if (!tat[email]) return;
    tat[email] = tat[email].map((v) => (v.ma === ma ? { ...v, daDung: { maDon, ngay: new Date().toISOString().slice(0, 10) } } : v));
    ghi(KHOA_DOI_QUA, tat);
};
