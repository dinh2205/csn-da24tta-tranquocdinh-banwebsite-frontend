import mauWeb, { mauGoc, tatCaMau, timMau } from '../mau/mauWeb';
import { tinhTienDon } from '../donhang/donHang';
import { boDau } from '../../utils/chuyenDoi';
import { BAT_NOEL, BAT_TET } from '../../utils/ngayle/batTet';
import { GOC_BLACK_FRIDAY, MAU_BLACK_FRIDAY } from '../../utils/khuyenmai/nhanMau';
import { SU_KIEN_CO_SAN } from '../khuyenmai/suKienCoSan';

const NGAY = 86400000;
export const NGAY_MO_BAN = '2026-10-01';

const taoNgauNhien = (hat) => {
    let s = hat;
    return () => {
        s = (s * 1103515245 + 12345) % 2147483648;
        return s / 2147483648;
    };
};

const chuoiNgay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const docNgay = (s) => new Date(`${s.slice(0, 10)}T12:00:00`);

const HO = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Võ', 'Đặng', 'Bùi', 'Huỳnh', 'Ngô', 'Phan', 'Đỗ', 'Hồ', 'Dương', 'Lý', 'Trương', 'Thạch', 'Kim'];
const DEM_TEN = [
    'Minh Anh', 'Thị Bảo Ngọc', 'Quang Huy', 'Thị Mai', 'Văn Dũng', 'Gia Hân', 'Đức Huy', 'Thanh Tâm', 'Ngọc Lan', 'Hoàng Nam', 'Thu Hà', 'Quốc Bảo',
    'Hữu Phước', 'Khánh Linh', 'Tấn Tài', 'Mỹ Duyên', 'Nhật Trường', 'Thùy Trang', 'Trung Kiên', 'Yến Nhi', 'Anh Thư', 'Minh Khôi', 'Hồng Nhung', 'Thành Đạt',
];

const trongLich = (ngay, s) => ngay >= s.batDau && ngay <= s.ketThuc;
const giamLucDo = (mau, ngay) => {
    const sk = SU_KIEN_CO_SAN.filter((s) => (BAT_TET || s.id !== 'sk-tet') && (BAT_NOEL || s.id !== 'sk-giang-sinh') && trongLich(ngay, s) && s.dsMau.includes(mau.id)).sort((a, b) => b.giam - a.giam)[0];
    return (sk ? sk.giamTheoMau?.[mau.id] ?? sk.giam : trongLich(ngay, GOC_BLACK_FRIDAY) ? MAU_BLACK_FRIDAY[mau.id] : 0) || 0;
};
const giaLucDo = (mau, ngay) => {
    const giam = giamLucDo(mau, ngay);
    return giam ? Math.round(((mau.giaGoc || mau.gia) * (100 - giam)) / 100 / 1000) * 1000 : mau.gia;
};

const NGAY_CAO_DIEM = { '2026-10-20': 2, '2026-11-11': 1.8, '2026-11-20': 1.7, '2026-11-27': 2.2, '2026-11-28': 1.8, '2026-12-12': 1.9, '2026-12-24': 1.6 };
const LUC_MUA_THEO_LOAI = { 'ban-hang': 1.5, 'landing-page': 1.25, 'gioi-thieu': 1.1, 'admin-dashboard': 0.8, portfolio: 0.75, 'tin-tuc': 0.5 };

const soDonTrungBinh = (d, thuTuNgay) => {
    const tangTruong = 1 + 6 * (1 - Math.exp(-thuTuNgay / 50));
    const cuoiTuan = [0, 6].includes(d.getDay()) ? 1.25 : 1;
    return tangTruong * cuoiTuan * (NGAY_CAO_DIEM[chuoiNgay(d)] ?? 1);
};

const doHut = (mau, thuTu, ngay) => {
    const phoBien = Math.sqrt((mau.luotBanCoSan ?? 0) + 6);
    const it = thuTu % 9 === 4 ? 0.08 : 1;
    return phoBien * it * (LUC_MUA_THEO_LOAI[mau.loai] ?? 1) * (1 + giamLucDo(mau, ngay) / 40);
};

const chonTheoTrongSo = (ds, trongSo, x) => {
    let con = x * trongSo.reduce((t, w) => t + w, 0);
    return ds.find((_, i) => (con -= trongSo[i]) < 0) ?? ds.at(-1);
};

const maGiamCuaDon = (tamTinh, soMau, laKhachMoi, x) => {
    if (soMau > 1 && x < 0.5) return { maGiam: 'COMBO20', giamGia: Math.round((tamTinh * 0.2) / 1000) * 1000 };
    if (laKhachMoi && x < 0.16) return { maGiam: 'WELCOME10', giamGia: Math.min(100000, Math.round((tamTinh * 0.1) / 1000) * 1000) };
    if (tamTinh >= 300000 && x > 0.85) return { maGiam: 'GIAM50K', giamGia: 50000 };
    return {};
};

