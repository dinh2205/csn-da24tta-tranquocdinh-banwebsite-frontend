import { laFlashSale } from './nhanMau';

const KHOA_LUOT_XEM = 'wd_luot_xem';
const KHOA_DOT_FLASH = 'wd_dot_flash';

const SO_MAU_MOI_DOT = 5;

export const docLuotXem = () => {
    try {
        return JSON.parse(localStorage.getItem(KHOA_LUOT_XEM)) ?? {};
    } catch {
        return {};
    }
};

export const tinhLuotXem = (mau, luotXemThat = docLuotXem()) => {
    const that = luotXemThat[mau.id] ?? 0;
    if (!mau.tuThuMuc) return that;
    const bam = [...mau.id].reduce((t, c) => (t * 31 + c.charCodeAt(0)) % 1000, 7);
    return 120 + (bam % 380) + (mau.luotBanCoSan ?? 0) * 18 + that;
};

export const luotXemQuanTri = (mau, luotXemThat = docLuotXem(), luotBan = 0) => {
    const that = luotXemThat[mau.id] ?? 0;
    if (!mau.tuThuMuc) return that;
    const bam = [...mau.id].reduce((t, c) => (t * 31 + c.charCodeAt(0)) % 1000, 7);
    return 50 + (bam % 110) + luotBan * (16 + (bam % 60)) + that;
};

const KHOA_DA_XEM = 'wd_da_xem_phien';
const daXemTam = new Set();
export const ghiLuotXem = (id) => {
    try {
        const daXem = JSON.parse(sessionStorage.getItem(KHOA_DA_XEM)) ?? [];
        if (daXem.includes(id)) return;
        sessionStorage.setItem(KHOA_DA_XEM, JSON.stringify([...daXem, id]));
    } catch {
        if (daXemTam.has(id)) return;
        daXemTam.add(id);
    }
    try {
        const luotXem = docLuotXem();
        localStorage.setItem(KHOA_LUOT_XEM, JSON.stringify({ ...luotXem, [id]: (luotXem[id] ?? 0) + 1 }));
    } catch {
    }
};

let boNhoTam = null;

const docDot = () => {
    try {
        return JSON.parse(localStorage.getItem(KHOA_DOT_FLASH)) ?? boNhoTam;
    } catch {
        return boNhoTam;
    }
};

const ghiDot = (dot) => {
    boNhoTam = dot;
    try {
        localStorage.setItem(KHOA_DOT_FLASH, JSON.stringify(dot));
    } catch {
    }
};

const bocDotMoi = (dsMau, idDotTruoc) => {
    const luotXem = docLuotXem();
    const banNhieuNhat = Math.max(1, ...dsMau.map((m) => m.luotBanCoSan ?? 0));
    const xemNhieuNhat = Math.max(1, ...dsMau.map((m) => luotXem[m.id] ?? 0));
    const doNoiTieng = (m) => (m.luotBanCoSan ?? 0) / banNhieuNhat + (luotXem[m.id] ?? 0) / xemNhieuNhat;
    const diem = new Map(dsMau.map((m) => [m.id, Math.random() * (1 + doNoiTieng(m))]));

    return [...dsMau]
        .sort((a, b) => idDotTruoc.has(a.id) - idDotTruoc.has(b.id) || diem.get(a.id) - diem.get(b.id))
        .slice(0, SO_MAU_MOI_DOT)
        .map((m) => m.id);
};

const layIdDotHomNay = (dsMau) => {
    const d = new Date();
    const ngay = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    const dot = docDot();
    const conDung = dot?.ngay === ngay && dot.ids.length === Math.min(SO_MAU_MOI_DOT, dsMau.length) && dot.ids.every((id) => dsMau.some((m) => m.id === id));
    if (conDung) return new Set(dot.ids);

    const ids = bocDotMoi(dsMau, new Set(dot?.ids));
    ghiDot({ ngay, ids });
    return new Set(ids);
};

export const apGiaFlash = (ds) => {
    const idDot = layIdDotHomNay(ds.filter((m) => !m.daAn && laFlashSale(m)));
    return ds.map((m) => (laFlashSale(m) && !idDot.has(m.id) ? { ...m, gia: m.giaGoc, giaGoc: null, giaDaNghi: { gia: m.gia, giaGoc: m.giaGoc } } : m));
};
