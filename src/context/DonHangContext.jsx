import { createContext, useContext, useEffect, useState, useSyncExternalStore } from 'react';
import { tinhTienDon } from '../data/donhang/donHang';
import mauWeb, { layPhienBanMau, ngheThayDoiMau } from '../data/mau/mauWeb';
import { docKhoaQuanTri, doiTrangThaiDonMay, guiDonLenMay, huyDonChuaTra, kiemTraThanhToan, layDonTheoMa, layTatCaDonMay, luuKhoaQuanTri, taoMaDon } from '../data/donhang/thanhToan';
import { doc, ghi } from '../utils/luuTru';
import { useDongBo } from '../utils/hooks/useDongBo';
import { useTaiKhoan } from './TaiKhoanContext';
import { DON_CO_SAN, dungMaSinhNhat, taoDonQua, traLaiMaSinhNhat } from '../data/khuyenmai/quaTang';
import { danhDauDaDung, traLaiVoucher } from '../utils/khuyenmai/voucherDiem';

export const daThanhToan = (d) => d.trangThai !== 'cho-xac-nhan' && d.trangThai !== 'da-huy';
const SU_KIEN_DON = 'wd-don-hang-doi';
const KHOA_DON = 'wd_don_hang';
const KHOA_NHAP = 'wd_don_nhap';
const docNhap = () => doc(KHOA_NHAP, []).filter((x) => Date.now() - x.luc < 7 * 86400000);
const KHOA_DANH_GIA = 'wd_danh_gia';

const DonHangContext = createContext(null);

