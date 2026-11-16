import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import logo from '../../assets/logo-website-design.webp';
import Icon from '../../components/chung/Icon';
import NutThemGio from '../../components/sanpham/NutThemGio';
import ThongBaoGioHang from '../../components/chung/ThongBaoGioHang';
import { useGioHang } from '../../context/GioHangContext';
import { timMau } from '../../data/mauWeb';
import { useDonHang } from '../../context/DonHangContext';
import { thietBiList } from '../../data/xemDemo';
import { dinhDangGia } from '../../utils/chuyenDoi';
import { ghiLuotXem } from '../../utils/flashSale';
import ManHinhDemo from './ManHinhDemo';

// Trang Xem demo: toàn màn hình, không header / footer
function XemDemo() {
    const { id } = useParams();
    const { state } = useLocation();
    const { soLuong: soLuongGio } = useGioHang();
    const { daMua } = useDonHang();
    const timThay = timMau(id);
    const mau = timThay && (!timThay.daAn || daMua(id)) ? timThay : null;
    const [thietBiId, setThietBiId] = useState('may-tinh');
    // Mở demo cũng tính 1 lượt xem (đã xem trang chi tiết mẫu này trong phiên thì không cộng nữa, xem utils/flashSale.js)
    useEffect(() => {
        ghiLuotXem(id);
    }, [id]);

    if (!mau || !mau.demo || mau.demo === '#') {
        return (
            <div className="flex h-dvh flex-col items-center justify-center gap-4 bg-slate-50 px-4 text-center">
                <h1 className="text-2xl font-bold text-slate-900">{mau ? 'Mẫu này chưa có bản demo' : 'Không tìm thấy mẫu website'}</h1>
                <Link
                    to={mau ? `/mau-website/${mau.id}` : '/mau-website'}
                    className="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-bold text-blue-950 transition hover:bg-cyan-300"
                >
                    {mau ? 'Quay lại trang mẫu' : 'Quay lại danh sách'}
                </Link>
            </div>
        );
    }

    return (
        // h-dvh: cao bằng màn hình, chỉ trang demo được cuộn
        <div className="flex h-dvh flex-col overflow-hidden bg-slate-100">
            {/* 1. THANH CÔNG CỤ */}
            <header className="z-20 flex flex-none flex-wrap items-center gap-x-3 gap-y-2 bg-[#0b1f4d] px-3 py-2 shadow-md sm:px-5">
                {/* 1.1 Quay lại + logo */}
                <Link
                    to={`/mau-website/${mau.id}`}
                    state={state} // trả lại state.quayVe cho trang chi tiết
                    aria-label="Quay lại trang chi tiết mẫu"
                    className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-semibold text-blue-100 transition hover:bg-white/10 hover:text-cyan-300"
                >
                    <Icon d="M19 12H5M12 19l-7-7 7-7" strokeWidth={2.2} />
                    <span className="hidden sm:inline">Quay lại</span>
                </Link>
                <Link to="/" className="flex-none">
                    <img src={logo} alt="Website Design" width="480" height="199" className="h-9 w-auto" />
                </Link>

                {/* Menu ngắn (chỉ máy tính) */}
                {/* Cùng hiệu ứng menu chính (Header.jsx): rê chuột chữ xanh ngọc + gạch chân xanh ngọc hiện ra */}
                <nav className="ml-2 hidden items-center gap-6 lg:flex">
                    {[
                        ['/mau-website', 'Mẫu website'],
                        ['/tai-khoan/don-hang', 'Đơn hàng'],
                    ].map(([to, ten]) => (
                        <Link
                            key={to}
                            to={to}
                            className="border-b-2 border-transparent pb-1 pt-1.5 text-base font-medium text-white/85 transition-colors hover:border-cyan-300 hover:text-cyan-300"
                        >
                            {ten}
                        </Link>
                    ))}
                </nav>

                {/* 1.2 Chọn thiết bị */}
                <div className="order-last flex w-full justify-center sm:order-none sm:w-auto sm:flex-1">
                    <div className="flex rounded-xl bg-white/10 p-1">
                        {thietBiList.map((t) => (
                            <button
                                key={t.id}
                                type="button"
                                onClick={() => setThietBiId(t.id)}
                                className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition sm:px-4 ${t.id === thietBiId ? 'bg-white text-blue-700 shadow-sm' : 'text-blue-200 hover:text-white'
                                    }`}
                            >
                                {t.ten}
                            </button>
                        ))}
                    </div>
                </div>

                {/* 1.3 Tên mẫu + giỏ hàng + nút mua (chưa làm) */}
                <div className="ml-auto flex items-center gap-2 sm:ml-0 sm:gap-3">
                    <span className="hidden truncate text-sm font-semibold text-white xl:block">{mau.ten}</span>
                    <Link
                        to="/gio-hang"
                        aria-label="Giỏ hàng"
                        className="relative flex h-10 w-10 items-center justify-center rounded-full text-blue-100 transition hover:bg-white/10 hover:text-white"
                    >
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="9" cy="21" r="1" />
                            <circle cx="20" cy="21" r="1" />
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        </svg>
                        <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-cyan-400 px-1 text-[10px] font-semibold text-blue-950">
                            {soLuongGio}
                        </span>
                    </Link>
                    <NutThemGio mau={mau} kieu="rounded-lg px-3 py-2 sm:px-4" chu={`Thêm vào giỏ · ${dinhDangGia(mau.gia)}`} />
                </div>
            </header>

            {/* 2. MÀN HÌNH DEMO */}
            <ManHinhDemo src={mau.demo} ten={mau.ten} thietBiId={thietBiId} />

            {/* Trang này không dùng MainLayout nên tự gắn thông báo giỏ hàng */}
            <ThongBaoGioHang />
        </div>
    );
}

export default XemDemo;
