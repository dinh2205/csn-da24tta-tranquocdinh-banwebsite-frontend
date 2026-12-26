import { loaiList, mauList, nganhList } from '../../data/mau/danhmuc';
import { chuDeLienQuan, tuDongNghia } from '../../data/mau/timKiem';
import { boDau } from '../../utils/chuyenDoi';

const TU_BO_QUA = [
    'tui', 'tôi', 'mình', 'em', 'anh', 'chị', 'bạn', 'muốn', 'cần', 'mua', 'tìm', 'kiếm', 'xem', 'giúp', 'cho',
    'web', 'website', 'mẫu', 'nào', 'gì', 'mấy', 'loại', 'kiểu', 'các', 'những', 'một', 'vài', 'nhiều',
    'có', 'không', 'là', 'của', 'với', 'và', 'hoặc', 'thì', 'mà', 'để', 'về', 'này', 'thế', 'vậy',
    'nhé', 'ạ', 'z', 'được', 'hay', 'dùm', 'giùm', 'nên', 'đi', 'ơi', 'nhỉ',
];
const BO_QUA_CO_DAU = new Set(TU_BO_QUA);
const BO_QUA_KHONG_DAU = new Set(TU_BO_QUA.map(boDau).filter((t) => t !== 'la' && t !== 'mau'));

const tachTu = (chu) => chu.toLowerCase().normalize('NFC').split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const coDau = (t) => boDau(t) !== t;

const laTuBoQua = (t) => (coDau(t) ? BO_QUA_CO_DAU.has(t) : BO_QUA_KHONG_DAU.has(t));

const khopMotTu = (tu, t) => {
    const a = coDau(t) ? tu : boDau(tu);
    return t.length >= 3 ? a.startsWith(t) : a === t;
};

const DONG_NGHIA = Object.entries(tuDongNghia)
    .map(([goc, thay]) => [tachTu(goc).map(boDau), tachTu(thay)])
    .sort((a, b) => b[0].length - a[0].length);

const doiDongNghia = (cacTu) => {
    const ketQua = [];
    for (let i = 0; i < cacTu.length; ) {
        const khop = DONG_NGHIA.find(([goc]) => goc.every((g, j) => boDau(cacTu[i + j] ?? '') === g));
        if (khop) {
            ketQua.push(...khop[1]);
            i += khop[0].length;
        } else {
            ketQua.push(cacTu[i]);
            i += 1;
        }
    }
    return ketQua;
};

const layTen = (list, id) => list.find((x) => x.id === id)?.ten ?? '';

const chamDiem = (mau, cacTuTim) => {
    const cacNoiDung = [
        { trongSo: 3, tu: tachTu(mau.ten) },
        { trongSo: 2, tu: tachTu(layTen(loaiList, mau.loai)) },
        { trongSo: 2, tu: tachTu(layTen(nganhList, mau.nganh)) },
        { trongSo: 1, tu: tachTu(mau.moTa) },
        { trongSo: 1, tu: tachTu(`màu ${layTen(mauList, mau.mau)}`) },
    ];
    const diemCaoNhat = (khop) => Math.max(0, ...cacNoiDung.filter((nd) => khop(nd.tu)).map((nd) => nd.trongSo));

    let diem = 0;
    let soCap = 0;
    cacTuTim.forEach((t) => {
        diem += diemCaoNhat((cacTu) => cacTu.some((tu) => khopMotTu(tu, t)));
    });
    for (let i = 0; i + 1 < cacTuTim.length; i++) {
        const cap = diemCaoNhat((cacTu) =>
            cacTu.some((tu, k) => k + 1 < cacTu.length && khopMotTu(tu, cacTuTim[i]) && khopMotTu(cacTu[k + 1], cacTuTim[i + 1])),
        );
        if (cap > 0) {
            diem += 2 * cap;
            soCap += 1;
        }
    }
    return { diem, soCap };
};

const CHU_DE = chuDeLienQuan.map((c) => ({ nganh: c.nganh, cum: c.tu.map((x) => tachTu(x)) }));
const giongTu = (go, tu) => (coDau(go) ? go === tu : go === boDau(tu));
const coCum = (cacTu, cum, so) => cacTu.some((_, i) => cum.every((c, j) => cacTu[i + j] !== undefined && so(cacTu[i + j], c)));

const CHU_DE_CUA_TU = new Map();
for (const c of CHU_DE) {
    for (const cum of c.cum) {
        if (cum.length < 2) continue;
        for (const w of cum) {
            if (w.length < 2 || laTuBoQua(w)) continue;
            const ds = CHU_DE_CUA_TU.get(w) ?? new Set();
            ds.add(c.nganh);
            CHU_DE_CUA_TU.set(w, ds);
        }
    }
}
const TU_LE = [...CHU_DE_CUA_TU].filter(([, ds]) => ds.size === 1).map(([w, ds]) => [w, [...ds][0]]);

const timChuDe = (cacTuTim) =>
    CHU_DE.filter(
        (c) =>
            c.cum.some((cum) => coCum(cacTuTim, cum, giongTu)) ||
            TU_LE.some(([w, nganh]) => nganh === c.nganh && cacTuTim.some((t) => giongTu(t, w))),
    );
const bang = (a, b) => a === b;

const diemLienQuan = (mau, cacChuDe) => {
    if (!cacChuDe.length) return 0;
    const ten = tachTu(mau.ten);
    const moTa = tachTu(mau.moTa ?? '');
    let d = 0;
    for (const c of cacChuDe) {
        if (mau.nganh === c.nganh) d += 4;
        for (const cum of c.cum) {
            if (coCum(ten, cum, bang)) d += 1;
            else if (coCum(moTa, cum, bang)) d += 0.5;
        }
    }
    return Math.min(d, 8);
};

export const MUC_LIEN_QUAN = new WeakMap();

export function locTheoTuKhoa(dsMau, tuKhoa) {
    const tatCaTu = tachTu(tuKhoa);
    if (tatCaTu.length === 0) return dsMau;

    const cacTuTim = doiDongNghia(tatCaTu).filter((t) => !laTuBoQua(t));
    if (cacTuTim.length === 0) return dsMau;

    const canCap = cacTuTim.length >= 2;
    const cacChuDe = timChuDe([...cacTuTim, ...tatCaTu.filter((t) => !laTuBoQua(t))]);

    const tatCa = dsMau.map((m) => ({ m, ...chamDiem(m, cacTuTim), lq: diemLienQuan(m, cacChuDe) }));
    const khopChu = tatCa.filter((x) => x.diem > 0 && (!canCap || x.soCap > 0));
    const diemCaoNhat = Math.max(0, ...khopChu.map((x) => x.diem));
    const dung = khopChu.filter((x) => x.diem >= diemCaoNhat * 0.6);
    const daCo = new Set(dung.map((x) => x.m));
    const lienQuan = tatCa.filter((x) => !daCo.has(x.m) && x.lq >= 1.5);

    dung.forEach((x) => MUC_LIEN_QUAN.set(x.m, 'dung'));
    lienQuan.forEach((x) => MUC_LIEN_QUAN.set(x.m, 'lien-quan'));

    return [
        ...dung.sort((a, b) => b.diem + b.lq - (a.diem + a.lq)),
        ...lienQuan.sort((a, b) => b.lq - a.lq || b.diem - a.diem),
    ].map((x) => x.m);
}
