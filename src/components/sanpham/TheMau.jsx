import { useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { useGioHang } from '../../context/GioHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { useYeuThich } from '../../context/YeuThichContext';
import { tongHopDanhGia } from '../../data/chiTietMau';
import { chuTren } from '../../data/suKienKM';
import { dinhDangGia } from '../../utils/chuyenDoi';
import { laDacBiet, laFlashSale, laKhuyenMai, laMoi, phanTramGiam } from '../../utils/nhanMau';
import TrangTriTheGiangSinh from '../giangsinh/TrangTriTheGiangSinh';
import NhanTet from '../tet/NhanTet';
import TrangTriTheTet from '../tet/TrangTriTheTet';
import { leCuaMau } from '../../utils/cheDoNoel';

// Nhãn sự kiện góc phải ảnh: dáng mảng cọ hơi xéo, chữ kiểu banner, cùng 1 cỡ ở mọi thẻ; mau: màu nền + bóng chữ của từng sự kiện
function NhanSuKien({ mau, children }) {
  return (
    <span className={`pointer-events-none absolute -rotate-3 right-2 top-2`}>
      <span
        className={`block font-su-kien tracking-wider text-white [clip-path:polygon(3%_12%,30%_0,62%_6%,100%_0,97%_34%,100%_62%,96%_100%,64%_93%,33%_100%,0_90%,4%_55%,0_30%)] px-3.5 py-1 text-lg ${mau}`}
      >
        {children}
      </span>
    </span>
  );
}

// Rê chuột vào thẻ: ảnh toàn trang (anhToanTrang) cuộn chậm từ đầu tới cuối trang mẫu, rời chuột thì về lại đầu.
// Ảnh chỉ tải khi rê chuột lần đầu để trang danh sách nhẹ. Tốc độ cố định (px/giây) nên trang dài chạy lâu hơn.
const TOC_DO_CUON = 220;
function AnhCuon({ src, dangRe }) {
  const khung = useRef(null);
  const [doDai, setDoDai] = useState(0);
  const doKhoangCuon = (e) => {
    const k = khung.current;
    if (k) setDoDai(Math.max(0, e.currentTarget.offsetHeight - k.offsetHeight));
  };
  return (
    <span ref={khung} className={`pointer-events-none absolute inset-0 overflow-hidden bg-white transition-opacity duration-150 ${dangRe && doDai ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true">
      <img
        src={src}
        alt=""
        onLoad={doKhoangCuon}
        className="block w-full ease-linear motion-reduce:!translate-y-0"
        style={{
          transform: `translateY(${dangRe ? -doDai : 0}px)`,
          transition: `transform ${dangRe ? doDai / TOC_DO_CUON : 0.6}s ${dangRe ? 'linear' : 'ease-out'}`,
        }}
      />
    </span>
  );
}

// nho: thẻ nhỏ gọn (chữ, nhãn, giá nhỏ hơn) cho lưới nhiều cột, vd 5 mẫu / hàng ở Mẫu yêu thích
// blackFriday: thẻ màu theo banner Black Friday (thân xanh đậm, chữ trắng, nhãn xanh ngọc)
function TheMau({ mau, nho = false, blackFriday = false }) {
  const khuyenMai = laKhuyenMai(mau);
  const dacBiet = laDacBiet(mau);
  // Mẫu Flash Sale: cùng khuôn thẻ Black Friday, màu theo banner (thân xanh đậm, nhãn vàng)
  const flash = laFlashSale(mau);
  // Mẫu đang ở sự kiện admin tự tạo: thân thẻ màu mauThe; nền tối thì chữ trắng (như Black Friday), nền sáng thì chữ xanh đậm (như Siêu sale)
  const sk = mau.suKienTuTao;
  const coMauSK = !!sk?.mauThe;
  const skToi = coMauSK && chuTren(sk.mauThe) === '#ffffff';
  const nenToi = blackFriday || flash || skToi;
  const sangMau = dacBiet || (coMauSK && !skToi);
  const coNhanSK = !!sk;
  // Mẫu sự kiện Giáng Sinh: thân thẻ đỏ nhung + góc thông xanh viền vàng + kẹo gậy (TrangTriTheGiangSinh, index.css .than-giang-sinh)
  // Mẫu sự kiện Tết: cùng khung thẻ, đỏ – vàng + hoa mai (thêm lớp the-tet / than-tet)
  const le = leCuaMau(mau);
  const tet = le === 'tet';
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
  const anhToanTrang = mau.anhToanTrang?.['may-tinh'];
  const [dangRe, setDangRe] = useState(false);
  const [daRe, setDaRe] = useState(false); // đã rê chuột ít nhất 1 lần thì mới tải ảnh toàn trang

  // Yêu thích lưu theo tài khoản: chưa đăng nhập thì sang Đăng nhập, xong quay lại đúng trang đang xem
  const bamYeuThich = () => {
    if (user) {
      batTatYeuThich(mau.id);
      baoThongBao(yeuThich ? 'bo-thich' : 'da-thich', mau);
    } else navigate('/dang-nhap', { state: { from: pathname + search, thongBao: 'Vui lòng đăng nhập để lưu mẫu yêu thích.' } });
  };

  return (
    <article
      className={`the-mau ${le ? 'the-gs' : ''} ${tet ? 'the-tet' : ''} group flex h-full flex-col overflow-hidden rounded-md bg-white transition hover:-translate-y-1 ${
 dacBiet ? ' ' : blackFriday ? ' ' : flash ? ' ' : ''
 }`}
    >
      <div
        className="@container relative overflow-hidden"
        onMouseEnter={() => {
          setDangRe(true);
          setDaRe(true);
        }}
        onMouseLeave={() => setDangRe(false)}
      >
        <Link to={`/mau-website/${mau.id}`} className="relative block">
          <img
            src={mau.anh[0]}
            alt={mau.ten}
            loading="lazy"
            className={`aspect-[16/10] w-full object-cover object-top transition duration-300 ${anhToanTrang ? '' : 'group-hover:scale-105'}`}
          />
          {anhToanTrang && daRe && <AnhCuon src={anhToanTrang} dangRe={dangRe} />}

          {/* Nhãn góc trái: % giảm, Mới; cùng 1 cỡ ở mọi thẻ, thẻ hẹp có nhãn sự kiện thì xuống dưới nhãn đó để khỏi đè */}
          {(khuyenMai || laMoi(mau)) && (
            <div className={`absolute left-2.5 top-2.5 flex gap-1.5 ${dacBiet || blackFriday || flash || coNhanSK ? '@max-[15.5rem]:top-12' : ''}`}>
              {khuyenMai && (
                <span className={`rounded-md bg-red-500 px-2 py-0.5 text-sm font-bold text-white`}>
                  -{phanTramGiam(mau)}%
                </span>
              )}
              {laMoi(mau) && (
                <span className={`rounded-md bg-emerald-500 px-2 py-0.5 text-sm font-bold uppercase text-white`}>Mới</span>
              )}
            </div>
          )}

          {/* Nhãn sự kiện góc phải: màu và chữ theo banner từng sự kiện */}
          {dacBiet && (
            // Như thẻ giá trên banner Siêu sale: nền trắng pha xanh trời, chữ xanh dương
            <NhanSuKien mau="bg-gradient-to-br from-white to-[#c9ecff]">
              <span className="text-[#0a6ce8]">SIÊU</span> <span className="text-[#0b3fa8]">SALE</span>
            </NhanSuKien>
          )}

          {/* Sự kiện tự tạo: logo nhãn admin tải lên, chưa có logo thì ghi tên sự kiện trên nền màu nhấn */}
          {/* Mẫu Tết: nhãn đầu dê + chữ; admin tải ảnh nhãn khác lên thì dùng ảnh đó */}
          {sk &&
            (tet && !/^data:image\/(?!svg)/.test(sk.anhNhan) ? (
              <NhanTet />
            ) : sk.anhNhan ? (
              <img src={sk.anhNhan} alt={sk.ten} className="pointer-events-none absolute right-2 top-2 h-10 w-auto max-w-[45%] object-contain @max-[15.5rem]:h-8" />
            ) : (
              <span className="absolute right-0 top-3 rounded-l-md px-3 py-1 text-sm font-black uppercase italic tracking-tight" style={{ background: sk.mauNhan, color: chuTren(sk.mauNhan) }}>
                {sk.ten}
              </span>
            ))}

          {blackFriday && (
            <NhanSuKien mau="bg-[#04206b] [text-shadow:1px_1px_0_#0b47c4]">
              BLACK <span className="text-[#22e3ff]">FRIDAY</span>
            </NhanSuKien>
          )}

          {flash && (
            // Xanh + vàng giống nút lọc Flash sale: chữ FLASH vàng trên phần xanh, chữ SALE xanh trên phần vàng
            <NhanSuKien mau="bg-[linear-gradient(100deg,#2440aa_0_56%,#fbd43b_56%_100%)]">
              <span className="text-[#fbd43b]">FLASH</span> <span className="text-[#1f277d]">SALE</span>
            </NhanSuKien>
          )}
        </Link>

        {/* Rê chuột lên ảnh: lớp tối + 2 nút Xem demo / Chi tiết (máy cảm ứng không có hover nên không hiện) */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 opacity-0 transition duration-300 group-hover:opacity-100">
          {coDemo && (
            <Link
              to={`/mau-website/${mau.id}/demo`}
              className={`translate-y-3 rounded-full bg-blue-600 font-semibold text-white ring-1 ring-white/40 transition duration-300 hover:bg-blue-500 group-hover:pointer-events-auto group-hover:translate-y-0 ${nho ? 'px-3 py-1.5 text-xs' : 'px-5 py-2.5 text-sm'}`}
            >
              Xem demo
            </Link>
          )}
          <Link
            to={`/mau-website/${mau.id}`}
            className={`translate-y-3 rounded-full border border-white bg-white font-semibold text-slate-900 transition delay-75 duration-300 hover:bg-slate-100 group-hover:pointer-events-auto group-hover:translate-y-0 ${nho ? 'px-3 py-1.5 text-xs' : 'px-5 py-2.5 text-sm'}`}
          >
            Chi tiết
          </Link>
        </div>
      </div>
      {/* Mẫu Siêu sale: thân thẻ nền xanh ngọc */}
      <div style={coMauSK ? { background: `linear-gradient(135deg, color-mix(in srgb, ${sk.mauThe} 82%, white), ${sk.mauThe})` } : undefined} className={`than-the ${le ? 'than-giang-sinh' : ''} ${tet ? 'than-tet' : ''} flex flex-1 flex-col ${nho ? 'p-3' : 'p-4'} ${dacBiet ? 'bg-gradient-to-br from-cyan-300 to-cyan-400' : blackFriday ? 'bg-gradient-to-br from-[#0b47c4] to-[#04206b]' : flash ? 'bg-gradient-to-br from-[#2440aa] to-[#1f277d]' : ''}`}>
        {le && (tet ? <TrangTriTheTet /> : <TrangTriTheGiangSinh />)}
        {/* Tên mẫu + nút trái tim (yêu thích) */}
        <div className="flex items-start justify-between gap-2">
          <h3 className={`line-clamp-2 font-bold ${nho ? 'text-sm leading-snug' : 'min-h-[2lh]'} ${sangMau ? 'text-[#0b1f4d]' : nenToi ? 'text-white' : 'text-slate-900'}`}>
            <Link to={`/mau-website/${mau.id}`} className={sangMau ? 'hover:text-blue-700' : flash ? 'hover:text-[#fbd43b]' : blackFriday ? 'hover:text-cyan-300' : 'hover:text-blue-600'}>
              {mau.ten}
            </Link>
          </h3>
          <button
            type="button"
            onClick={bamYeuThich}
            aria-label={yeuThich ? `Bỏ yêu thích ${mau.ten}` : `Yêu thích ${mau.ten}`}
            aria-pressed={yeuThich}
            className={`-mr-1 -mt-0.5 flex-none rounded-full p-1 transition active:scale-90 ${
 yeuThich ? 'text-red-500' : sangMau ? 'text-[#0b1f4d]/60 hover:text-red-500' : nenToi ? 'text-white/70 hover:text-red-400' : 'text-slate-400 hover:text-red-500'
 }`}
          >
            <svg viewBox="0 0 24 24" fill={yeuThich ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className={nho ? 'h-5 w-5' : 'h-6 w-6'} aria-hidden="true">
              <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2Z" />
            </svg>
          </button>
        </div>

        {/* Giá bán + giá gốc gạch ngang, sao đánh giá bên phải (thẻ Tết: sao nằm dưới giá vì góc phải có hình bánh trái) */}
        <div className={`mt-auto flex gap-x-3 gap-y-1 ${tet ? 'flex-col items-start' : 'flex-wrap items-center justify-between'} ${nho ? 'pt-2' : 'pt-3'}`}>
          <p className={`flex flex-wrap items-center ${nho ? 'gap-x-1.5' : 'gap-x-2'}`}>
            <span
              className={`whitespace-nowrap font-bold text-red-600 ${nho ? 'text-base' : 'text-lg'} ${sangMau || nenToi ? `rounded-lg bg-white py-0.5 font-extrabold ${nho ? 'px-1.5' : 'px-2.5'}` : ''}`}
            >
              {dinhDangGia(mau.gia)}
            </span>
            {khuyenMai && (
              <span className={`whitespace-nowrap line-through ${nho ? 'text-xs' : 'text-sm'} ${sangMau ? 'font-medium text-[#0b1f4d]/55' : nenToi ? 'font-medium text-white/60' : 'text-slate-400'}`}>
                {dinhDangGia(mau.giaGoc)}
              </span>
            )}
          </p>
          {tet && !danhGia.luot && <span className="h-5" aria-hidden="true" />}
          {danhGia.luot > 0 && (
            <p className={`flex items-center gap-1 ${tet ? 'h-5' : ''} ${nho ? 'text-xs' : 'text-sm'} ${sangMau ? 'text-[#0b1f4d]/70' : nenToi ? 'text-white/70' : 'text-slate-500'}`}>
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-amber-400" fill="currentColor" aria-hidden="true">
                <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z" />
              </svg>
              <span className={`font-semibold ${sangMau ? 'text-[#0b1f4d]' : nenToi ? 'text-white' : 'text-slate-700'}`}>{danhGia.diem.toFixed(1)}</span>
              <span>({danhGia.luot})</span>
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

export default TheMau;
