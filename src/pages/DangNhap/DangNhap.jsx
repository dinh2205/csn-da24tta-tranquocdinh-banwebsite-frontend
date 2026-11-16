import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import KhungXacThuc from '../../components/bieumau/KhungXacThuc';
import TruongNhap from '../../components/bieumau/TruongNhap';
import TruongMatKhau from '../../components/bieumau/TruongMatKhau';
import TruongCaptcha from '../../components/bieumau/TruongCaptcha';
import NutGoogle from '../../components/bieumau/NutGoogle';

// Ký tự của mã captcha: bỏ các ký tự dễ nhầm (0/O, 1/I/L)
const KY_TU_CAPTCHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const taoMaCaptcha = () => Array.from({ length: 5 }, () => KY_TU_CAPTCHA[Math.floor(Math.random() * KY_TU_CAPTCHA.length)]).join('');

// Trang Đăng nhập (/dang-nhap)
function DangNhap() {
    const navigate = useNavigate();
    const { user, laAdmin, dangNhap } = useTaiKhoan();
    // state có thể có: email (vừa đăng ký xong thì điền sẵn), thongBao (câu báo xanh),
    // from (trang bị chặn vì chưa đăng nhập, vd /gio-hang → đăng nhập xong quay lại đó)
    const { state } = useLocation();
    // Tài khoản quản trị không có trang cần quay lại thì vào thẳng trang quản trị
    const veTrang = state?.from ?? (laAdmin ? '/admin' : '/tai-khoan');

    const [email, setEmail] = useState(state?.email ?? '');
    const [matKhau, setMatKhau] = useState('');
    const [ghiNho, setGhiNho] = useState(false);
    const [loi, setLoi] = useState({}); // { email: '...', matKhau: '...' }, rỗng = không có lỗi
    const [baoQuenMatKhau, setBaoQuenMatKhau] = useState(false);
    const [maCaptcha, setMaCaptcha] = useState(taoMaCaptcha);
    const [nhapCaptcha, setNhapCaptcha] = useState('');
    const doiCaptcha = () => {
        setMaCaptcha(taoMaCaptcha());
        setNhapCaptcha('');
    };

    const gui = (e) => {
        e.preventDefault();

        // 1. Kiểm tra từng ô
        const l = {};
        if (!/^\S+@\S+\.\S+$/.test(email)) l.email = 'Email không hợp lệ';
        if (!matKhau) l.matKhau = 'Vui lòng nhập mật khẩu';
        // Mã không phân biệt hoa thường; nhập sai thì đổi mã mới
        if (!nhapCaptcha.trim()) l.captcha = 'Vui lòng nhập mã xác thực';
        else if (nhapCaptcha.trim().toUpperCase() !== maCaptcha) {
            l.captcha = 'Mã xác thực không đúng, vui lòng nhập mã mới';
            doiCaptcha();
        }
        setLoi(l);
        if (Object.keys(l).length > 0) return;

        // 2. Đúng định dạng thì kiểm tra tài khoản đã đăng ký. Sai email / mật khẩu thì báo lỗi ở ô tương ứng
        const kq = dangNhap(email, matKhau, ghiNho);
        if (!kq.ok) {
            setLoi(kq.loi.startsWith('Email') ? { email: kq.loi } : { matKhau: kq.loi });
            doiCaptcha();
            return;
        }
        navigate(state?.from ?? (kq.laAdmin ? '/admin' : '/tai-khoan'), { replace: true });
    };

    // Đã đăng nhập rồi mà vẫn mở trang này thì chuyển đi luôn
    if (user) return <Navigate to={veTrang} replace />;

    return (
        <KhungXacThuc>
            {/* 1. TIÊU ĐỀ */}
            <h1 className="text-center text-3xl font-extrabold text-slate-900">Đăng nhập</h1>

            {/* 2. FORM (noValidate: dùng báo lỗi riêng) */}
            <form onSubmit={gui} className="mt-7 space-y-4" noValidate>
                {state?.thongBao && (
                    <p className="rounded-lg bg-emerald-500 px-3.5 py-2.5 text-sm font-medium text-white shadow-md shadow-emerald-900/20">{state.thongBao}</p>
                )}

                <TruongNhap
                    id="email"
                    nhan="Email *"
                    type="email"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        setLoi({ ...loi, email: '' });
                    }}
                    loi={loi.email}
                    placeholder="Nhập email của bạn"
                    autoComplete="email"
                />
                <TruongMatKhau
                    id="matKhau"
                    nhan="Mật khẩu *"
                    value={matKhau}
                    onChange={(e) => {
                        setMatKhau(e.target.value);
                        setLoi({ ...loi, matKhau: '' });
                    }}
                    loi={loi.matKhau}
                    placeholder="••••••••"
                    autoComplete="current-password"
                />

                <TruongCaptcha
                    ma={maCaptcha}
                    value={nhapCaptcha}
                    onChange={(e) => {
                        setNhapCaptcha(e.target.value);
                        setLoi({ ...loi, captcha: '' });
                    }}
                    loi={loi.captcha}
                    onDoiMa={doiCaptcha}
                />

                {/* 2.1 Ghi nhớ + quên mật khẩu (chưa có trang Quên mật khẩu) */}
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
                    <label className="flex cursor-pointer items-center gap-2 text-slate-600">
                        <input
                            type="checkbox"
                            checked={ghiNho}
                            onChange={(e) => setGhiNho(e.target.checked)}
                            className="h-4 w-4 accent-blue-600"
                        />
                        Ghi nhớ đăng nhập
                    </label>
                    <button type="button" onClick={() => setBaoQuenMatKhau(true)} className="font-semibold text-blue-600 hover:underline">
                        Quên mật khẩu?
                    </button>
                </div>
                {baoQuenMatKhau && (
                    <p className="text-xs text-slate-500">Tính năng lấy lại mật khẩu đang được phát triển.</p>
                )}

                <button
                    type="submit"
                    className="w-full rounded-xl bg-blue-600 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-md shadow-blue-600/30 transition hover:bg-blue-700 active:scale-[0.98]"
                >
                    Đăng nhập
                </button>
            </form>

            {/* 3. ĐĂNG NHẬP BẰNG GOOGLE */}
            <NutGoogle />

            {/* 4. CHUYỂN SANG ĐĂNG KÝ */}
            <p className="mt-6 text-center text-sm text-slate-500">
                Chưa có tài khoản?{' '}
                {/* Truyền tiếp from để đăng ký → đăng nhập xong vẫn quay về đúng trang ban đầu */}
                <Link to="/dang-ky" state={{ from: state?.from }} className="font-semibold text-blue-600 hover:underline">
                    Đăng ký ngay
                </Link>
            </p>

            {/* 5. LỐI VÀO QUẢN TRỊ: sang trang đăng nhập quản trị riêng */}
            <Link
                to="/admin/dang-nhap"
                className="mx-auto mt-4 flex w-fit items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3Z" />
                    <path d="M9.5 12l1.8 1.8L15 10" />
                </svg>
                Đăng nhập quản trị
            </Link>
        </KhungXacThuc>
    );
}

export default DangNhap;
