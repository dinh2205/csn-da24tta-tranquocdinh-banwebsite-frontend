import mauWeb, { mauGoc, tatCaMau, timMau } from './mauWeb';
import { tinhTienDon } from './donHang';
import { boDau } from '../utils/chuyenDoi';
import { BAT_NOEL, BAT_TET } from '../utils/batTet';
import { GOC_BLACK_FRIDAY, MAU_BLACK_FRIDAY } from '../utils/nhanMau';
import { SU_KIEN_CO_SAN } from './suKienCoSan';

const NGAY = 86400000;
export const NGAY_MO_BAN = '2026-11-01';

const taoNgauNhien = (hat) => {
    let s = hat;
    return () => {
        s = (s * 1103515245 + 12345) % 2147483648;
        return s / 2147483648;
    };
};

const chuoiNgay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const docNgay = (s) => new Date(`${s.slice(0, 10)}T12:00:00`);

const HO = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Võ', 'Đặng', 'Bùi', 'Huỳnh', 'Ngô'];
const DEM_TEN = ['Minh Anh', 'Thị Bảo Ngọc', 'Quang Huy', 'Thị Mai', 'Văn Dũng', 'Gia Hân', 'Đức Huy', 'Thanh Tâm', 'Ngọc Lan', 'Hoàng Nam', 'Thu Hà', 'Quốc Bảo'];

const trongLich = (ngay, s) => ngay >= s.batDau && ngay <= s.ketThuc;
const giaLucDo = (mau, ngay) => {
    const sk = SU_KIEN_CO_SAN.filter((s) => (BAT_TET || s.id !== 'sk-tet') && (BAT_NOEL || s.id !== 'sk-giang-sinh') && trongLich(ngay, s) && s.dsMau.includes(mau.id)).sort((a, b) => b.giam - a.giam)[0];
    const giam = sk ? sk.giamTheoMau?.[mau.id] ?? sk.giam : trongLich(ngay, GOC_BLACK_FRIDAY) ? MAU_BLACK_FRIDAY[mau.id] : 0;
    return giam ? Math.round(((mau.giaGoc || mau.gia) * (100 - giam)) / 100 / 1000) * 1000 : mau.gia;
};

const taoDonMau = () => {
    const ds = mauGoc;
    if (ds.length === 0) return { don: [], khach: [] };
    const r = taoNgauNhien(20261020);
    const homNay = new Date();
    homNay.setHours(12, 0, 0, 0);
    const khach = [];
    const don = [];
    const soNgay = Math.max(-1, Math.round((homNay - docNgay(NGAY_MO_BAN)) / NGAY));
    for (let i = soNgay; i >= 0; i--) {
        const tiLe = 0.8;
        const soDon = r() < tiLe ? (r() < 0.3 ? 2 : 1) : 0;
        for (let k = 0; k < soDon; k++) {
            const mau = ds[Math.floor(r() * ds.length)];
            let kh;
            if (khach.length === 0 || r() < 0.7) {
                const ten = `${HO[Math.floor(r() * HO.length)]} ${DEM_TEN[Math.floor(r() * DEM_TEN.length)]}`;
                kh = { hoTen: ten, email: `${boDau(ten).replace(/\s+/g, '')}${khach.length + 1}@gmail.com` };
                khach.push(kh);
            } else kh = khach[Math.floor(r() * khach.length)];
            const coMa = r() < 0.16;
            const ngay = chuoiNgay(new Date(homNay - i * NGAY));
            const gia = giaLucDo(mau, ngay);
            don.push({
                ma: `M${String(don.length + 1).padStart(4, '0')}`,
                email: kh.email,
                ngay,
                items: [{ id: mau.id, gia }],
                ...(coMa && { maGiam: 'WELCOME10', giamGia: Math.round((gia * 0.1) / 1000) * 1000 }),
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
        const phan = i === d.items.length - 1 ? con : Math.round(tamTinh ? (giam * it.gia) / tamTinh : 0);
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
