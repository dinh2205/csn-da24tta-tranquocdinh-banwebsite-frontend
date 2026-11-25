import { createContext, useContext, useState } from 'react';
import { doc, ghi, xoa } from '../utils/luuTru';
import { TAI_KHOAN_DEMO } from '../data/quaTang';

// Tài khoản người dùng (đăng ký, đăng nhập, đăng xuất, sửa hồ sơ, đổi mật khẩu).
// Lưu trên trình duyệt:
//   wd_tai_khoan: danh sách tất cả tài khoản đã đăng ký (localStorage)
//   wd_dang_nhap: email người đang đăng nhập. Có tích "Ghi nhớ" thì lưu localStorage (tắt trình duyệt vẫn nhớ),
//                 không tích thì lưu sessionStorage (đóng tab là phải đăng nhập lại)
// Lưu ý: đây là mô phỏng nên mật khẩu lưu thẳng trên trình duyệt. Web thật phải để backend kiểm tra và mã hóa.
const KHOA_TAI_KHOAN = 'wd_tai_khoan';
const KHOA_DANG_NHAP = 'wd_dang_nhap';

const TaiKhoanContext = createContext(null);

// Tài khoản quản trị có sẵn (vaiTro = 'admin'): đăng nhập xong vào thẳng trang /admin
const TAI_KHOAN_ADMIN = { hoTen: 'Admin', email: 'admin@websitedesign.vn', sdt: '', matKhau: 'admin123', vaiTro: 'admin', ngaySinh: '', gioiTinh: '', anh: '' };
// Tên đăng nhập ngắn của admin (gõ ở ô tài khoản thay cho email), mật khẩu vẫn là matKhau ở trên
const TEN_DANG_NHAP_ADMIN = 'adminws';
// Luôn có tài khoản quản trị trong danh sách (trình duyệt mới chưa lưu gì cũng đăng nhập được)
const coAdminGoc = (ds) => (ds.some((t) => t.email === TAI_KHOAN_ADMIN.email) ? ds : [TAI_KHOAN_ADMIN, ...ds]);
// Thêm tài khoản khách mẫu (đã mua 10 mẫu, sinh nhật 24/11) để chạy thử quà tri ân + thiệp sinh nhật (data/quaTang.js)
// Tài khoản test đã lưu trên trình duyệt: tên luôn theo bản trong code (đổi tên ở data/quaTang.js là cập nhật ngay)
const coAdmin = (ds) => {
    const co = coAdminGoc(ds);
    return co.some((t) => t.email === TAI_KHOAN_DEMO.email) ? co.map((t) => (t.email === TAI_KHOAN_DEMO.email ? { ...t, hoTen: TAI_KHOAN_DEMO.hoTen } : t)) : [...co, TAI_KHOAN_DEMO];
};

// Email viết hoa / thường hay có khoảng trắng thừa vẫn tính là 1
const chuanEmail = (email) => email.trim().toLowerCase();
// Số điện thoại chỉ giữ chữ số (bỏ khoảng trắng, dấu chấm...) để so trùng chính xác
const chuanSdt = (sdt) => (sdt ?? '').replace(/\D/g, '');

