import { mauGoc } from '../mau/mauWeb';
import { tinhTienDon } from '../donhang/donHang';
import { doc, ghi } from '../../utils/luuTru';

export const GIAM_SINH_NHAT = 30;
export const DON_TOI_THIEU_SN = 500000;
export const HAN_VOUCHER_SN = 7;

export const TAI_KHOAN_DEMO = {
    hoTen: 'Trúc Lam',
    email: 'truclam@gmail.com',
    sdt: '0900000010',
    matKhau: 'truclam123',
    ngaySinh: '2001-11-24',
    xacMinhNgaySinh: 'da-duyet',
    gioiTinh: 'nu',
    anh: '',
};
const GIA_DON_DEMO = 490000;
const DS_MAU_DEMO = ['BHNovaTech', 'BHTechBazaar', 'BHLunaFashion', 'BHLocoFashion', 'BHMocVan', 'BHElearn', 'BHGlowSkin', 'GTDaiKim', 'GTSouth', 'GTVietRoof'];
const NGAY_DON = ['2026-11-02', '2026-11-03', '2026-11-05', '2026-11-07', '2026-11-09', '2026-11-11', '2026-11-13', '2026-11-15', '2026-11-18', '2026-11-20'];
export const DON_CO_SAN = DS_MAU_DEMO.map((id) => mauGoc.find((m) => m.id === id))
    .filter(Boolean)
    .map((m, i) => ({
        ma: `DHVIP${String(i + 1).padStart(2, '0')}`,
        email: TAI_KHOAN_DEMO.email,
        ngay: NGAY_DON[i],
        items: [{ id: m.id, gia: GIA_DON_DEMO }],
        nguoiMua: { hoTen: TAI_KHOAN_DEMO.hoTen, sdt: TAI_KHOAN_DEMO.sdt, ghiChu: '' },
        trangThai: 'da-thanh-toan',
        coSan: true,
    }));

export const MOC_CHI_TIEU = 3500000;
export const GIA_MAU_QUA = 300000;
export const tongChiTieu = (dsDon, email) => dsDon.filter((d) => d.email === email && !d.quaTang).reduce((t, d) => t + tinhTienDon(d).tong, 0);
export const quaDaNhan = (dsDon, email) => dsDon.filter((d) => d.email === email && d.quaTang && !d.quaSinhNhat);
export const quaConNo = (dsDon, email) => Math.max(0, Math.floor(tongChiTieu(dsDon, email) / MOC_CHI_TIEU) - quaDaNhan(dsDon, email).length);
export const mauChonQua = (dsMau, dsDon, email) => {
    const daCo = new Set(dsDon.filter((d) => d.email === email).flatMap((d) => d.items.map((it) => it.id)));
    return dsMau.filter((m) => !m.daAn && m.gia > 1000 && m.gia <= GIA_MAU_QUA && !daCo.has(m.id)).sort((a, b) => b.gia - a.gia);
};

export const comboQua = (dsMau, dsDon, email) => {
    const ds = mauChonQua(dsMau, dsDon, email);
    return Array.from({ length: Math.floor(ds.length / 2) }, (_, i) => [ds[i], ds[ds.length - 1 - i]]);
};

