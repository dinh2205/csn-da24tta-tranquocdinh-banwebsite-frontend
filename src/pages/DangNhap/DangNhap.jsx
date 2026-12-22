import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import KhungXacThuc from '../../components/bieumau/KhungXacThuc';
import TruongNhap from '../../components/bieumau/TruongNhap';
import TruongMatKhau from '../../components/bieumau/TruongMatKhau';
import TruongCaptcha from '../../components/bieumau/TruongCaptcha';
import NutGoogle from '../../components/bieumau/NutGoogle';

const KY_TU_CAPTCHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const taoMaCaptcha = () => Array.from({ length: 5 }, () => KY_TU_CAPTCHA[Math.floor(Math.random() * KY_TU_CAPTCHA.length)]).join('');

function DangNhap() {
    const navigate = useNavigate();
    const { user, laAdmin, dangNhap } = useTaiKhoan();
    const { state } = useLocation();
    const veTrang = state?.from ?? (laAdmin ? '/admin' : '/tai-khoan');

    const [email, setEmail] = useState(state?.email ?? '');
    const [matKhau, setMatKhau] = useState('');
    const [ghiNho, setGhiNho] = useState(false);
    const [loi, setLoi] = useState({});
    const [baoQuenMatKhau, setBaoQuenMatKhau] = useState(false);
    const [maCaptcha, setMaCaptcha] = useState(taoMaCaptcha);
    const [nhapCaptcha, setNhapCaptcha] = useState('');
    const doiCaptcha = () => {
        setMaCaptcha(taoMaCaptcha());
        setNhapCaptcha('');
    };

    const gui = (e) => {
        e.preventDefault();

        const l = {};
        if (!/^\S+@\S+\.\S+$/.test(email)) l.email = 'Email không hợp lệ';
        if (!matKhau) l.matKhau = 'Vui lòng nhập mật khẩu';
        if (!nhapCaptcha.trim()) l.captcha = 'Vui lòng nhập mã xác thực';
        else if (nhapCaptcha.trim().toUpperCase() !== maCaptcha) {
            l.captcha = 'Mã xác thực không đúng, vui lòng nhập mã mới';
            doiCaptcha();
        }
        setLoi(l);
        if (Object.keys(l).length > 0) return;

        const kq = dangNhap(email, matKhau, ghiNho);
        if (!kq.ok) {
            setLoi(kq.loi.startsWith('Email') ? { email: kq.loi } : { matKhau: kq.loi });
            doiCaptcha();
            return;
        }
        navigate(state?.from ?? (kq.laAdmin ? '/admin' : '/tai-khoan'), { replace: true });
    };

    if (user) return <Navigate to={veTrang} replace />;

    return (
        <KhungXacThuc>
            <h1 className="text-2xl font-extrabold leading-tight text-slate-900">Chào mừng bạn quay lại</h1>

            <form onSubmit={gui} className="mt-5 space-y-3.5" noValidate>
                {state?.thongBao && (
                    <p className="rounded-lg bg-emerald-500 px-3.5 py-2.5 text-sm font-medium text-white shadow-md shadow-emerald-900/20">{state.thongBao}</p>
                )}

                <TruongNhap
                    id="email"
                    nhan="Email *"
                    anNhan
                    type="email"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        setLoi({ ...loi, email: '' });
                    }}
                    loi={loi.email}
                    placeholder="Email"
                    autoComplete="email"
                />
                <TruongMatKhau
                    id="matKhau"
                    nhan="Mật khẩu *"
                    anNhan
                    value={matKhau}
                    onChange={(e) => {
                        setMatKhau(e.target.value);
                        setLoi({ ...loi, matKhau: '' });
                    }}
                    loi={loi.matKhau}
                    placeholder="Mật khẩu"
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
                    anNhan
                />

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

            <NutGoogle />

            <p className="mt-5 text-center text-xs text-slate-500">
                Bạn là quản trị viên?{' '}
                <Link to="/admin/dang-nhap" className="font-semibold text-blue-600 hover:underline">
                    Đăng nhập quản trị
                </Link>
            </p>
        </KhungXacThuc>
    );
}

export default DangNhap;