const taoDonMau = () => {
    if (mauGoc.length === 0) return { don: [], khach: [] };
    const r = taoNgauNhien(20261020);
    const homNay = new Date();
    homNay.setHours(12, 0, 0, 0);
    const khach = [];
    const don = [];
    const soNgay = Math.max(-1, Math.round((homNay - docNgay(NGAY_MO_BAN)) / NGAY));
    for (let i = soNgay; i >= 0; i--) {
        const d = new Date(homNay - i * NGAY);
        const ngay = chuoiNgay(d);
        const dangBan = mauGoc.map((mau, thuTu) => ({ mau, thuTu })).filter(({ mau }) => mau.ngayTao.slice(0, 10) <= ngay);
        const trongSo = dangBan.map(({ mau, thuTu }) => doHut(mau, thuTu, ngay));
        const soDon = Math.round(soDonTrungBinh(d, soNgay - i) * (0.65 + r() * 0.7));
        for (let k = 0; k < soDon && dangBan.length; k++) {
            const laKhachMoi = khach.length === 0 || r() < 0.72;
            if (laKhachMoi) {
                const ten = `${HO[Math.floor(r() * HO.length)]} ${DEM_TEN[Math.floor(r() * DEM_TEN.length)]}`;
                khach.push({ hoTen: ten, email: `${boDau(ten).replace(/\s+/g, '')}${khach.length + 1}@gmail.com` });
            }
            const kh = laKhachMoi ? khach.at(-1) : khach[Math.floor(r() * khach.length)];
            const muaHai = r() < 0.16;
            const chon = [...new Set([r(), muaHai ? r() : null].filter((x) => x !== null).map((x) => chonTheoTrongSo(dangBan, trongSo, x).mau))];
            const items = chon.map((mau) => ({ id: mau.id, gia: giaLucDo(mau, ngay) }));
            don.push({
                ma: `M${String(don.length + 1).padStart(4, '0')}`,
                email: kh.email,
                ngay,
                items,
                ...maGiamCuaDon(items.reduce((t, it) => t + it.gia, 0), items.length, laKhachMoi, r()),
            });
        }
    }
    return { don, khach };
};

const MAU = taoDonMau();

const chiaTienThu = (d) => {
    const { tamTinh } = tinhTienDon(d);
    const giam = d.giamGia ?? 0;
    let con = giam;
    return d.items.map((it, i) => {
        const phan = i === d.items.length - 1 ? con : tamTinh ? Math.round((giam * it.gia) / tamTinh / 1000) * 1000 : 0;
        con -= phan;
        return { ...it, thu: it.gia - phan };
    });
};

const trong = (ngay, tu, den) => {
    const t = docNgay(ngay);
    return t >= tu && t <= den;
};

const bangTen = (taiKhoan) =>
    new Map([...MAU.khach.map((k) => [k.email, k.hoTen]), ...taiKhoan.filter((t) => t.vaiTro !== 'admin').map((t) => [t.email, t.hoTen])]);

export const layDonHang = (donThat, taiKhoan) => {
    const ten = bangTen(taiKhoan);
    return [...donThat.map((d) => ({ ...d, nguon: 'that' })).reverse(), ...MAU.don.map((d) => ({ ...d, nguon: 'mau' })).reverse()]
        .map((d) => ({
            ...d,
            ...tinhTienDon(d),
            giamGia: d.giamGia ?? 0,
            items: chiaTienThu(d).map((it) => ({ ...it, ten: timMau(it.id)?.ten ?? it.id })),
            tenKhach: ten.get(d.email) ?? d.nguoiMua?.hoTen ?? d.email.split('@')[0],
        }))
        .sort((a, b) => b.ngay.localeCompare(a.ngay));
};

export const tinhThongKe = (soNgay, donThat) => {
    const den = new Date();
    den.setHours(23, 59, 59, 999);
    const tu = new Date(den - soNgay * NGAY + 1);
    const tatCaDon = [...donThat, ...MAU.don].filter((d) => !d.quaTang);
    const donKy = tatCaDon.filter((d) => trong(d.ngay, tu, den));
    const muaDauTien = new Map();
    [...tatCaDon].sort((a, b) => a.ngay.localeCompare(b.ngay)).forEach((d) => !muaDauTien.has(d.email) && muaDauTien.set(d.email, d.ngay));
    return {
        doanhThu: donKy.reduce((t, d) => t + tinhTienDon(d).tong, 0),
        soDon: donKy.length,
        soKhachMoi: [...muaDauTien.values()].filter((ngay) => trong(ngay, tu, den)).length,
    };
};

export const layKhachHang = (donThat, taiKhoan) => {
    const theoEmail = new Map();
    [...layDonHang(donThat, taiKhoan)].reverse().forEach((d) => {
        const k = theoEmail.get(d.email) ?? { email: d.email, hoTen: d.tenKhach, soDon: 0, soMau: 0, tongChi: 0, ganNhat: null, coTaiKhoan: false };
        k.soDon += 1;
        if (!d.quaTang) k.soMau += d.items.length;
        k.tongChi += d.tong;
        k.ganNhat = d.ngay;
        k.dauTien ??= d.ngay;
        theoEmail.set(d.email, k);
    });
    taiKhoan
        .filter((t) => t.vaiTro !== 'admin')
        .forEach((t) => {
            const k = theoEmail.get(t.email) ?? { email: t.email, soDon: 0, soMau: 0, tongChi: 0, ganNhat: null };
            theoEmail.set(t.email, { ...k, hoTen: t.hoTen, sdt: t.sdt, anh: t.anh, ngaySinh: t.ngaySinh, xacMinhNgaySinh: t.xacMinhNgaySinh, minhChung: t.minhChung, ngayTao: t.ngayTao, testSinhNhat: t.testSinhNhat, coTaiKhoan: true });
        });
    return [...theoEmail.values()].sort((a, b) => (b.ganNhat ?? '').localeCompare(a.ganNhat ?? ''));
};

export const layThongKeMau = (donThat, taiKhoan, { caAn = false } = {}) => {
    const dong = layDonHang(donThat, taiKhoan).filter((d) => !d.quaTang).flatMap((d) => d.items);
    return (caAn ? tatCaMau : mauWeb).map((mau) => {
        const cuaMau = dong.filter((it) => it.id === mau.id);
        return { mau, luot: cuaMau.length, doanhSo: cuaMau.reduce((t, it) => t + it.thu, 0) };
    });
};
