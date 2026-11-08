import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { useGioHang } from '../../context/GioHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { useYeuThich } from '../../context/YeuThichContext';
import { tongHopDanhGia } from '../../data/chiTietMau';
import { dinhDangGia } from '../../utils/chuyenDoi';
import { laDacBiet, laFlashSale, laKhuyenMai, laMoi, phanTramGiam } from '../../utils/nhanMau';

// Dấu Flash Sale góc phải ảnh: mảng lượn sóng xanh + vàng như banner. Vẽ theo khung ảnh 16:10 nên tự co theo cỡ thẻ
function DauFlashSale() {
  return (
    <svg viewBox="0 0 160 100" role="img" aria-label="Flash sale" className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-md">
      <path fill="#fbd43b" d="M160 0C155 13 145 20 131 24 114 29 103 39 103 58 103 76 111 90 122 100H160Z" />
      <path fill="#2440aa" d="M160 5C156 17 148 25 136 29 120 34 109 43 109 59 109 76 117 90 128 100H160Z" />
      <path fill="#1f277d" d="M160 62C150 76 139 84 124 94 126 96 127 98 128 100H160Z" />
      <path fill="#fbd43b" d="M136.5 33 129 43.5h5.2L133 51l8.3-11h-5.4L136.5 33Z" />
      <g textAnchor="middle" fontWeight="900" fontStyle="italic" fontSize="14.5">
        <text x="135" y="66" fill="#fbd43b">Flash</text>
        <text x="136" y="81" fill="#ffffff">sale</text>
      </g>
    </svg>
  );
}