const homNay = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export function DonHangProvider({ children }) {
    const { user, laAdmin } = useTaiKhoan();
    const [donLuu, setTatCa] = useState(() => doc(KHOA_DON, []));
    const tatCaDon = [...DON_CO_SAN, ...donLuu];
    useDongBo(KHOA_DON, SU_KIEN_DON, () => setTatCa(doc(KHOA_DON, [])));
    const tatCa = tatCaDon.filter(daThanhToan);
    const donChoXacNhan = tatCaDon.filter((d) => d.trangThai === 'cho-xac-nhan').reverse();
    const donDaHuy = tatCaDon.filter((d) => d.trangThai === 'da-huy').reverse();
    const donChoCuaToi = user ? donChoXacNhan.filter((d) => d.email === user.email) : [];
    const luuDon = (moi) => {
        setTatCa(moi);
        ghi(KHOA_DON, moi);
        window.dispatchEvent(new Event(SU_KIEN_DON));
    };
    useSyncExternalStore(ngheThayDoiMau, layPhienBanMau);

    const donCuaToi = user ? tatCa.filter((d) => d.email === user.email).reverse() : [];
    const daMua = (id) => donCuaToi.some((d) => d.items.some((it) => it.id === id));

    const demLuotBan = {};
    tatCa.forEach((d) => d.items.forEach((it) => (demLuotBan[it.id] = (demLuotBan[it.id] ?? 0) + 1)));
    const mauCoLuotBan = mauWeb.map((m) => ({ ...m, luotBan: (m.luotBanCoSan ?? 0) + (demLuotBan[m.id] ?? 0) }));

    const maDonTiep = () => taoMaDon(tatCaDon.map((d) => d.ma));
    const dungDon = ({ ma, items, maGiam, giamGia, nguoiMua, daTra = false }) => {
        const bayGio = new Date().toISOString();
        return {
            ma,
            email: user.email,
            ngay: homNay(),
            items: items.map((m) => ({ id: m.id, ten: m.ten, gia: m.gia })),
            maGiam,
            giamGia,
            nguoiMua,
            trangThai: daTra ? 'da-thanh-toan' : 'cho-xac-nhan',
            lucDat: bayGio,
            ...(daTra && { ngayXacNhan: bayGio, tuDong: true }),
        };
    };
    const taoDonNhap = (thongTin) => {
        const don = dungDon(thongTin);
        ghi(KHOA_NHAP, [...docNhap(), { ma: don.ma, email: don.email, luc: Date.now() }]);
        guiDonLenMay(don, true);
    };
    const taoDon = (thongTin) => {
        const don = dungDon(thongTin);
        const { ma } = don;
        ghi(KHOA_NHAP, docNhap().filter((x) => x.ma !== ma));
        luuDon([...doc(KHOA_DON, []).filter((x) => x.ma !== ma), don]);
        guiDonLenMay(don);
        return ma;
    };
    const datTrangThai = (ma, trangThai, them = {}) =>
        luuDon(doc(KHOA_DON, []).map((x) => (x.ma === ma ? { ...x, trangThai, ...(trangThai === 'da-thanh-toan' && { ngay: homNay(), ngayXacNhan: new Date().toISOString() }), ...them } : x)));

    const emailKhach = user?.email;
    useEffect(() => {
        if (!emailKhach) return;
        const kiem = async () => {
            const nhap = docNhap().filter((x) => x.email === emailKhach).slice(-50);
            if (nhap.length === 0) return;
            const kq = await layDonTheoMa(nhap.map((x) => x.ma));
            if (!kq.ok || kq.don.length === 0) return;
            const daCo = doc(KHOA_DON, []);
            const moi = kq.don.filter((d) => !daCo.some((x) => x.ma === d.ma));
            moi.filter((d) => d.maGiam).forEach((d) => {
                danhDauDaDung(d.email, d.maGiam, d.ma);
                dungMaSinhNhat(d.email, d.maGiam, d.ma);
            });
            ghi(KHOA_NHAP, docNhap().filter((x) => !kq.don.some((d) => d.ma === x.ma)));
            if (moi.length) luuDon([...daCo, ...moi]);
        };
        kiem();
        const h = setInterval(kiem, 15000);
        return () => clearInterval(h);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [emailKhach]);

    const maCho = donChoCuaToi.map((d) => d.ma).join(',');
    useEffect(() => {
        if (!maCho) return;
        const kiem = async () => {
            const cho = doc(KHOA_DON, []).filter((x) => x.trangThai === 'cho-xac-nhan' && maCho.includes(x.ma));
            if (cho.length === 0) return;
            const kq = await layDonTheoMa(cho.map((d) => d.ma));
            if (kq.ok) {
                cho.filter((d) => !kq.don.some((x) => x.ma === d.ma)).forEach((d) => guiDonLenMay(d));
                kq.don.filter((x) => x.trangThai !== 'cho-xac-nhan').forEach((x) => datTrangThai(x.ma, x.trangThai, x.tuDong ? { tuDong: true } : {}));
                return;
            }
            for (const d of cho) {
                const tt = await kiemTraThanhToan(d.ma);
                if (tt.daTra && tt.soTien >= tinhTienDon(d).tong) datTrangThai(d.ma, 'da-thanh-toan', { tuDong: true });
            }
        };
        kiem();
        const h = setInterval(kiem, 15000);
        return () => clearInterval(h);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [maCho]);

    const [khoaQT, setKhoaQT] = useState(docKhoaQuanTri);
    const [ketNoi, setKetNoi] = useState({ trangThai: khoaQT ? 'dang-tai' : 'chua-co-khoa', soDon: 0 });
    useEffect(() => {
        if (!laAdmin || !khoaQT) return;
        const tai = async () => {
            const kq = await layTatCaDonMay(khoaQT);
            if (!kq.ok) return setKetNoi({ trangThai: kq.maLoi === 401 ? 'sai-khoa' : 'loi', soDon: 0 });
            const theoMa = new Map(doc(KHOA_DON, []).map((d) => [d.ma, d]));
            kq.don.forEach((d) => theoMa.set(d.ma, { ...theoMa.get(d.ma), ...d, tuMay: true }));
            luuDon([...theoMa.values()].sort((a, b) => (a.lucDat ?? a.ngay).localeCompare(b.lucDat ?? b.ngay)));
            setKetNoi({ trangThai: 'ok', soDon: kq.don.length });
        };
        tai();
        const h = setInterval(tai, 20000);
        return () => clearInterval(h);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [laAdmin, khoaQT]);
    const datKhoaQuanTri = (k) => {
        luuKhoaQuanTri(k.trim());
        setKhoaQT(k.trim());
        setKetNoi({ trangThai: k.trim() ? 'dang-tai' : 'chua-co-khoa', soDon: 0 });
    };

    const doiTrenMay = (ma, trangThai) => khoaQT && doiTrangThaiDonMay(khoaQT, ma, trangThai);
    const xacNhanDon = (ma) => {
        datTrangThai(ma, 'da-thanh-toan');
        doiTrenMay(ma, 'da-thanh-toan');
    };
    const huyDon = (ma) => {
        datTrangThai(ma, 'da-huy');
        doiTrenMay(ma, 'da-huy');
    };

    const khachTraTien = (ma) => datTrangThai(ma, 'da-thanh-toan', { tuDong: true });
    const khachHuyDon = async (ma) => {
        const don = donChoCuaToi.find((d) => d.ma === ma);
        if (!don) return { ok: false, loi: `Đơn #${ma} không còn chờ thanh toán` };
        const kq = await huyDonChuaTra(ma, don.email);
        if (kq.maLoi === 409) return { ok: false, loi: `Đơn #${ma} đã có tiền chuyển vào nên không hủy được. Bạn chờ hệ thống cập nhật nhé.` };
        const mayKhongCoDon = !kq.ok && [200, 404, 405, 503].includes(kq.maLoi);
        if (!kq.ok && !mayKhongCoDon) return { ok: false, loi: 'Chưa hủy được đơn, bạn kiểm tra mạng rồi thử lại nhé.' };
        datTrangThai(ma, 'da-huy');
        if (don.maGiam) {
            traLaiVoucher(don.email, don.maGiam, ma);
            traLaiMaSinhNhat(don.email, don.maGiam, ma);
        }
        return { ok: true };
    };

    const [danhGia, setDanhGia] = useState(() => doc(KHOA_DANH_GIA, {}));
    const chuan = (dg) => (typeof dg === 'number' ? { sao: dg, nhanXet: '' } : dg);
    const danhGiaCuaToi = (id) => {
        const dg = user ? danhGia[user.email]?.[id] : null;
        return dg == null ? null : chuan(dg);
    };
    const danhGiaCuaMau = (id) => {
        const dsTaiKhoan = doc('wd_tai_khoan', []);
        return Object.entries(danhGia)
            .filter(([, theoMau]) => theoMau[id] != null)
            .map(([email, theoMau]) => {
                const dg = chuan(theoMau[id]);
                const hoTen = dg.hoTen || dsTaiKhoan.find((t) => t.email === email)?.hoTen || email.split('@')[0];
                return { ...dg, hoTen, email, laCuaToi: email === user?.email };
            })
            .sort((a, b) => (b.ngay ?? '').localeCompare(a.ngay ?? ''));
    };
    const guiDanhGia = (id, { sao, nhanXet }) => {
        if (!user || !daMua(id)) return;
        const moi = { ...danhGia, [user.email]: { ...danhGia[user.email], [id]: { sao, nhanXet: nhanXet.trim(), ngay: homNay(), hoTen: user.hoTen } } };
        setDanhGia(moi);
        ghi(KHOA_DANH_GIA, moi);
    };

    const tangMau = (email, hoTen, mau, sinhNhat = false) => {
        const don = taoDonQua(email, hoTen, mau, sinhNhat);
        luuDon([...doc(KHOA_DON, []), don]);
        return don.ma;
    };

    return <DonHangContext.Provider value={{ donHang: tatCa, donCuaToi, daMua, mauCoLuotBan, taoDon, taoDonNhap, maDonTiep, donChoXacNhan, donDaHuy, donChoCuaToi, xacNhanDon, huyDon, khachTraTien, khachHuyDon, ketNoi, khoaQT, datKhoaQuanTri, danhGiaCuaToi, danhGiaCuaMau, guiDanhGia, tangMau }}>{children}</DonHangContext.Provider>;
}

export const useDonHang = () => useContext(DonHangContext);
