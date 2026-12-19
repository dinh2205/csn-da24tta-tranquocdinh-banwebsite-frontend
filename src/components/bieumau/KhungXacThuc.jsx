import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import logo from '../../assets/logo-website-design.webp';

// Ảnh các mẫu website trong kho, dùng làm nền ghép phía sau thẻ form
const tatCaAnh = Object.values(import.meta.glob('../../assets/mau-noi-bat/*.webp', { eager: true, import: 'default' }));

// Lấy cách 3 ảnh 1 ảnh (khoảng 30 ảnh) cho đủ phủ nền, rồi chia đều vào 6 cột
const SO_COT = 6;
const anhNen = tatCaAnh.filter((_, i) => i % 3 === 0);
const cacCot = Array.from({ length: SO_COT }, (_, c) => anhNen.filter((_, i) => i % SO_COT === c));

// Tỉ lệ khung ảnh xoay vòng để các ô cao thấp khác nhau
const TI_LE = ['aspect-[4/3]', 'aspect-[3/4]', 'aspect-[16/10]', 'aspect-square', 'aspect-[4/5]'];

// Cột nào hiện ở màn hình nào: điện thoại 2 cột, máy tính 6 cột
const HIEN_COT = ['flex', 'flex', 'hidden sm:flex', 'hidden md:flex', 'hidden lg:flex', 'hidden xl:flex'];

// Nút chuyển Đăng nhập / Đăng ký ở đầu thẻ
const TAB = [
  ['/dang-nhap', 'Đăng nhập'],
  ['/dang-ky', 'Đăng ký'],
];

// Khung chung cho Đăng nhập / Đăng ký: trang riêng vừa đúng 1 màn hình (không header, menu, footer).
// Nền ghép ảnh mẫu website phủ lớp tối, logo góc trái (bấm về trang chủ), thẻ form trắng ở giữa
function KhungXacThuc({ children }) {
  // from: trang bị chặn lúc đầu (vd /gio-hang), giữ lại khi chuyển qua lại giữa 2 tab
  const { state } = useLocation();
  const navigate = useNavigate();

  // Quay lại trang vừa xem. Mở thẳng trang này (không có trang trước trong web) thì về trang bị chặn lúc đầu hoặc trang chủ
  const quayLai = () => {
    if ((window.history.state?.idx ?? 0) > 0) navigate(-1);
    else navigate(state?.from ?? '/', { replace: true });
  };

  return (
    <div className="relative isolate flex h-dvh flex-col overflow-hidden bg-[#061433]">
      {/* 1. NỀN GHÉP ẢNH MẪU (chỉ để trang trí) */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex gap-4 px-4" aria-hidden="true">
        {cacCot.map((cot, c) => (
          <div key={c} className={`${HIEN_COT[c]} min-w-0 flex-1 flex-col gap-4 ${c % 2 ? '-mt-28' : 'mt-6'}`}>
            {cot.map((anh, i) => (
              <div key={anh} className={`${TI_LE[(c + i * 2) % TI_LE.length]} overflow-hidden rounded-2xl ring-1 ring-white/10`}>
                <img src={anh} alt="" decoding="async" fetchPriority="low" className="h-full w-full object-cover object-top" />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* 2. LỚP PHỦ TỐI: giữa đậm hơn để thẻ form nổi rõ */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[#061433]/60 bg-[radial-gradient(ellipse_at_center,rgba(6,20,51,0.55)_0%,rgba(6,20,51,0.2)_70%)]"
        aria-hidden="true"
      />

      {/* 3. GÓC TRÁI: nút quay lại + logo (bấm logo về trang chủ) */}
      <div className="flex shrink-0 items-center gap-3 px-5 pt-4 sm:px-8 sm:pt-5">
        <button
          type="button"
          onClick={quayLai}
          className="flex h-11 items-center gap-2 rounded-full bg-white/95 pl-3 pr-4 text-sm font-bold text-slate-800 shadow-lg shadow-black/30 ring-1 ring-white/20 transition hover:bg-white active:scale-95 sm:h-12"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Quay lại
        </button>
        <Link to="/" title="Về trang chủ" className="inline-block">
          <img src={logo} alt="Website Design, về trang chủ" width="480" height="199" className="h-10 w-auto drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] sm:h-12" />
        </Link>
      </div>

      {/* 4. THẺ FORM GIỮA: luôn nằm trong màn hình, màn hình thấp quá thì cuộn bên trong thẻ */}
      <main className="flex min-h-0 flex-1 items-center justify-center px-4 pb-5 pt-2">
        <div className="max-h-full w-full max-w-[28rem] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl shadow-black/50 ring-1 ring-white/20 sm:p-8 [@media(max-height:760px)]:p-5">
          <nav aria-label="Chọn đăng nhập hoặc đăng ký" className="grid grid-cols-2 gap-1 rounded-full bg-slate-100 p-1">
            {TAB.map(([duongDan, ten]) => (
              <NavLink
                key={duongDan}
                to={duongDan}
                state={{ from: state?.from }}
                replace
                className={({ isActive }) =>
                  `rounded-full py-2.5 text-center text-sm font-bold transition ${isActive ? 'bg-white text-blue-700 shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-800'}`
                }
              >
                {ten}
              </NavLink>
            ))}
          </nav>

          <div className="mt-6 [@media(max-height:760px)]:mt-4">{children}</div>
        </div>
      </main>
    </div>
  );
}

export default KhungXacThuc;
