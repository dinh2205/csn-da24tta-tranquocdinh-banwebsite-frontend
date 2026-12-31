export const NGAN_HANG = {
    maNganHang: 'BIDV',
    tenNganHang: 'BIDV - CN Trà Vinh',
    soTaiKhoan: '96247WEBDESIGN',
    chuTaiKhoan: 'TRAN QUOC DINH',
};

export const linkQR = (soTien, noiDung) =>
    `https://img.vietqr.io/image/${NGAN_HANG.maNganHang}-${NGAN_HANG.soTaiKhoan}-qr_only.svg?amount=${soTien}&addInfo=${encodeURIComponent(noiDung)}&accountName=${encodeURIComponent(NGAN_HANG.chuTaiKhoan)}`;

export const noiDungCK = (maDon) => `${maDon} WEBSITEDESIGN`;

const KY_TU = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const taoMaDon = (daCo = []) => {
    let ma;
    do ma = 'DH' + Array.from({ length: 6 }, () => KY_TU[Math.floor(Math.random() * KY_TU.length)]).join('');
    while (daCo.includes(ma));
    return ma;
};

export async function kiemTraThanhToan(ma) {
    try {
        const r = await fetch(`/api/kiem-tra-thanh-toan?ma=${encodeURIComponent(ma)}`, { cache: 'no-store' });
        if (!r.ok || !r.headers.get('content-type')?.includes('json')) return { daTra: false };
        return await r.json();
    } catch {
        return { daTra: false };
    }
}

const goiApi = async (url, tuyChon = {}) => {
    try {
        const r = await fetch(url, { cache: 'no-store', ...tuyChon, headers: { 'Content-Type': 'application/json', ...tuyChon.headers } });
        if (!r.headers.get('content-type')?.includes('json')) return { ok: false, maLoi: r.status };
        return { ok: r.ok, maLoi: r.status, ...(await r.json()) };
    } catch {
        return { ok: false, maLoi: 0 };
    }
};
export const guiDonLenMay = (don, nhap = false) => goiApi('/api/don-hang', { method: 'POST', keepalive: true, body: JSON.stringify({ don, nhap }) });
export const datEmailSinhNhat = (dsMa, ngaySinh, bat) => goiApi('/api/sinh-nhat', { method: 'POST', body: JSON.stringify({ dsMa, ngaySinh, bat }) });
export const layDonTheoMa = (dsMa) => goiApi(`/api/don-hang?ma=${encodeURIComponent(dsMa.join(','))}`);
export const huyDonChuaTra = (ma, email) => goiApi('/api/don-hang', { method: 'PATCH', body: JSON.stringify({ ma, email, khachHuy: true }) });

const KHOA_QT = 'wd_khoa_quan_tri';
export const docKhoaQuanTri = () => {
    try {
        return localStorage.getItem(KHOA_QT) ?? '';
    } catch {
        return '';
    }
};
export const luuKhoaQuanTri = (k) => {
    try {
        k ? localStorage.setItem(KHOA_QT, k) : localStorage.removeItem(KHOA_QT);
    } catch {
    }
};
export const layTatCaDonMay = (khoa) => goiApi('/api/don-hang?tatCa=1', { headers: { 'x-khoa-quan-tri': khoa } });
export const doiTrangThaiDonMay = (khoa, ma, trangThai) => goiApi('/api/don-hang', { method: 'PATCH', headers: { 'x-khoa-quan-tri': khoa }, body: JSON.stringify({ ma, trangThai }) });
