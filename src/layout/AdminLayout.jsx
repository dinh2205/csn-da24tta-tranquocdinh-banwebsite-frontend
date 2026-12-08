import { useEffect, useState } from 'react';
import { Link, Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import logo from '../assets/logo-website-design.webp';
import HopXacNhan from '../components/chung/HopXacNhan';
import ManHinhKhoiDong from '../components/quantri/ManHinhKhoiDong';
import ThanhTrenAdmin from '../components/quantri/ThanhTrenAdmin';
import { useTaiKhoan } from '../context/TaiKhoanContext';
import { useSoPhieuMoi } from '../utils/phieuHoTro';
import { useSoMoi } from '../utils/yeuCauDichVu';
import { doc, ghi } from '../utils/luuTru';
import { themYeuCauMauMotLan } from '../data/khachMau';

// Khung trang quản trị (/admin): thanh bên trái (menu) + thanh trên (về trang bán hàng, tài khoản).
// Tông sáng: nền xám rất nhạt, thanh bên trắng, điểm nhấn xanh dương (mục đang chọn là viên xanh chuyển màu).
// Chỉ tài khoản quản trị (vaiTro = 'admin') mới vào được: chưa đăng nhập thì sang Đăng nhập, người thường thì về Trang chủ.

function Icon({ d, className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`flex-none ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const menu = [
  { ten: 'Tổng quan', to: '/admin', icon: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10' },
  { ten: 'Mẫu website', to: '/admin/mau-website', icon: 'M4 4h16v16H4zM4 9h16M9 9v11' },
  { ten: 'Đơn hàng', to: '/admin/don-hang', icon: 'M6 3h12v18l-3-2-3 2-3-2-3 2V3ZM9 8h6M9 12h6' },
  { ten: 'Khách hàng', to: '/admin/khach-hang', icon: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4.5 20a7.5 7.5 0 0 1 15 0' },
  { ten: 'Khuyến mãi', to: '/admin/khuyen-mai', icon: 'M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8ZM7.5 7.5h.01' },
  { ten: 'Yêu cầu dịch vụ', to: '/admin/yeu-cau-dich-vu', icon: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 13l2 2 4-4', demMoi: 'yeuCau' },
  { ten: 'Tin nhắn hỗ trợ', to: '/admin/phieu-ho-tro', icon: 'M8 10h8M8 14h5M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12Z', demMoi: 'phieu' },
];


function AdminLayout() {
  const { user, laAdmin } = useTaiKhoan();
  const location = useLocation();
  const navigate = useNavigate();
  const [moMenu, setMoMenu] = useState(false);
  const [hoiDangXuat, setHoiDangXuat] = useState(false);
  // Máy tính: thu gọn thanh menu chỉ còn icon (nội dung giãn ra), nhớ lựa chọn ở máy
  const [thuGon, setThuGon] = useState(() => doc('wd_admin_thu_gon', false));
  const doiThuGon = () => {
    ghi('wd_admin_thu_gon', !thuGon);
    setThuGon(!thuGon);
  };
  // Giao diện tối / sáng: công tắc ở thanh trên. Mỗi lần vào trang quản trị luôn bắt đầu bằng giao diện TỐI;
  // bấm công tắc để chuyển sáng (chỉ trong lần mở đó, không ghi nhớ)
  const [toi, setToi] = useState(true);
  const doiGiaoDien = () => setToi(!toi);
  // Chữ trong thanh menu ẩn khi thu gọn (chỉ máy tính; điện thoại menu trượt ra luôn đầy đủ)
  // Thu gọn: chữ mờ dần (không ẩn hẳn) để khi mở rộng chữ hiện lại mượt theo bề rộng thanh, icon đứng yên một chỗ
  const anChu = `transition-opacity duration-200 ${thuGon ? 'lg:pointer-events-none lg:opacity-0' : 'opacity-100 delay-100'}`;
  // Số yêu cầu dịch vụ khách vừa gửi / vừa phản hồi mà admin chưa mở xem (số đỏ trên menu)
  const soMoi = { yeuCau: useSoMoi('admin'), phieu: useSoPhieuMoi('admin') };
  // Lần đầu admin vào trên trình duyệt này: thêm vài yêu cầu dịch vụ mẫu
  useEffect(() => {
    if (laAdmin) themYeuCauMauMotLan();
  }, [laAdmin]);

  if (!user) return <Navigate to="/admin/dang-nhap" replace state={{ from: location.pathname, thongBao: 'Vui lòng đăng nhập tài khoản quản trị' }} />;
  if (!laAdmin) return <Navigate to="/admin/dang-nhap" replace state={{ from: location.pathname, thongBao: 'Tài khoản đang đăng nhập không có quyền quản trị' }} />;

  return (
    // Bố cục kiểu SkillSet: nền tím xám rất nhạt, thanh menu là khung trắng nổi bo góc, thanh trên trong suốt, điểm nhấn tím #2563eb
    <div className={`khu-admin ${toi ? 'admin-toi' : ''} flex min-h-screen bg-[#16181d] text-slate-800`}>
      {/* Logo khởi động mỗi lần vừa vào khu quản trị (chuyển giữa các mục bên trong không chạy lại) */}
      <ManHinhKhoiDong />
      {/* 1. THANH BÊN: cố định trên máy tính, trượt ra khi bấm nút ☰ trên màn hẹp.
          Nền navy đậm, mục đang chọn: nền sáng mờ + chữ và vạch xanh ngọc bên trái */}
      <aside
        className={`thanh-ben fixed inset-y-0 left-0 z-40 flex w-64 flex-none flex-col overflow-x-hidden bg-[#1c1e24] transition-[transform,width] duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${thuGon ? 'lg:w-[4.75rem]' : ''} ${moMenu ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
          }`}
      >
        {/* Vùng logo */}
        <Link
          to="/"
          className={`vung-logo relative flex h-24 items-center justify-center overflow-hidden px-5 ${thuGon ? 'lg:px-2' : ''}`}
        >
          <img src={logo} alt="Website Design – về trang bán hàng" className={`relative h-10 w-auto ${thuGon ? 'lg:h-6' : ''}`} />
        </Link>
        {/* Chỉ cuộn dọc; chữ đang mờ khi thu gọn vẫn chiếm chỗ nên phải cắt ngang, không thì hiện thanh cuộn ngang */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden pt-4 [scrollbar-width:thin]">
          {menu.map((m) => (
            <NavLink
              key={m.ten}
              to={m.to}
              end
              onClick={() => setMoMenu(false)}
              title={m.ten}
              aria-label={m.ten}
              className={({ isActive }) =>
                `relative flex h-[4.25rem] items-center gap-4 px-7 text-base font-semibold transition ${isActive
                  ? 'muc-dang-chon bg-[#2e3038] text-white'
                  : 'muc-menu text-[#c9ccd3] hover:bg-[#25272e] hover:text-white'
                }`
              }
            >
              <Icon d={m.icon} />
              <span className={`whitespace-nowrap ${anChu}`}>{m.ten}</span>
              {m.demMoi && soMoi[m.demMoi] > 0 && (
                <span className={`ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-xs font-bold text-white ${thuGon ? 'lg:absolute lg:right-1.5 lg:top-1 lg:h-4 lg:min-w-4 lg:px-1 lg:text-[10px]' : ''}`} title={`${soMoi[m.demMoi]} mục có phản hồi mới`}>
                  {soMoi[m.demMoi]}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
        {/* Đáy menu: nền xanh dương #1d6fd8 (chứa Thu gọn / Đăng xuất), mép trên cắt chéo nhẹ */}
        <svg viewBox="0 0 256 200" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-48 w-full" aria-hidden="true">
          <polygon points="0,90 256,36 256,200 0,200" fill="#1d6fd8" />
        </svg>
        <div className="day-menu relative z-10 space-y-1 overflow-hidden p-4">
          {/* Thu gọn / mở rộng thanh menu (chỉ máy tính) */}
          <button
            type="button"
            onClick={doiThuGon}
            title={thuGon ? 'Mở rộng menu' : 'Thu gọn menu'}
            aria-label={thuGon ? 'Mở rộng menu' : 'Thu gọn menu'}
            className="hidden w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#9ca0aa] transition hover:bg-[#25272e] hover:text-white lg:flex"
          >
            <Icon d={thuGon ? 'M13 6l6 6-6 6M5 6l6 6-6 6' : 'M11 18l-6-6 6-6M19 18l-6-6 6-6'} />
            <span className={`whitespace-nowrap ${anChu}`}>Thu gọn menu</span>
          </button>
          <button
            type="button"
            onClick={() => setHoiDangXuat(true)}
            title="Đăng xuất"
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#9ca0aa] transition hover:bg-red-500/10 hover:text-red-400"
          >
            <Icon d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l4-4-4-4M14 12H4" />
            <span className={`whitespace-nowrap ${anChu}`}>Đăng xuất</span>
          </button>
        </div>
      </aside>
      {moMenu && <div className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden" onClick={() => setMoMenu(false)} aria-hidden="true" />}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* 2. THANH TRÊN */}
        {/* Trang Tin nhắn hỗ trợ: ẩn thanh trên trên máy tính để khung chat chiếm trọn màn hình (điện thoại vẫn giữ nút ☰ mở menu) */}
        <header className={`thanh-tren relative z-20 flex h-20 items-center gap-3 bg-[#16181d] px-4 sm:px-6 ${location.pathname.startsWith('/admin/phieu-ho-tro') ? 'lg:hidden' : ''}`}>
          <button type="button" onClick={() => setMoMenu(true)} aria-label="Mở menu" className="relative rounded-lg p-2 text-[#c9ccd3] hover:bg-white/10 lg:hidden">
            <Icon d="M4 6h16M4 12h16M4 18h16" />
          </button>
          <ThanhTrenAdmin user={user} onDangXuat={() => setHoiDangXuat(true)} toi={toi} onDoiGiaoDien={doiGiaoDien} />
        </header>

        {/* 3. NỘI DUNG TRANG CON */}
        {/* Vùng nội dung: nền trắng xám, bo góc trái trên (nền navy của menu + thanh trên lộ ra ở góc), overflow-clip để khung trắng bên trong cũng bo theo */}
        <main className={`vung-noi-dung min-w-0 flex-1 overflow-clip p-4 sm:p-6 ${location.pathname === '/admin' || location.pathname === '/admin/' ? '' : 'trang-con'}`}>
          <Outlet />
        </main>
      </div>

      {/* Hỏi lại trước khi đăng xuất; /dang-xuat: đăng xuất rồi về Trang chủ */}
      {hoiDangXuat && (
        <HopXacNhan
          tieuDe="Đăng xuất khỏi trang quản trị?"
          noiDung="Bạn sẽ cần đăng nhập lại tài khoản quản trị để quay lại trang này."
          nutXacNhan="Đăng xuất"
          nguyHiem
          onHuy={() => setHoiDangXuat(false)}
          onXacNhan={() => navigate('/dang-xuat')}
        />
      )}
    </div>
  );
}

export default AdminLayout;
