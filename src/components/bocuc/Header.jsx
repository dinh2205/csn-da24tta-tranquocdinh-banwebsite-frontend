import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../../assets/logo-website-design.avif';
import bongMai from '../../assets/tet/bong-mai.svg';
import { useGioHang } from '../../context/GioHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import OTimKiem from '../sanpham/OTimKiem';
import AnhDaiDien from '../chung/AnhDaiDien';
import { useSoMoi } from '../../utils/hotro/yeuCauDichVu';
import NutDanhMuc from './NutDanhMuc';
import { datCheDoLe, useCheDoLe, useDauLe } from '../../utils/ngayle/cheDoNoel';
import { BAT_NOEL, BAT_TET } from '../../utils/ngayle/batTet';
import { chaoGiangSinh, roiGiangSinh } from '../../utils/amthanh/amThanhGiangSinh';
import NutNhacGiangSinh from '../giangsinh/NutNhacGiangSinh';
import { MAU_NUT } from '../../data/mauNut';

// 2 CÔNG TẮC LỄ cạnh logo (Noel, Tết): bật / tắt ở bất kỳ trang nào (nhớ trên máy), bật cái này thì cái kia tự tắt. Đang bật: đầu trang đổi tông
// ở mọi trang, trang Mẫu website lọc ưu đãi của lễ đó, giỏ hàng / thanh toán đổi tông theo, phát nhạc (nút loa vẫn tắt được)
const CONG_TAC_LE = [
  { le: 'noel', ten: 'Noel', hinh: <span className="text-[11px] leading-none">🎄</span>, nen: '#b91c1c', ranh: '#15803d' },
  { le: 'tet', ten: 'Tết', hinh: <img src={bongMai} alt="" className="h-3.5 w-3.5" />, nen: '#b3121a', ranh: '#ffe766' },
].filter((c) => (BAT_TET || c.le !== 'tet') && (BAT_NOEL || c.le !== 'noel'));
function NutLe() {
  const dangBat = useCheDoLe();
  useDauLe();
  if (CONG_TAC_LE.length === 0) return null; // tắt cả Noel lẫn Tết thì bỏ luôn khung công tắc
  const doi = (le) => {
    datCheDoLe(dangBat === le ? '' : le);
    if (dangBat === le) roiGiangSinh();
    else chaoGiangSinh(le);
  };
  return (
    // Máy tính bảng trở lên: 2 công tắc xếp dọc cho khỏi chạm ô tìm kiếm; điện thoại nằm ngang, bỏ chữ
    <div className="flex items-center gap-1.5 md:flex-col md:items-stretch md:gap-1">
      {CONG_TAC_LE.map(({ le, ten, hinh, nen, ranh }) => {
        const bat = dangBat === le;
        return (
          <button
            key={le}
            type="button"
            role="switch"
            aria-checked={bat}
            aria-label={`Chế độ ${ten}`}
            onClick={() => doi(le)}
            title={`${bat ? 'Tắt' : 'Bật'} chế độ ${ten}`}
            className="flex items-center gap-2 rounded-full p-[3px] text-[13px] font-bold leading-none ring-1 ring-white/10 transition hover:brightness-110 md:pr-3.5"
            style={bat ? { background: nen, color: '#fff' } : { background: 'rgb(255 255 255 / 0.08)', color: '#e2e8f0' }}
          >
            {/* Rãnh công tắc: núm trắng thụt vào 2px đều 4 phía, biểu tượng 2 lễ cùng cỡ */}
            <span className="relative flex h-5 w-9 flex-none items-center rounded-full transition" style={{ background: bat ? ranh : 'rgb(255 255 255 / 0.18)' }} aria-hidden="true">
              <span className="absolute top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-white shadow transition-all" style={{ left: bat ? 18 : 2 }}>{hinh}</span>
            </span>
            <span className="hidden md:inline">{ten}</span>
          </button>
        );
      })}
      {dangBat && <NutNhacGiangSinh chung />}
    </div>
  );
}

// Thứ tự menu: Trang chủ → Giới thiệu → Sản phẩm (Mẫu website) → Đơn hàng của người dùng → Hỗ trợ → Liên hệ (cuối)
const MENU = [
  { to: '/', ten: 'Trang chủ', end: true },
  { to: '/gioi-thieu', ten: 'Giới thiệu' },
  { to: '/mau-website', ten: 'Mẫu website' },
  { to: '/tai-khoan/don-hang', ten: 'Đơn hàng' },
  { to: '/ho-tro', ten: 'Hỗ trợ' },
  { to: '/lien-he', ten: 'Liên hệ' },
];

