import { createContext, useContext, useState } from 'react';
import { doc, ghi, xoa } from '../utils/luuTru';
import { TAI_KHOAN_DEMO } from '../data/khuyenmai/quaTang';

const KHOA_TAI_KHOAN = 'wd_tai_khoan';
const KHOA_DANG_NHAP = 'wd_dang_nhap';

const TaiKhoanContext = createContext(null);

const TAI_KHOAN_ADMIN = { hoTen: 'Admin', email: 'admin@websitedesign.vn', sdt: '', matKhau: 'admin123', vaiTro: 'admin', ngaySinh: '', gioiTinh: '', anh: '' };
const TEN_DANG_NHAP_ADMIN = 'adminws';
const coAdminGoc = (ds) => (ds.some((t) => t.email === TAI_KHOAN_ADMIN.email) ? ds : [TAI_KHOAN_ADMIN, ...ds]);
const coAdmin = (ds) => {
    const co = coAdminGoc(ds);
    return co.some((t) => t.email === TAI_KHOAN_DEMO.email) ? co.map((t) => (t.email === TAI_KHOAN_DEMO.email ? { ...t, hoTen: TAI_KHOAN_DEMO.hoTen } : t)) : [...co, TAI_KHOAN_DEMO];
};

const chuanEmail = (email) => email.trim().toLowerCase();
const chuanSdt = (sdt) => (sdt ?? '').replace(/\D/g, '');

