import { useState } from 'react';
import { doc, ghi } from '../../utils/luuTru';
import { useDongBo } from '../../utils/hooks/useDongBo';
import { SU_KIEN_CO_SAN } from './suKienCoSan';
import { BAT_NOEL, BAT_TET } from '../../utils/ngayle/batTet';

export const KHOA_SU_KIEN = 'wd_su_kien_km';
export const SU_KIEN_DOI_SK = 'wd-su-kien-km-doi';

const KHOA_DA_XOA = 'wd_su_kien_da_xoa';
const docDaXoa = () => {
    const ds = doc(KHOA_DA_XOA, []);
    return Array.isArray(ds) ? ds : [];
};
export const docSuKien = () => {
    const daLuu = doc(KHOA_SU_KIEN, []);
    const ds = Array.isArray(daLuu) ? daLuu : [];
    const daXoa = docDaXoa();
    const coSan = SU_KIEN_CO_SAN.filter((s) => !daXoa.includes(s.id) && !ds.some((x) => x.id === s.id));
    return [...coSan, ...ds].filter((s) => (BAT_TET || s.id !== 'sk-tet') && (BAT_NOEL || s.id !== 'sk-giang-sinh'));
};
export const luuSuKien = (ds) => {
    const ok = ghi(KHOA_SU_KIEN, ds);
    if (ok) window.dispatchEvent(new Event(SU_KIEN_DOI_SK));
    return ok;
};
export const xoaSuKien = (id) => {
    if (SU_KIEN_CO_SAN.some((s) => s.id === id)) ghi(KHOA_DA_XOA, [...new Set([...docDaXoa(), id])]);
    const daLuu = doc(KHOA_SU_KIEN, []);
    return luuSuKien((Array.isArray(daLuu) ? daLuu : []).filter((s) => s.id !== id));
};

export const KHOA_SUA_GOC = 'wd_su_kien_goc';
const docTatCaSuaGoc = () => {
    const o = doc(KHOA_SUA_GOC, {});
    return o && typeof o === 'object' && !Array.isArray(o) ? o : {};
};
export const docSuaGoc = (id) => docTatCaSuaGoc()[id] ?? null;
export const luuSuaGoc = (id, sua) => {
    const ok = ghi(KHOA_SUA_GOC, { ...docTatCaSuaGoc(), [id]: sua });
    if (ok) window.dispatchEvent(new Event(SU_KIEN_DOI_SK));
    return ok;
};
export const khoiPhucGoc = (id) => {
    const { [id]: _bo, ...conLai } = docTatCaSuaGoc();
    const ok = ghi(KHOA_SUA_GOC, conLai);
    if (ok) window.dispatchEvent(new Event(SU_KIEN_DOI_SK));
    return ok;
};

export const moc = (s) => ({
    batDau: new Date(`${s.batDau}T${s.gioBatDau || '00:00'}:00`).getTime(),
    ketThuc: new Date(`${s.ketThuc}T${s.gioKetThuc || '23:59'}:59`).getTime(),
});

export function useSuKienKM() {
    const [ds, setDs] = useState(docSuKien);
    useDongBo(KHOA_SU_KIEN, SU_KIEN_DOI_SK, () => setDs(docSuKien()));
    const [, setPhien] = useState(0);
    useDongBo(KHOA_SUA_GOC, SU_KIEN_DOI_SK, () => setPhien((p) => p + 1));
    return ds;
}

export const chuTren = (hex) => {
    const n = parseInt(String(hex).replace('#', ''), 16);
    const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    return 0.299 * r + 0.587 * g + 0.114 * b > 160 ? '#0b1f4d' : '#ffffff';
};

export const nenKhoi = (mau) => `linear-gradient(180deg, color-mix(in srgb, ${mau} 78%, black), ${mau} 45%, color-mix(in srgb, ${mau} 78%, black))`;

export const nenAnh = (tep, rongToiDa = 2400) =>
    new Promise((xong, loi) => {
        const dt = new FileReader();
        dt.onerror = () => loi(new Error('Không đọc được ảnh'));
        dt.onload = () => {
            const anh = new Image();
            anh.onerror = () => loi(new Error('Tệp không phải ảnh'));
            anh.onload = () => {
                const ti = Math.min(1, rongToiDa / anh.width);
                const c = document.createElement('canvas');
                c.width = Math.round(anh.width * ti);
                c.height = Math.round(anh.height * ti);
                c.getContext('2d').drawImage(anh, 0, 0, c.width, c.height);
                xong({ anh: c.toDataURL('image/webp', 0.82), rong: c.width, cao: c.height });
            };
            anh.src = dt.result;
        };
        dt.readAsDataURL(tep);
    });

export const dangDienRa = (s, bayGio = Date.now()) => {
    const { batDau, ketThuc } = moc(s);
    return !s.tat && bayGio >= batDau && bayGio <= ketThuc;
};

export const chuaKetThuc = (s, bayGio = Date.now()) => !s.tat && bayGio <= moc(s).ketThuc;

export const apGiaSuKien = (ds, bayGio = Date.now()) => {
    const conHan = docSuKien().filter((s) => chuaKetThuc(s, bayGio));
    if (conHan.length === 0) return ds;
    return ds.map((m) => {
        const sk = conHan
            .filter((s) => (s.dsMau ?? []).includes(m.id))
            .sort((a, b) => Number(dangDienRa(b, bayGio)) - Number(dangDienRa(a, bayGio)) || (b.giam ?? 0) - (a.giam ?? 0) || moc(a).batDau - moc(b).batDau)[0];
        if (!sk) return m;
        const goc = m.giaGoc || m.gia;
        const nhan = { id: sk.id, ten: sk.ten, anhNhan: sk.anhNhan, mauThe: sk.mauThe, mauNhan: sk.mauNhan, sapDienRa: !dangDienRa(sk, bayGio) };
        const giaDaNghi = m.giaDaNghi ?? { gia: m.gia, giaGoc: m.giaGoc };
        if (nhan.sapDienRa) return { ...m, gia: goc, giaGoc: null, suKienTuTao: nhan, giaDaNghi };
        const giam = Math.min(100, Math.max(0, Number(sk.giamTheoMau?.[m.id] ?? sk.giam) || 0));
        if (!giam) return { ...m, gia: goc, giaGoc: null, suKienTuTao: nhan, giaDaNghi };
        return { ...m, giaGoc: goc, gia: Math.round((goc * (100 - giam)) / 100 / 1000) * 1000, suKienTuTao: nhan, giaDaNghi: m.giaDaNghi ?? { gia: m.gia, giaGoc: m.giaGoc } };
    });
};
