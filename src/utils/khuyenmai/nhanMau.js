import { docSuaGoc, moc } from '../../data/khuyenmai/suKienKM';

export const laKhuyenMai = (mau) => !!mau.giaGoc && mau.giaGoc > mau.gia;

export const phanTramGiam = (mau) => (laKhuyenMai(mau) ? Math.round((1 - mau.gia / mau.giaGoc) * 100) : 0);

export const GIAM_DAC_BIET = 50;
export const laDacBiet = (mau) => !mau.suKienTuTao && !mau.blackFridayGiam && phanTramGiam(mau) === GIAM_DAC_BIET;
const GOC_SIEU_SALE = { batDau: '2026-11-20', ketThuc: '2027-01-21' };
export const GOC_BLACK_FRIDAY = { batDau: '2026-11-20', ketThuc: '2027-01-21' };
const thoiGianGoc = (id, goc) => moc(docSuaGoc(id)?.batDau ? docSuaGoc(id) : goc);
export const thoiGianSieuSale = () => thoiGianGoc('sieu-sale', GOC_SIEU_SALE);
export const thoiGianBlackFriday = () => thoiGianGoc('black-friday', GOC_BLACK_FRIDAY);
export const soNgayConSale = (homNay = new Date()) => Math.max(0, Math.ceil((thoiGianSieuSale().ketThuc - homNay) / 86400000));
export const anGoc = (id) => !!docSuaGoc(id)?.tat;

export const GIAM_FLASH_TOI_DA = 29;
export const laFlashSale = (mau) => !mau.suKienTuTao && !mau.blackFridayGiam && laKhuyenMai(mau) && phanTramGiam(mau) <= GIAM_FLASH_TOI_DA;

export const MAU_BLACK_FRIDAY = {
    BHTechBazaar: 50,
    BHPhoneHub: 50,
    BHZenvo: 50,
    BHSofaStudio: 50,
    GTThanDong: 50,
    BHGlowSkin: 50,
    GTDaiKim: 50,
    GTMekong: 50,
    GTLauAnVien: 50,
    LDKohi: 50,
};
export const mauBlackFriday = () => {
    const s = docSuaGoc('black-friday');
    return Array.isArray(s?.dsMau) ? Object.fromEntries(s.dsMau.map((id) => [id, Math.min(100, Math.max(0, Number(s.giam) || 0))])) : MAU_BLACK_FRIDAY;
};
export const laBlackFriday = (mau) => !mau.suKienTuTao && !!mau.blackFridayGiam;
export const apGiaBlackFriday = (ds, bayGio = Date.now()) => {
    const { batDau, ketThuc } = thoiGianBlackFriday();
    const dangChay = bayGio >= batDau && bayGio <= ketThuc;
    const dsGiam = mauBlackFriday();
    return ds.map((m) => {
        const giam = dsGiam[m.id];
        if (!giam || m.suKienTuTao) return m;
        if (!dangChay) return { ...m, blackFridayGiam: giam };
        const goc = m.giaGoc || m.gia;
        return { ...m, blackFridayGiam: giam, giaGoc: goc, gia: Math.round((goc * (100 - giam)) / 100 / 1000) * 1000, giaDaNghi: m.giaDaNghi ?? { gia: m.gia, giaGoc: m.giaGoc } };
    });
};
export const daHetBlackFriday = () => Date.now() > thoiGianBlackFriday().ketThuc;

const SO_NGAY_MOI = 21;
export const laMoi = (mau) => mau.moi === true && Date.now() - new Date(`${mau.ngayTao.slice(0, 10)}T00:00:00`).getTime() < (SO_NGAY_MOI + 1) * 86400000;

export const soSanhBanChay = (a, b) => b.luotBan - a.luotBan || b.danhGia.diem - a.danhGia.diem || b.danhGia.luot - a.danhGia.luot;