export function TaiKhoanProvider({ children }) {
    const [dsTaiKhoan, setDsTaiKhoan] = useState(() => coAdmin(doc(KHOA_TAI_KHOAN, [])));
    const [emailDangNhap, setEmailDangNhap] = useState(() => doc(KHOA_DANG_NHAP, null) ?? doc(KHOA_DANG_NHAP, null, sessionStorage));

    const luuDs = (ds) => {
        const ok = ghi(KHOA_TAI_KHOAN, ds);
        if (ok) setDsTaiKhoan(ds);
        return ok;
    };

    const tk = dsTaiKhoan.find((t) => t.email === emailDangNhap);
    const user = tk ? { ...tk, matKhau: undefined, coMatKhau: !!tk.matKhau } : null;
    const laAdmin = tk?.vaiTro === 'admin';
    const taiKhoan = dsTaiKhoan.map((t) => ({ ...t, matKhau: undefined }));

    const dangKy = ({ hoTen, email, sdt, matKhau }) => {
        const e = chuanEmail(email);
        if (dsTaiKhoan.some((t) => t.email === e)) return { ok: false, truong: 'email', loi: 'Email này đã được đăng ký' };
        if (dsTaiKhoan.some((t) => chuanSdt(t.sdt) === chuanSdt(sdt))) return { ok: false, truong: 'sdt', loi: 'Số điện thoại này đã được đăng ký' };
        luuDs([...dsTaiKhoan, { hoTen: hoTen.trim(), email: e, sdt, matKhau, ngaySinh: '', gioiTinh: '', anh: '', ngayTao: new Date().toISOString().slice(0, 10) }]);
        return { ok: true };
    };

    const dangNhap = (email, matKhau, ghiNho) => {
        const e = chuanEmail(email) === TEN_DANG_NHAP_ADMIN ? TAI_KHOAN_ADMIN.email : chuanEmail(email);
        const timThay = dsTaiKhoan.find((t) => t.email === e);
        if (!timThay) return { ok: false, loi: 'Email này chưa được đăng ký' };
        if (timThay.matKhau !== matKhau) return { ok: false, loi: 'Mật khẩu không đúng' };
        xoa(KHOA_DANG_NHAP);
        xoa(KHOA_DANG_NHAP, sessionStorage);
        ghi(KHOA_DANG_NHAP, e, ghiNho ? localStorage : sessionStorage);
        setEmailDangNhap(e);
        return { ok: true, laAdmin: timThay.vaiTro === 'admin' };
    };

    const dangNhapMangXaHoi = ({ hoTen, email, anh, nguon }) => {
        const e = chuanEmail(email);
        const timThay = dsTaiKhoan.find((t) => t.email === e);
        if (timThay?.vaiTro === 'admin') return { ok: false, loi: 'Tài khoản quản trị chỉ đăng nhập bằng mật khẩu' };
        if (!timThay) {
            const ok = luuDs([...dsTaiKhoan, { hoTen: hoTen.trim(), email: e, sdt: '', matKhau: null, nguon, ngaySinh: '', gioiTinh: '', anh, ngayTao: new Date().toISOString().slice(0, 10) }]);
            if (!ok) return { ok: false, loi: 'Chưa lưu được tài khoản, bạn vui lòng thử lại' };
        }
        xoa(KHOA_DANG_NHAP);
        xoa(KHOA_DANG_NHAP, sessionStorage);
        ghi(KHOA_DANG_NHAP, e, sessionStorage);
        setEmailDangNhap(e);
        return { ok: true };
    };

    const dangXuat = () => {
        xoa(KHOA_DANG_NHAP);
        xoa(KHOA_DANG_NHAP, sessionStorage);
        setEmailDangNhap(null);
    };

    const capNhatHoSo = (thayDoi) => {
        if (thayDoi.sdt && dsTaiKhoan.some((t) => t.email !== emailDangNhap && chuanSdt(t.sdt) === chuanSdt(thayDoi.sdt))) {
            return { ok: false, truong: 'sdt', loi: 'Số điện thoại này đã được tài khoản khác sử dụng' };
        }
        const them = {};
        if (thayDoi.ngaySinh !== undefined && thayDoi.ngaySinh !== (tk?.ngaySinh ?? '')) {
            if (tk?.ngaySinh && tk.xacMinhNgaySinh !== 'tu-choi') return { ok: false, truong: 'ngaySinh', loi: 'Ngày sinh đã đặt nên không đổi được. Cần sửa, bạn liên hệ hỗ trợ nhé' };
            them.xacMinhNgaySinh = undefined;
            them.lyDoTuChoi = undefined;
        }
        const ok = luuDs(dsTaiKhoan.map((t) => (t.email === emailDangNhap ? { ...t, ...thayDoi, ...them, email: t.email } : t)));
        return ok ? { ok: true } : { ok: false, loi: 'Không lưu được, ảnh đại diện có thể quá lớn' };
    };

    const guiMinhChungNgaySinh = (anh) => {
        if (!tk?.ngaySinh) return { ok: false, loi: 'Bạn cần lưu ngày sinh trước khi gửi giấy tờ' };
        const ok = luuDs(dsTaiKhoan.map((t) => (t.email === emailDangNhap ? { ...t, minhChung: { anh, lucGui: new Date().toISOString() }, xacMinhNgaySinh: 'cho-duyet', lyDoTuChoi: undefined } : t)));
        return ok ? { ok: true } : { ok: false, loi: 'Ảnh quá lớn, không lưu được. Bạn chụp lại ảnh nhỏ hơn nhé' };
    };
    const datTestSinhNhat = (email, bat) => luuDs(dsTaiKhoan.map((t) => (t.email === email ? { ...t, testSinhNhat: bat || undefined } : t)));
    const duyetNgaySinh = (email, dongY, lyDo = '') =>
        luuDs(dsTaiKhoan.map((t) => (t.email === email ? { ...t, minhChung: null, xacMinhNgaySinh: dongY ? 'da-duyet' : 'tu-choi', lyDoTuChoi: dongY ? undefined : lyDo, ngayDuyet: new Date().toISOString().slice(0, 10) } : t)));

    const doiMatKhau = (cu, moi) => {
        if (tk?.matKhau !== cu) return { ok: false, loi: 'Mật khẩu hiện tại không đúng' };
        luuDs(dsTaiKhoan.map((t) => (t.email === emailDangNhap ? { ...t, matKhau: moi } : t)));
        return { ok: true };
    };

    return (
        <TaiKhoanContext.Provider value={{ user, laAdmin, taiKhoan, dangKy, dangNhap, dangNhapMangXaHoi, dangXuat, capNhatHoSo, doiMatKhau, guiMinhChungNgaySinh, duyetNgaySinh, datTestSinhNhat }}>
            {children}
        </TaiKhoanContext.Provider>
    );
}

export const useTaiKhoan = () => useContext(TaiKhoanContext);
