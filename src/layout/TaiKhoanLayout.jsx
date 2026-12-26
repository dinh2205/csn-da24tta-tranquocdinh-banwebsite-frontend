import { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../components/chung/Icon';
import { useTaiKhoan } from '../context/TaiKhoanContext';
import { useSoMoi } from '../utils/hotro/yeuCauDichVu';
import { doc, ghi } from '../utils/luuTru';

const MENU = [
    { to: '/tai-khoan', ten: 'Tổng quan', end: true, icon: 'M3.5 10.5 12 4l8.5 6.5M5.5 9v10a1 1 0 0 0 1 1H10v-5.5h4V20h3.5a1 1 0 0 0 1-1V9' },
    { to: '/tai-khoan/thong-tin', ten: 'Thông tin cá nhân', icon: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4.5 20a7.5 7.5 0 0 1 15 0' },
    { to: '/tai-khoan/don-hang', ten: 'Lịch sử mua hàng', icon: 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z' },
    {
        to: '/tai-khoan/yeu-thich',
        ten: 'Mẫu yêu thích',
        icon: 'M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2Z',
    },
    { to: '/tai-khoan/yeu-cau-dich-vu', ten: 'Yêu cầu dịch vụ', chamDo: 'yeuCau', icon: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 13l2 2 4-4' },
];

const ICON_DANG_XUAT = 'M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l4-4-4-4M14 12H4';

const KHOA_THU_GON = 'wd_tai_khoan_thu_gon';

const kieuMuc = ({ isActive }) =>
    `relative flex flex-none items-center gap-3 whitespace-nowrap rounded-xl px-4 py-3 text-[15px] font-semibold transition ${isActive
        ? 'bg-white/10 text-cyan-300 before:absolute before:inset-y-2 before:left-0 before:w-1 before:rounded-full before:bg-cyan-400'
        : 'text-blue-100/75 hover:bg-white/5 hover:text-white'
    }`;

function TaiKhoanLayout() {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const { user } = useTaiKhoan();
    const soMoi = { yeuCau: useSoMoi('khach', user?.email) };
    const tongMoi = soMoi.yeuCau;
    const [hoiDangXuat, setHoiDangXuat] = useState(false);
    const [khuRong, setKhuRong] = useState(null);
    const [moMenu, setMoMenu] = useState(false);
    const [thuGon, setThuGon] = useState(() => doc(KHOA_THU_GON, false));
    const doiThuGon = () => {
        ghi(KHOA_THU_GON, !thuGon);
        setThuGon(!thuGon);
    };
    const anChu = `transition-opacity duration-200 ${thuGon ? 'lg:pointer-events-none lg:opacity-0' : 'opacity-100 delay-100'}`;
    const [trangCu, setTrangCu] = useState(pathname);
    if (pathname !== trangCu) {
        setTrangCu(pathname);
        setMoMenu(false);
    }
    const mucDangMo = MENU.find((m) => (m.end ? pathname === m.to : pathname.startsWith(m.to))) ?? MENU[0];

    const thoat = () => navigate('/dang-xuat', { replace: true });

    return (
        <div className="bg-[#0f1b45] lg:flex">
            <aside className={`border-b border-white/10 bg-[#0b163a] transition-[width] duration-300 lg:flex-none lg:overflow-x-clip lg:border-b-0 lg:border-r ${thuGon ? 'lg:w-[5.3125rem]' : 'lg:w-64'}`}>
                <nav className="flex flex-col p-3 lg:h-full lg:p-4">
                    <button
                        type="button"
                        onClick={() => setMoMenu(!moMenu)}
                        aria-expanded={moMenu}
                        aria-controls="menu-tai-khoan"
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-semibold text-white transition hover:bg-white/5 lg:hidden"
                    >
                        <span className="relative flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-white/10 text-cyan-300">
                            <Icon d={moMenu ? 'M6 6l12 12M18 6 6 18' : 'M4 6h16M4 12h16M4 18h16'} className="h-5 w-5" strokeWidth={2} />
                            {tongMoi > 0 && !moMenu && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-[#0b163a]" aria-label="Có cập nhật mới" />}
                        </span>
                        <span className="min-w-0 flex-1">
                            <span className="block text-xs font-medium text-blue-200/60">Tài khoản</span>
                            <span className="block truncate">{mucDangMo.ten}</span>
                        </span>
                        <Icon d="m6 9 6 6 6-6" className={`h-5 w-5 flex-none text-blue-200/60 transition ${moMenu ? 'rotate-180' : ''}`} />
                    </button>
                    <div id="menu-tai-khoan" className={`${moMenu ? 'mt-2 flex border-t border-white/10 pt-2' : 'hidden'} flex-col gap-1 lg:mt-0 lg:flex lg:flex-1 lg:border-0 lg:pt-0`}>
                        {MENU.map((m) => (
                            <NavLink key={m.to} to={m.to} end={m.end} title={thuGon ? m.ten : undefined} aria-label={m.ten} className={kieuMuc}>
                                <Icon d={m.icon} className="h-5 w-5 flex-none" strokeWidth={1.8} />
                                <span className={anChu}>{m.ten}</span>
                                {m.chamDo && soMoi[m.chamDo] > 0 && (
                                    <span className={`ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-xs font-bold text-white ${thuGon ? 'lg:absolute lg:left-7 lg:top-1 lg:h-4 lg:min-w-4 lg:px-1 lg:text-[10px]' : ''}`} title={`${soMoi[m.chamDo]} mục có cập nhật mới`}>
                                        {soMoi[m.chamDo]}
                                    </span>
                                )}
                            </NavLink>
                        ))}
                        <button
                            type="button"
                            onClick={doiThuGon}
                            title={thuGon ? 'Mở rộng menu' : undefined}
                            aria-label={thuGon ? 'Mở rộng menu' : 'Thu gọn menu'}
                            aria-expanded={!thuGon}
                            className="relative mt-3 hidden flex-none items-center gap-3 whitespace-nowrap rounded-xl px-4 py-3 text-left text-[15px] font-semibold text-blue-100/75 transition before:absolute before:inset-x-0 before:-top-2 before:border-t before:border-white/10 hover:bg-white/5 hover:text-white lg:flex"
                        >
                            <Icon d={thuGon ? 'M13 6l6 6-6 6M5 6l6 6-6 6' : 'M11 18l-6-6 6-6M19 18l-6-6 6-6'} className="h-5 w-5 flex-none" strokeWidth={1.8} />
                            <span className={anChu}>Thu gọn menu</span>
                        </button>
                        <div className="mt-1 border-t border-white/10 pt-1 lg:mt-auto lg:pt-3" />
                        <button
                            type="button"
                            onClick={() => setHoiDangXuat(true)}
                            title={thuGon ? 'Đăng xuất' : undefined}
                            aria-label="Đăng xuất"
                            className="flex flex-none items-center gap-3 whitespace-nowrap rounded-xl px-4 py-3 text-left text-[15px] font-semibold text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
                        >
                            <Icon d={ICON_DANG_XUAT} className="h-5 w-5 flex-none" strokeWidth={1.8} />
                            <span className={anChu}>Đăng xuất</span>
                        </button>
                    </div>
                </nav>
            </aside>

            <div className={`khu-tai-khoan min-w-0 flex-1 ${pathname.replace(/\/+$/, '') === '/tai-khoan' ? 'bg-[#0f1b45]' : 'bg-[#eef1f5]'}`}>
                <div className="mx-auto grid max-w-trang grid-cols-1 gap-6 px-4 py-8 sm:px-6 lg:px-8">
                    <div className="min-w-0">
                        <Outlet context={{ khuRong }} />
                    </div>
                    <div ref={setKhuRong} className="min-w-0 empty:hidden" />
                </div>
            </div>

            {hoiDangXuat && (
                <div
                    className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/50 p-4"
                    onMouseDown={(e) => e.target === e.currentTarget && setHoiDangXuat(false)}
                >
                    <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl">
                        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
                            <Icon d={ICON_DANG_XUAT} className="h-7 w-7" strokeWidth={1.8} />
                        </span>
                        <h2 className="mt-4 text-lg font-bold text-slate-900">Đăng xuất?</h2>
                        <p className="mt-2 text-sm text-slate-500">Bạn sẽ cần đăng nhập lại để xem đơn hàng và mẫu đã mua.</p>
                        <div className="mt-6 grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => setHoiDangXuat(false)}
                                className="rounded-xl border border-slate-300 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                                Hủy
                            </button>
                            <button
                                type="button"
                                onClick={thoat}
                                className="rounded-xl bg-red-600 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                            >
                                Đăng xuất
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TaiKhoanLayout;