export function TaiKhoanProvider({ children }) {
    const [dsTaiKhoan, setDsTaiKhoan] = useState(() => coAdmin(doc(KHOA_TAI_KHOAN, [])));
    const [emailDangNhap, setEmailDangNhap] = useState(() => doc(KHOA_DANG_NHAP, null) ?? doc(KHOA_DANG_NHAP, null, sessionStorage));

    // Lưu danh sách tài khoản vào state (để giao diện vẽ lại) và localStorage (để tải lại trang vẫn còn)
    const luuDs = (ds) => {
        const ok = ghi(KHOA_TAI_KHOAN, ds);
        if (ok) setDsTaiKhoan(ds);
        return ok;
    };

    // Người đang đăng nhập (null = chưa đăng nhập). Bỏ mật khẩu ra, các trang không cần biết
    const tk = dsTaiKhoan.find((t) => t.email === emailDangNhap);
    // coMatKhau: false = tài khoản tạo bằng Google, không có mật khẩu (trang Thông tin cá nhân khóa khung đổi mật khẩu)
    const user = tk ? { ...tk, matKhau: undefined, coMatKhau: !!tk.matKhau } : null;
    const laAdmin = tk?.vaiTro === 'admin';
    // Danh sách tài khoản cho trang quản trị (bỏ mật khẩu)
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

    // Đăng nhập bằng Google (hoSo lấy từ utils/dangNhapNgoai.js): lần đầu tạo tài khoản không mật khẩu (matKhau: null);
    // email đã có tài khoản thì vào đúng tài khoản đó vì Google đã xác nhận email. Riêng tài khoản quản trị chỉ vào bằng mật khẩu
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

    // Sửa hồ sơ người đang đăng nhập (không cho đổi email vì email dùng làm mã tài khoản)
    const capNhatHoSo = (thayDoi) => {
        // Số điện thoại không được trùng tài khoản khác
        if (thayDoi.sdt && dsTaiKhoan.some((t) => t.email !== emailDangNhap && chuanSdt(t.sdt) === chuanSdt(thayDoi.sdt))) {
            return { ok: false, truong: 'sdt', loi: 'Số điện thoại này đã được tài khoản khác sử dụng' };
        }
        // Ngày sinh chỉ đặt 1 lần (chống sửa ngày sinh để lấy voucher sinh nhật, xem data/quaTang.js).
        // Chỉ sửa lại được khi admin đã TỪ CHỐI giấy tờ (sửa xong phải gửi giấy tờ lại)
        const them = {};
        if (thayDoi.ngaySinh !== undefined && thayDoi.ngaySinh !== (tk?.ngaySinh ?? '')) {
            if (tk?.ngaySinh && tk.xacMinhNgaySinh !== 'tu-choi') return { ok: false, truong: 'ngaySinh', loi: 'Ngày sinh đã đặt nên không đổi được. Cần sửa, bạn liên hệ hỗ trợ nhé' };
            them.xacMinhNgaySinh = undefined;
            them.lyDoTuChoi = undefined;
        }
        const ok = luuDs(dsTaiKhoan.map((t) => (t.email === emailDangNhap ? { ...t, ...thayDoi, ...them, email: t.email } : t)));
        return ok ? { ok: true } : { ok: false, loi: 'Không lưu được, ảnh đại diện có thể quá lớn' };
    };

    // XÁC MINH NGÀY SINH: khách gửi ảnh giấy tờ (đã thu nhỏ, dạng data:image) → chờ admin duyệt
    const guiMinhChungNgaySinh = (anh) => {
        if (!tk?.ngaySinh) return { ok: false, loi: 'Bạn cần lưu ngày sinh trước khi gửi giấy tờ' };
        const ok = luuDs(dsTaiKhoan.map((t) => (t.email === emailDangNhap ? { ...t, minhChung: { anh, lucGui: new Date().toISOString() }, xacMinhNgaySinh: 'cho-duyet', lyDoTuChoi: undefined } : t)));
        return ok ? { ok: true } : { ok: false, loi: 'Ảnh quá lớn, không lưu được. Bạn chụp lại ảnh nhỏ hơn nhé' };
    };
    // Admin bật / tắt CHẾ ĐỘ TEST SINH NHẬT cho 1 tài khoản (luôn trong tuần sinh nhật, thiệp luôn hiện) – để chạy thử
    const datTestSinhNhat = (email, bat) => luuDs(dsTaiKhoan.map((t) => (t.email === email ? { ...t, testSinhNhat: bat || undefined } : t)));
    // Admin duyệt / từ chối: xong là XÓA ảnh giấy tờ (không giữ dữ liệu nhạy cảm), chỉ giữ kết quả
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

// Dùng trong component: const { user, dangNhap } = useTaiKhoan();
export const useTaiKhoan = () => useContext(TaiKhoanContext);