// nho: thẻ nhỏ gọn (chữ, nhãn, giá nhỏ hơn) cho lưới nhiều cột, vd 5 mẫu / hàng ở Mẫu yêu thích
function TheMau({ mau, nho = false }) {
  const khuyenMai = laKhuyenMai(mau);
  const dacBiet = laDacBiet(mau);
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const { user } = useTaiKhoan();
  const { laYeuThich, batTatYeuThich } = useYeuThich();
  const { baoThongBao } = useGioHang();
  const yeuThich = laYeuThich(mau.id);
  const coDemo = mau.demo && mau.demo !== '#';
  // Sao = điểm có sẵn gộp với đánh giá người dùng (giống trang chi tiết)
  const { danhGiaCuaMau } = useDonHang();
  const danhGia = tongHopDanhGia(mau, danhGiaCuaMau(mau.id));

  // Yêu thích lưu theo tài khoản: chưa đăng nhập thì sang Đăng nhập, xong quay lại đúng trang đang xem
  const bamYeuThich = () => {
    if (user) {
      batTatYeuThich(mau.id);
      baoThongBao(yeuThich ? 'bo-thich' : 'da-thich', mau);
    } else navigate('/dang-nhap', { state: { from: pathname + search, thongBao: 'Vui lòng đăng nhập để lưu mẫu yêu thích.' } });
  };

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-md bg-white transition hover:-translate-y-1 hover:shadow-lg ${
        dacBiet ? 'shadow-md shadow-sky-400/30' : 'shadow-sm'
      }`}
    >
      <div className="relative overflow-hidden">
        <Link to={`/mau-website/${mau.id}`} className="block">
          <img
            src={mau.anh[0]}
            alt={mau.ten}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover object-top transition duration-300 group-hover:scale-105"
          />

          {/* Nhãn góc trái: % giảm, Mới */}
          {(khuyenMai || laMoi(mau)) && (
            <div className={`absolute flex gap-1.5 ${nho ? 'left-2 top-2' : 'left-3 top-3'}`}>
              {khuyenMai && (
                <span className={`rounded-md bg-red-500 px-2 py-0.5 font-bold text-white shadow ${nho ? 'text-[10px]' : 'text-xs'}`}>
                  -{phanTramGiam(mau)}%
                </span>
              )}
              {laMoi(mau) && (
                <span className={`rounded-md bg-emerald-500 px-2 py-0.5 font-bold uppercase text-white shadow ${nho ? 'text-[10px]' : 'text-xs'}`}>Mới</span>
              )}
            </div>
          )}

          {laFlashSale(mau) && <DauFlashSale />}

          {/* Nhãn "Đặc biệt" (mẫu Siêu sale) góc phải: chữ in hoa trên nền xanh ngọc cùng màu thân thẻ */}
          {dacBiet && (
            <span
              className={`pointer-events-none absolute rounded-md bg-gradient-to-br from-cyan-300 to-cyan-400 font-extrabold uppercase tracking-wide text-[#0b1f4d] shadow-md shadow-blue-950/30 ${
                nho ? 'right-2 top-2 px-2 py-0.5 text-[10px]' : 'right-3 top-3 px-3 py-1 text-xs'
              }`}
            >
              Đặc biệt
            </span>
          )}
        </Link>

        {/* Rê chuột lên ảnh: lớp tối + 2 nút Xem demo / Chi tiết (máy cảm ứng không có hover nên không hiện) */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 bg-[#0b1f4d]/40 opacity-0 transition duration-300 group-hover:opacity-100">
          {coDemo && (
            <Link
              to={`/mau-website/${mau.id}/demo`}
              className={`translate-y-3 rounded-full bg-blue-600 font-semibold text-white shadow-lg transition duration-300 hover:bg-blue-500 group-hover:pointer-events-auto group-hover:translate-y-0 ${nho ? 'px-3 py-1.5 text-xs' : 'px-5 py-2.5 text-sm'}`}
            >
              Xem demo
            </Link>
          )}
          <Link
            to={`/mau-website/${mau.id}`}
            className={`translate-y-3 rounded-full border border-white bg-white font-semibold text-slate-900 shadow-lg transition delay-75 duration-300 hover:bg-slate-100 group-hover:pointer-events-auto group-hover:translate-y-0 ${nho ? 'px-3 py-1.5 text-xs' : 'px-5 py-2.5 text-sm'}`}
          >
            Chi tiết
          </Link>
        </div>
      </div>
      {/* Mẫu Siêu sale: thân thẻ nền xanh ngọc */}
      <div className={`flex flex-1 flex-col ${nho ? 'p-3' : 'p-4'} ${dacBiet ? 'bg-gradient-to-br from-cyan-300 to-cyan-400' : ''}`}>
        {/* Tên mẫu + nút trái tim (yêu thích) */}
        <div className="flex items-start justify-between gap-2">
          <h3 className={`line-clamp-2 font-bold ${nho ? 'text-sm leading-snug' : ''} ${dacBiet ? 'text-[#0b1f4d]' : 'text-slate-900'}`}>
            <Link to={`/mau-website/${mau.id}`} className={dacBiet ? 'hover:text-blue-700' : 'hover:text-blue-600'}>
              {mau.ten}
            </Link>
          </h3>
          <button
            type="button"
            onClick={bamYeuThich}
            aria-label={yeuThich ? `Bỏ yêu thích ${mau.ten}` : `Yêu thích ${mau.ten}`}
            aria-pressed={yeuThich}
            className={`-mr-1 -mt-0.5 flex-none rounded-full p-1 transition active:scale-90 ${
              yeuThich ? 'text-red-500' : dacBiet ? 'text-[#0b1f4d]/60 hover:text-red-500' : 'text-slate-400 hover:text-red-500'
            }`}
          >
            <svg viewBox="0 0 24 24" fill={yeuThich ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className={nho ? 'h-5 w-5' : 'h-6 w-6'} aria-hidden="true">
              <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2Z" />
            </svg>
          </button>
        </div>

        {/* Giá bán + giá gốc gạch ngang, sao đánh giá bên phải */}
        <div className={`mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 ${nho ? 'pt-2' : 'pt-3'}`}>
          <p className={`flex flex-wrap items-center ${nho ? 'gap-x-1.5' : 'gap-x-2'}`}>
            <span
              className={`whitespace-nowrap font-bold text-red-600 ${nho ? 'text-base' : 'text-lg'} ${dacBiet ? `rounded-lg bg-white py-0.5 font-extrabold shadow-sm shadow-cyan-700/30 ${nho ? 'px-1.5' : 'px-2.5'}` : ''}`}
            >
              {dinhDangGia(mau.gia)}
            </span>
            {khuyenMai && (
              <span className={`whitespace-nowrap line-through ${nho ? 'text-xs' : 'text-sm'} ${dacBiet ? 'font-medium text-[#0b1f4d]/55' : 'text-slate-400'}`}>
                {dinhDangGia(mau.giaGoc)}
              </span>
            )}
          </p>
          {danhGia.luot > 0 && (
            <p className={`flex items-center gap-1 ${nho ? 'text-xs' : 'text-sm'} ${dacBiet ? 'text-[#0b1f4d]/70' : 'text-slate-500'}`}>
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-amber-400" fill="currentColor" aria-hidden="true">
                <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z" />
              </svg>
              <span className={`font-semibold ${dacBiet ? 'text-[#0b1f4d]' : 'text-slate-700'}`}>{danhGia.diem.toFixed(1)}</span>
              <span>({danhGia.luot})</span>
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

export default TheMau;
