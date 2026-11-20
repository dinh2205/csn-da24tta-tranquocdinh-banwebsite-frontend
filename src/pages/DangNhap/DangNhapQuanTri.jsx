import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import logo from '../../assets/logo-website-design.webp';

// Ký tự mã xác thực: bỏ ký tự dễ nhầm (0/O, 1/I/L)
const KY_TU = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const taoMa = () => Array.from({ length: 5 }, () => KY_TU[Math.floor(Math.random() * KY_TU.length)]).join('');
const NGHIENG = [-12, 8, -6, 12, -9];

// Ô nhập tông tối
const O = 'w-full rounded-xl border bg-white/[0.06] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:bg-white/[0.09] focus:ring-2';
const oLoi = (loi) => (loi ? 'border-red-400/70 focus:ring-red-400/30' : 'border-white/10 focus:border-sky-400/70 focus:ring-sky-400/25');

// ĐĂNG NHẬP QUẢN TRỊ (/admin/dang-nhap): cùng nền với màn hình khởi động khu quản trị (nền tối, lưới chấm, quầng sáng xanh, logo).
// Chỉ nhận tài khoản quản trị: tài khoản khách đăng nhập ở đây thì báo không có quyền (không đăng nhập vào).
// Đăng nhập xong vào thẳng trang quản trị (hoặc trang quản trị vừa bị chặn: state.from), màn hình khởi động chạy như thường
function DangNhapQuanTri() {
    const navigate = useNavigate();
    const { state } = useLocation();
    const { user, laAdmin, dangNhap, dangXuat } = useTaiKhoan();
    const [email, setEmail] = useState('');
    const [matKhau, setMatKhau] = useState('');
    const [hienMK, setHienMK] = useState(false);
    const [ghiNho, setGhiNho] = useState(false);
    const [ma, setMa] = useState(taoMa);
    const [nhapMa, setNhapMa] = useState('');
    const [loi, setLoi] = useState({});
    const doiMa = () => {
        setMa(taoMa());
        setNhapMa('');
    };

    // Đang là admin rồi thì vào luôn
    if (user && laAdmin) return <Navigate to={state?.from ?? '/admin'} replace />;

    const gui = (e) => {
        e.preventDefault();
        const l = {};
        // Nhập tên đăng nhập (vd adminws) hoặc email quản trị
        if (!email.trim()) l.email = 'Vui lòng nhập tài khoản quản trị';
        if (!matKhau) l.matKhau = 'Vui lòng nhập mật khẩu';
        if (!nhapMa.trim()) l.ma = 'Vui lòng nhập mã xác thực';
        else if (nhapMa.trim().toUpperCase() !== ma) {
            l.ma = 'Mã xác thực không đúng, vui lòng nhập mã mới';
            doiMa();
        }
        setLoi(l);
        if (Object.keys(l).length) return;

        const kq = dangNhap(email, matKhau, ghiNho);
        if (!kq.ok) {
            setLoi(kq.loi.startsWith('Email') ? { email: kq.loi } : { matKhau: kq.loi });
            doiMa();
            return;
        }
        if (!kq.laAdmin) {
            // Tài khoản khách: không cho vào khu quản trị
            dangXuat();
            setLoi({ chung: 'Tài khoản này không có quyền quản trị. Khách hàng vui lòng đăng nhập ở trang Đăng nhập thường.' });
            doiMa();
            return;
        }
        navigate(state?.from ?? '/admin', { replace: true });
    };

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0b0e14] px-4 py-10 text-white">
            {/* Nền giống màn hình khởi động: lưới chấm mờ + quầng sáng xanh */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(96_165_250/0.18)_1px,transparent_1px)] bg-size-[24px_24px] [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]" aria-hidden="true" />
            <span className="kd-quang pointer-events-none absolute left-1/2 top-[18%] h-80 w-80 -translate-x-1/2 rounded-full bg-blue-500/25 blur-3xl" aria-hidden="true" />
            <span className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" aria-hidden="true" />

            <div className="relative w-full max-w-md">
                <div className="text-center">
                    <Link to="/" aria-label="Về trang chủ Website Design" className="inline-block">
                        <img src={logo} alt="Website Design" className="kd-logo mx-auto h-20 w-auto drop-shadow-[0_0_24px_rgb(59_130_246/0.55)]" />
                    </Link>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.35em] text-sky-300/80">Trang quản trị</p>
                </div>

                <form onSubmit={gui} noValidate className="mt-7 rounded-3xl border border-white/10 bg-white/[0.04] p-7 shadow-[0_30px_80px_-30px_rgb(37_99_235/0.55)] backdrop-blur-md sm:p-8">
                    <h1 className="text-center text-2xl font-extrabold tracking-tight">Đăng nhập quản trị</h1>
                    <p className="mt-1.5 text-center text-sm text-slate-400">Dành cho tài khoản quản trị viên</p>

                    {(state?.thongBao || loi.chung) && (
                        <p className={`mt-5 rounded-xl px-4 py-3 text-sm ${loi.chung ? 'bg-red-500/15 text-red-200 ring-1 ring-red-400/30' : 'bg-sky-500/15 text-sky-100 ring-1 ring-sky-400/30'}`}>
                            {loi.chung ?? state.thongBao}
                        </p>
                    )}

                    <div className="mt-6 space-y-4">
                        <div>
                            <label htmlFor="qt-email" className="mb-1.5 block text-sm font-medium text-slate-300">Tài khoản quản trị</label>
                            <input id="qt-email" type="text" value={email} autoComplete="username" autoCapitalize="none" spellCheck={false} placeholder="Tên đăng nhập hoặc email" onChange={(e) => { setEmail(e.target.value); setLoi({ ...loi, email: '', chung: '' }); }} className={`${O} ${oLoi(loi.email)}`} />
                            {loi.email && <p className="mt-1 text-xs text-red-300">{loi.email}</p>}
                        </div>
                        <div>
                            <label htmlFor="qt-mk" className="mb-1.5 block text-sm font-medium text-slate-300">Mật khẩu</label>
                            <div className="relative">
                                <input id="qt-mk" type={hienMK ? 'text' : 'password'} value={matKhau} autoComplete="current-password" placeholder="••••••••" onChange={(e) => { setMatKhau(e.target.value); setLoi({ ...loi, matKhau: '', chung: '' }); }} className={`${O} pr-16 ${oLoi(loi.matKhau)}`} />
                                <button type="button" onClick={() => setHienMK(!hienMK)} className="absolute inset-y-0 right-4 text-xs font-semibold text-slate-400 hover:text-sky-300">
                                    {hienMK ? 'Ẩn' : 'Hiện'}
                                </button>
                            </div>
                            {loi.matKhau && <p className="mt-1 text-xs text-red-300">{loi.matKhau}</p>}
                        </div>
                        <div>
                            <label htmlFor="qt-ma" className="mb-1.5 block text-sm font-medium text-slate-300">Mã xác thực</label>
                            <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-2">
                                <input id="qt-ma" value={nhapMa} maxLength={5} autoComplete="off" placeholder="Nhập mã" onChange={(e) => { setNhapMa(e.target.value); setLoi({ ...loi, ma: '' }); }} className={`${O} ${oLoi(loi.ma)}`} />
                                <div role="img" aria-label={`Mã xác thực: ${ma.split('').join(' ')}`} className="flex select-none items-center gap-1 rounded-xl bg-[repeating-linear-gradient(135deg,rgb(59_130_246/0.22)_0_6px,rgb(59_130_246/0.1)_6px_12px)] px-3 text-lg font-black italic text-sky-200 ring-1 ring-sky-400/30">
                                    {ma.split('').map((k, i) => (
                                        <span key={i} style={{ transform: `rotate(${NGHIENG[i]}deg)` }}>{k}</span>
                                    ))}
                                </div>
                                <button type="button" onClick={doiMa} aria-label="Đổi mã khác" title="Đổi mã khác" className="flex w-12 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition hover:border-sky-400/60 hover:text-sky-300">
                                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" />
                                    </svg>
                                </button>
                            </div>
                            {loi.ma && <p className="mt-1 text-xs text-red-300">{loi.ma}</p>}
                        </div>
                        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-300">
                            <input type="checkbox" checked={ghiNho} onChange={(e) => setGhiNho(e.target.checked)} className="h-4 w-4 accent-sky-500" />
                            Ghi nhớ đăng nhập trên máy này
                        </label>
                    </div>

                    <button type="submit" className="mt-6 w-full rounded-xl bg-linear-to-r from-blue-600 to-sky-500 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-[0_12px_30px_-10px_rgb(56_189_248/0.7)] transition hover:brightness-110 active:scale-[0.98]">
                        Vào trang quản trị
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-slate-400">
                    Bạn là khách hàng?{' '}
                    <Link to="/dang-nhap" className="font-semibold text-sky-300 hover:underline">
                        Đăng nhập tài khoản thường
                    </Link>
                </p>
            </div>
        </main>
    );
}

export default DangNhapQuanTri;