export const taoDonQua = (email, hoTen, mau, sinhNhat = false) => ({
    ma: `QT${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    email,
    ngay: new Date().toISOString().slice(0, 10),
    items: (Array.isArray(mau) ? mau : [mau]).map((m) => ({ id: m.id, gia: 0 })),
    nguoiMua: { hoTen, sdt: '', ghiChu: sinhNhat ? 'Quà sinh nhật: tặng 1 mẫu website' : `Quà tri ân VIP: combo 2 mẫu website (chi tiêu từ ${MOC_CHI_TIEU.toLocaleString('vi-VN')} đ)` },
    trangThai: 'da-thanh-toan',
    quaTang: true,
    ...(sinhNhat && { quaSinhNhat: true }),
    lucDat: new Date().toISOString(),
});

const KHOA_SN = 'wd_voucher_sinh_nhat';
const chuoiNgay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const docSN = () => doc(KHOA_SN, {});
export const soDonDaMua = (email) =>
    [...DON_CO_SAN, ...doc('wd_don_hang', [])].filter((d) => d.email === email && !d.quaTang && d.trangThai !== 'cho-xac-nhan' && d.trangThai !== 'da-huy').length;
export const voucherSinhNhat = (email) => (email ? docSN()[email] ?? [] : []);

export const SO_NGAY_TUAN_SN = 7;
export const trongTuanSinhNhat = (ngaySinh, homNay = new Date()) => {
    if (!ngaySinh) return false;
    const h = new Date(homNay.getFullYear(), homNay.getMonth(), homNay.getDate());
    const [, th, ng] = ngaySinh.split('-').map(Number);
    for (const nam of [h.getFullYear(), h.getFullYear() - 1]) {
        const cach = Math.round((h - new Date(nam, th - 1, ng)) / 86400000);
        if (cach >= 0 && cach < SO_NGAY_TUAN_SN) return true;
    }
    return false;
};

const layTaiKhoan = (email) => {
    const tk = doc('wd_tai_khoan', []).find((t) => t.email === email);
    return email === TAI_KHOAN_DEMO.email ? { ...TAI_KHOAN_DEMO, ...tk, xacMinhNgaySinh: tk?.xacMinhNgaySinh ?? TAI_KHOAN_DEMO.xacMinhNgaySinh } : tk;
};
export const daXacMinhNS = (tk) => tk?.xacMinhNgaySinh === 'da-duyet';
const chuan = (t) => (t ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/\s+/g, ' ').trim();
export const trungGiayTo = (dsTaiKhoan, tk) =>
    dsTaiKhoan.filter((t) => t.email !== tk.email && t.ngaySinh === tk.ngaySinh && chuan(t.hoTen) === chuan(tk.hoTen) && ['cho-duyet', 'da-duyet'].includes(t.xacMinhNgaySinh));
export const duQuaSinhNhat = (tk) => !!tk?.testSinhNhat || (trongTuanSinhNhat(tk?.ngaySinh) && soDonDaMua(tk?.email) > 0 && daXacMinhNS(tk?.email === TAI_KHOAN_DEMO.email ? layTaiKhoan(tk.email) : tk));

export const nhanVoucherSinhNhat = (user) => {
    if (!user?.email || user.vaiTro === 'admin') return null;
    const homNay = new Date();
    const nam = homNay.getFullYear();
    const ds = voucherSinhNhat(user.email);
    const tk = layTaiKhoan(user.email) ?? user;
    if (tk?.testSinhNhat) {
        const conDung = ds.find((v) => v.adminTang && !v.daDung && homNay <= new Date(`${v.hetHan}T23:59:59`));
        if (conDung) return conDung;
        const het = new Date(homNay);
        het.setDate(het.getDate() + HAN_VOUCHER_SN);
        const moi = { ma: `SN30-${Math.random().toString(36).slice(2, 6).toUpperCase()}`, nam, ngayTao: chuoiNgay(homNay), hetHan: chuoiNgay(het), adminTang: true, test: true };
        ghi(KHOA_SN, { ...docSN(), [user.email]: [...ds, moi] });
        return moi;
    }
    const coDon = soDonDaMua(user.email) > 0;
    const coRoi = ds.find((v) => v.nam === nam && (v.adminTang || (coDon && daXacMinhNS(tk))));
    if (coRoi) return coRoi;
    if (!coDon || !trongTuanSinhNhat(user.ngaySinh, homNay) || !daXacMinhNS(tk) || ds.some((v) => v.nam === nam)) return null;
    const het = new Date(homNay);
    het.setDate(het.getDate() + HAN_VOUCHER_SN);
    const moi = { ma: `SN30-${Math.random().toString(36).slice(2, 6).toUpperCase()}`, nam, ngayTao: chuoiNgay(homNay), hetHan: chuoiNgay(het) };
    ghi(KHOA_SN, { ...docSN(), [user.email]: [...ds, moi] });
    return moi;
};

export const kiemTraMaSinhNhat = (email, ma, giaMax, tamTinh = 0) => {
    const v = voucherSinhNhat(email).find((x) => x.ma === ma);
    if (!v) return null;
    if (!v.adminTang && soDonDaMua(email) === 0) return { ok: false, loi: `Mã ${ma} chỉ dành cho khách đã mua ít nhất 1 đơn hàng` };
    if (!v.adminTang && !daXacMinhNS(layTaiKhoan(email))) return { ok: false, loi: `Mã ${ma} không hợp lệ: ngày sinh của tài khoản chưa được xác minh` };
    if (v.daDung) return { ok: false, loi: `Mã ${ma} đã được dùng cho đơn #${v.daDung.maDon}` };
    if (new Date() > new Date(`${v.hetHan}T23:59:59`)) return { ok: false, loi: `Mã ${ma} đã hết hạn ngày ${v.hetHan.split('-').reverse().join('/')}` };
    if (tamTinh < DON_TOI_THIEU_SN) return { ok: false, loi: `Mã ${ma} áp dụng cho đơn từ ${DON_TOI_THIEU_SN.toLocaleString('vi-VN')} đ` };
    return { ok: true, ma, moTa: `Quà sinh nhật: giảm ${GIAM_SINH_NHAT}% đơn từ 500k`, giam: Math.round((tamTinh * GIAM_SINH_NHAT) / 100 / 1000) * 1000, voucherSinhNhat: true };
};
export const tangVoucherSinhNhat = (email) => {
    const nam = new Date().getFullYear();
    const ds = voucherSinhNhat(email);
    if (ds.some((v) => v.nam === nam && v.adminTang)) return null;
    const homNay = new Date();
    const het = new Date(homNay);
    het.setDate(het.getDate() + HAN_VOUCHER_SN);
    const moi = { ma: `SN30-${Math.random().toString(36).slice(2, 6).toUpperCase()}`, nam, ngayTao: chuoiNgay(homNay), hetHan: chuoiNgay(het), adminTang: true };
    ghi(KHOA_SN, { ...docSN(), [email]: [...ds.filter((v) => v.nam !== nam), moi] });
    return moi;
};
export const daTangVoucherSN = (email) => voucherSinhNhat(email).some((v) => v.nam === new Date().getFullYear() && v.adminTang);

export const traLaiMaSinhNhat = (email, ma, maDon) => {
    const tat = docSN();
    if (!tat[email]) return;
    tat[email] = tat[email].map((v) => (v.ma === ma && v.daDung?.maDon === maDon ? { ...v, daDung: undefined } : v));
    ghi(KHOA_SN, tat);
};
export const dungMaSinhNhat = (email, ma, maDon) => {
    const tat = docSN();
    if (!tat[email]) return;
    tat[email] = tat[email].map((v) => (v.ma === ma ? { ...v, daDung: { maDon, ngay: chuoiNgay(new Date()) } } : v));
    ghi(KHOA_SN, tat);
};

export const ghiMauSinhNhat = (email, ma, mau, maDon) => {
    const tat = docSN();
    if (!tat[email]) return;
    tat[email] = tat[email].map((v) => (v.ma === ma ? { ...v, mauQua: { id: mau.id, ten: mau.ten, maDon } } : v));
    ghi(KHOA_SN, tat);
};

const KHOA_DA_XEM = 'wd_thiep_da_xem';
export const daXemThiep = (id) => doc(KHOA_DA_XEM, []).includes(id);
export const danhDauXemThiep = (id) => ghi(KHOA_DA_XEM, [...new Set([...doc(KHOA_DA_XEM, []), id])]);
