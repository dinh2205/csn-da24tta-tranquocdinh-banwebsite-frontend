import { Link } from 'react-router-dom';
import { GIAM_DAC_BIET, soNgayConSale } from '../../utils/nhanMau';

// Ngôi sao lấp lánh trang trí (vị trí theo % chiều ngang)
const SAO = [
  { trai: '9%', tren: '20%', co: 'h-1 w-1' },
  { trai: '13%', tren: '65%', co: 'h-0.5 w-0.5' },
  { trai: '34%', tren: '30%', co: 'h-0.5 w-0.5' },
  { trai: '52%', tren: '72%', co: 'h-1 w-1' },
  { trai: '71%', tren: '25%', co: 'h-0.5 w-0.5' },
  { trai: '88%', tren: '60%', co: 'h-1 w-1' },
  { trai: '94%', tren: '18%', co: 'h-0.5 w-0.5' },
];

// Số cụm chữ nối đuôi (số chẵn, đủ dài để phủ kín màn hình rất rộng)
const SO_CUM = 8;

function NutSan({ den, banSao }) {
  return (
    <Link
      to={den}
      tabIndex={banSao ? -1 : undefined}
      className="group inline-flex flex-none items-center gap-1 whitespace-nowrap text-sm font-bold text-amber-300 underline decoration-2 underline-offset-4 transition hover:text-amber-200 sm:text-base"
    >
      Săn sale ngay
      <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </Link>
  );
}

// Một cụm chữ chạy: Siêu sale rồi Flash Sale. Bản sao thì ẩn với trình đọc màn hình và phím Tab, tránh đọc lặp
function CumChu({ soNgay, banSao }) {
  return (
    <div className="flex flex-none items-center gap-6 pr-16" aria-hidden={banSao || undefined}>
      <p className="whitespace-nowrap text-sm font-black uppercase italic tracking-wide text-white drop-shadow-[0_1px_6px_rgba(8,47,120,0.5)] sm:text-lg lg:text-xl">
        Siêu sale mẫu website -{GIAM_DAC_BIET}%
      </p>
      <p className="whitespace-nowrap text-sm italic text-blue-50 lg:text-base">Còn {soNgay} ngày · Mẫu đẹp, nhận mã nguồn ngay</p>
      <NutSan den="/mau-website?uudai=dacBiet" banSao={banSao} />
      <p className="ml-10 whitespace-nowrap text-sm font-black uppercase italic tracking-wide text-[#fbd43b] drop-shadow-[0_1px_6px_rgba(8,47,120,0.5)] sm:text-lg lg:text-xl">
        Flash sale 24h
      </p>
      <p className="whitespace-nowrap text-sm italic text-blue-50 lg:text-base">Ưu đãi đổi mới mỗi ngày · Mẫu đẹp giá tốt</p>
      <NutSan den="/mau-website?uudai=flashSale" banSao={banSao} />
    </div>
  );
}

// DẢI THÔNG BÁO trên cùng mọi trang: sự kiện Siêu sale (ẩn khi sự kiện đã kết thúc)
function DaiThongBao() {
  const soNgay = soNgayConSale();
  if (soNgay === 0) return null;

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-[#1a6fe0] via-[#0f63d6] to-[#0b57c7] text-white">
      {/* Nền: vệt sáng chéo + vùng sáng nhẹ + vài sao lấp lánh */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-4 bottom-[-1rem] left-[34%] w-[3px] rotate-[24deg] bg-sky-300/80 shadow-[0_0_10px_2px_rgba(125,211,252,0.7)]" />
        <div className="absolute -top-4 bottom-[-1rem] left-[36%] w-24 rotate-[24deg] bg-gradient-to-r from-white/10 to-transparent" />
        <div className="absolute -right-10 top-1/2 h-24 w-64 -translate-y-1/2 rounded-full bg-sky-300/20 blur-2xl" />
        {SAO.map((s) => (
          <span key={s.trai} className={`absolute rounded-full bg-white/90 shadow-[0_0_6px_2px_rgba(224,242,254,0.8)] ${s.co}`} style={{ left: s.trai, top: s.tren }} />
        ))}
      </div>

      {/* Chữ chạy: các cụm giống hệt nhau nối đuôi, chạy hết nửa dải (-50%) rồi lặp lại nên không bị giật */}
      <div className="chu-chay relative flex w-max py-2">
        {Array.from({ length: SO_CUM }, (_, i) => (
          <CumChu key={i} soNgay={soNgay} banSao={i > 0} />
        ))}
      </div>

      {/* Khối "THÔNG BÁO" cố định góc trái (nền navy như chân trang) + 2 mũi tên cam / xanh; chữ chạy lướt vào phía sau */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex" aria-hidden="true">
        <span className="flex items-center gap-2 bg-[#08245e] pl-3 pr-3 sm:pl-6 sm:pr-5">
          <svg viewBox="0 0 24 24" className="loa-rung h-[18px] w-[18px] text-[#f7b733] sm:h-5 sm:w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 10v4a1 1 0 0 0 1 1h2l6 4V5L6 9H4a1 1 0 0 0-1 1ZM6 15l1 5h2.5l-1-4.2" />
            <path d="M16 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11" />
          </svg>
          <span className="hidden whitespace-nowrap text-sm font-black uppercase tracking-wider text-white sm:inline">Thông báo</span>
        </span>
        {/* 2 mũi tên chồng nhau: cam rồi xanh sáng */}
        <span className="relative -ml-px w-7 sm:w-9">
          <span className="absolute inset-y-0 left-0 w-4 bg-[#08245e] [clip-path:polygon(0_0,40%_0,100%_50%,40%_100%,0_100%)] sm:w-5" />
          <span className="absolute inset-y-0 left-1.5 w-4 bg-[#f7b733] [clip-path:polygon(0_0,40%_0,100%_50%,40%_100%,0_100%,60%_50%)] sm:left-2 sm:w-5" />
          <span className="absolute inset-y-0 left-3.5 w-4 bg-[#38b6ff] [clip-path:polygon(0_0,40%_0,100%_50%,40%_100%,0_100%,60%_50%)] sm:left-[1.1rem] sm:w-5" />
        </span>
      </div>
    </div>
  );
}

export default DaiThongBao;