const IconKinhLup = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

// Menu xổ ra khi bấm vào tên người dùng: [đường dẫn, tên, icon]
const MENU_TAI_KHOAN = [
  ['/tai-khoan', 'Tổng quan', 'M3.5 10.5 12 4l8.5 6.5M5.5 9v10a1 1 0 0 0 1 1H10v-5.5h4V20h3.5a1 1 0 0 0 1-1V9'],
  ['/tai-khoan/thong-tin', 'Thông tin cá nhân', 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4.5 20a7.5 7.5 0 0 1 15 0'],
  ['/tai-khoan/don-hang', 'Lịch sử mua hàng', 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'],
  ['/tai-khoan/yeu-cau-dich-vu', 'Yêu cầu dịch vụ', 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 13l2 2 4-4'],
  ['/tai-khoan/yeu-thich', 'Mẫu yêu thích', 'M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2Z'],
];

function IconNho({ d }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 flex-none" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

// Chỉ mục của trang đang mở mới in đậm. Lớp after: là bản chữ đậm ẩn (lấy từ data-chu) giữ sẵn bề rộng,
// nên đổi trang chữ đậm/thường không làm các mục xô lệch
const kieuMenu = ({ isActive }) =>
  `inline-flex flex-col whitespace-nowrap border-b-2 pb-1 text-base transition-colors hover:text-cyan-300 after:invisible after:h-0 after:overflow-hidden after:font-bold after:content-[attr(data-chu)] ${
    isActive ? 'border-cyan-300 font-bold text-white' : 'border-transparent font-medium text-white/85'
  }`;

function Header() {
  const [moMenu, setMoMenu] = useState(false);

  const { soLuong: soLuongGio } = useGioHang();
  const { user, laAdmin } = useTaiKhoan();
  // Yêu cầu dịch vụ đội ngũ vừa cập nhật mà khách chưa xem: chấm đỏ trên ảnh đại diện + số đỏ trong menu xổ
  const soMoiTheoMuc = { '/tai-khoan/yeu-cau-dich-vu': useSoMoi('khach', user?.email) };
  const soYeuCauMoi = Object.values(soMoiTheoMuc).reduce((a, b) => a + b, 0);

  // Menu tài khoản (bấm vào tên): bấm ra ngoài, bấm Esc hoặc đổi trang thì tự đóng
  const [moTaiKhoan, setMoTaiKhoan] = useState(false);
  const khungTaiKhoan = useRef(null);
  const { pathname } = useLocation();
  const [trangCu, setTrangCu] = useState(pathname);
  // Ô tìm kiếm thu gọn thành nút kính lúp trên màn hình nhỏ (dưới md); bấm thì xổ thanh tìm kiếm bên dưới
  const [moTimKiem, setMoTimKiem] = useState(false);
  if (pathname !== trangCu) {
    setTrangCu(pathname);
    setMoTaiKhoan(false);
    setMoTimKiem(false);
  }
  useEffect(() => {
    if (!moTaiKhoan) return;
    const bamNgoai = (e) => !khungTaiKhoan.current?.contains(e.target) && setMoTaiKhoan(false);
    const bamEsc = (e) => e.key === 'Escape' && setMoTaiKhoan(false);
    document.addEventListener('mousedown', bamNgoai);
    document.addEventListener('keydown', bamEsc);
    return () => {
      document.removeEventListener('mousedown', bamNgoai);
      document.removeEventListener('keydown', bamEsc);
    };
  }, [moTaiKhoan]);

  return (
    <>
      {/* Điện thoại: cả tầng này dính trên cùng. Từ máy tính bảng: đứng yên, chỉ tầng menu bám theo */}
      <header className="sticky top-0 z-50 bg-[#0b1f4d] max-md:shadow-md md:relative">
        {/* Tầng 1: logo | ô tìm kiếm | giỏ hàng + tài khoản (z-10 để menu tài khoản, gợi ý tìm kiếm phủ lên tầng 2) */}
        <div className="relative z-10">
        {/* Máy tính (lg): lưới 3 cột (logo | ô tìm kiếm | giỏ hàng + tài khoản), 2 cột bên rộng bằng nhau nên ô tìm kiếm
            nằm chính giữa trang, thẳng hàng với menu tầng 2. Ô rộng tối đa 48rem, màn hẹp hơn thì thu lại chừa chỗ 2 bên */}
        <div className="mx-auto flex max-w-trang items-center gap-6 px-4 py-3 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
          <div className="flex flex-none items-center gap-3 justify-self-start">
            <Link to="/" className="flex-none">
              <img src={logo} alt="Website Design" width="480" height="199" className="h-10 w-auto sm:h-12 lg:h-14" />
            </Link>
            <NutLe />
          </div>

          {/* Ô tìm kiếm (từ máy tính bảng; máy tính bảng lệch về phía giỏ hàng, máy tính ở giữa).
              Trang nào cũng hiện gợi ý. Ở trang Mẫu website gõ tới đâu lọc danh sách tới đó; trang khác Enter để sang trang Mẫu website */}
          <div className="hidden min-w-0 flex-1 justify-end md:flex lg:block lg:w-[min(48rem,calc(100vw-40rem))]">
            <OTimKiem gon className="max-w-3xl lg:max-w-none" placeholder="Tìm mẫu website: bán hàng, y tế..." />
          </div>

          <div className="ml-auto flex items-center gap-2 justify-self-end sm:gap-3">
            {/* Màn hình nhỏ: nút kính lúp mở thanh tìm kiếm */}
            <button
              type="button"
              onClick={() => setMoTimKiem(!moTimKiem)}
              aria-label={moTimKiem ? 'Đóng tìm kiếm' : 'Mở tìm kiếm'}
              aria-expanded={moTimKiem}
              className="flex h-10 w-10 items-center justify-center rounded-full text-blue-100 transition hover:bg-white/10 hover:text-white md:hidden"
            >
              <IconKinhLup />
            </button>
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
              {/* Số mẫu trong giỏ */}
              <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-cyan-400 px-1 text-[10px] font-semibold text-blue-950">
                {soLuongGio}
              </span>
            </Link>

            {/* Đã đăng nhập: ảnh đại diện + tên, bấm thì xổ menu tài khoản (có Đăng xuất). Chưa: 2 nút Đăng nhập / Đăng ký */}
            {user ? (
              <div ref={khungTaiKhoan}>
                <button
                  type="button"
                  onClick={() => setMoTaiKhoan(!moTaiKhoan)}
                  aria-expanded={moTaiKhoan}
                  aria-haspopup="menu"
                  className="flex items-center gap-2 rounded-full py-1 pl-1 pr-1 text-sm font-semibold text-white transition hover:bg-white/10 sm:pr-3"
                >
                  <span className="relative flex-none">
                    <AnhDaiDien user={user} className="h-9 w-9 text-sm" />
                    {soYeuCauMoi > 0 && (
                      <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3" aria-label={`${soYeuCauMoi} yêu cầu dịch vụ có cập nhật mới`}>
                        <span className="absolute inset-0 animate-ping rounded-full bg-red-500 opacity-75" />
                        <span className="relative h-3 w-3 rounded-full bg-red-500 ring-2 ring-[#0b1f4d]" />
                      </span>
                    )}
                  </span>
                  <span className="hidden max-w-[10rem] truncate sm:inline">{user.hoTen}</span>
                  <svg viewBox="0 0 24 24" className={`hidden h-4 w-4 text-blue-200 transition sm:block ${moTaiKhoan ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {/* Bám sát mép dưới tầng 1 và mép phải màn hình (định vị theo khung tầng 1), nền cùng màu tầng 1, vạch xanh ngọc nối liền */}
                {moTaiKhoan && (
                  <div role="menu" className="tb-truot absolute right-0 top-full w-64 border-t-2 border-cyan-400 bg-[#0b1f4d] py-1.5 shadow-xl shadow-black/30">
                    <div className="border-b border-white/10 px-4 pb-2.5 pt-1.5">
                      <p className="truncate text-sm font-bold text-white">{user.hoTen}</p>
                      <p className="truncate text-xs text-blue-200/70">{user.email}</p>
                    </div>
                    {/* Tài khoản quản trị: thêm lối vào trang quản trị */}
                    {laAdmin && (
                      <Link to="/admin" role="menuitem" className="flex items-center gap-3 px-4 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-blue-600 hover:text-white">
                        <IconNho d="M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z" />
                        Trang quản trị
                      </Link>
                    )}
                    {MENU_TAI_KHOAN.map(([to, ten, icon]) => (
                      <Link key={to} to={to} role="menuitem" className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-blue-100 transition hover:bg-blue-600 hover:text-white">
                        <IconNho d={icon} />
                        {ten}
                        {soMoiTheoMuc[to] > 0 && (
                          <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-xs font-bold text-white">{soMoiTheoMuc[to]}</span>
                        )}
                      </Link>
                    ))}
                    {/* /dang-xuat: đăng xuất rồi về Trang chủ. Chỉ chữ đỏ, không nền */}
                    <Link
                      to="/dang-xuat"
                      role="menuitem"
                      className="mt-1 flex items-center gap-3 border-t border-white/10 px-4 pb-1.5 pt-2.5 text-sm font-semibold text-red-400 transition hover:text-red-300"
                    >
                      <IconNho d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l4-4-4-4M14 12H4" />
                      Đăng xuất
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/dang-nhap"
                  className="hidden rounded-lg px-3 py-2 text-sm font-medium text-blue-100 transition hover:bg-white/10 hover:text-white sm:block"
                >
                  Đăng nhập
                </Link>
                <Link
                  to="/dang-ky"
                  className={`hidden rounded-lg ${MAU_NUT.nutChinh} px-3.5 py-2 text-sm font-bold shadow-sm transition sm:block`}
                >
                  Đăng ký
                </Link>
              </>
            )}

            {/* Nút ☰ (điện thoại) */}
            <button
              type="button"
              onClick={() => setMoMenu(!moMenu)}
              aria-label={moMenu ? 'Đóng menu' : 'Mở menu'}
              className="rounded-lg p-2 text-white hover:bg-white/10 md:hidden"
            >
              {moMenu ? '✕' : '☰'}
            </button>
          </div>
        </div>
        </div>

        {/* Thanh tìm kiếm xổ xuống (màn hình nhỏ) */}
        {moTimKiem && (
          <div className="border-t border-white/10 px-4 py-3 sm:px-6 md:hidden">
            <OTimKiem gon placeholder="Tìm mẫu website: bán hàng, y tế..." />
          </div>
        )}

        {/* Menu xổ xuống (điện thoại) */}
        {moMenu && (
          <nav className="border-t border-white/10 px-4 pb-3 sm:px-6 md:hidden">
            {MENU.map((m) => (
              <NavLink
                key={m.to}
                to={m.to}
                end={m.end}
                onClick={() => setMoMenu(false)}
                className={({ isActive }) =>
                  `block border-b border-white/10 py-3 ${isActive ? 'font-bold text-cyan-300' : 'font-medium text-white'}`
                }
              >
                {m.ten}
              </NavLink>
            ))}
            {/* Đã đăng nhập thì ảnh đại diện trên thanh đã dẫn tới Tài khoản, không cần 2 nút này */}
            <div className={`grid-cols-2 gap-3 pt-4 sm:hidden ${user ? 'hidden' : 'grid'}`}>
              <Link to="/dang-nhap" onClick={() => setMoMenu(false)} className="rounded-lg border border-white/20 py-2.5 text-center text-sm font-semibold text-white">
                Đăng nhập
              </Link>
              <Link to="/dang-ky" onClick={() => setMoMenu(false)} className={`rounded-lg ${MAU_NUT.nutChinh} py-2.5 text-center text-sm font-bold`}>
                Đăng ký
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Tầng 2 (từ máy tính bảng): nút Danh mục bên trái, menu căn giữa. Nằm ngoài <header> để khi cuộn chỉ tầng này bám theo màn hình */}
      <nav id="thanh-menu" className="sticky top-0 z-40 hidden bg-[#03396b] shadow-md md:block">
        <div className="mx-auto grid max-w-trang grid-cols-[auto_1fr] items-center gap-4 px-4 py-2.5 sm:px-6 lg:grid-cols-[1fr_auto_1fr]">
          <NutDanhMuc />
          <div className="flex items-center justify-center gap-6 lg:gap-12">
            {MENU.map((m) => (
              <NavLink key={m.to} to={m.to} end={m.end} className={kieuMenu} data-chu={m.ten}>
                {m.ten}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}

export default Header;
  