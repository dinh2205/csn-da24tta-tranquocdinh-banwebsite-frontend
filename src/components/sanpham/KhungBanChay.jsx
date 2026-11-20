import { useEffect, useRef } from 'react';
import { useDonHang } from '../../context/DonHangContext';
import { soSanhBanChay } from '../../utils/nhanMau';
import TheMau from './TheMau';

// Màu khung cha, dùng chung cho thân khung và tab tiêu đề để hai phần liền nhau
const MAU_KHUNG = 'bg-[#17327a]';

// Linh vật cá mập (SVG tự vẽ, sticker xanh đậm): đầu cá mập mõm nhọn, há miệng răng nhọn, mắt vàng dữ, nước bắn phía sau
function ConCaMap({ className = '' }) {
  // Kiểu sticker xanh đậm (bản bạn thích) nhưng dáng đúng ĐẦU CÁ MẬP: mõm dài nhọn chĩa trái, lưng phẳng, gáy vát chéo, vây lưng nhọn.
  // Vẽ hình đầu + vây 2 lần: lần đầu viền trắng dày (sticker), lần sau tô màu
  const DAU = 'M4 46 30 30C55 18 85 14 110 18c20 4 38 16 48 34l-8 6C140 72 120 84 96 88c-20 4-38 2-50-4l-10-8c-10-2-20-10-24-18Z';
  const VAY = 'M106 20c10-14 28-24 48-24-10 10-14 22-16 34Z';
  const NUOC = 'M40 26 30 8l16 6 2-18 12 14 8-16 6 18M164 50l14-8-4 14 14 4-14 8 10 10-16-2 2 14-12-10';
  return (
    <svg viewBox="-10 -40 204 150" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cm-lung" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2563eb" />
          <stop offset="0.55" stopColor="#1d4ed8" />
          <stop offset="1" stopColor="#0b2a7a" />
        </linearGradient>
        <linearGradient id="cm-bung" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e0ecff" />
          <stop offset="1" stopColor="#9db8e6" />
        </linearGradient>
      </defs>
      {/* Cả con nghiêng lên ~12° cho dáng lao tới */}
      <g transform="rotate(-12 90 40)">
      {/* Nước bắn tung phía sau (gai sóng xanh) */}
      <path d={NUOC} fill="none" stroke="#0b2a7a" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
      <path d={NUOC} fill="none" stroke="#3b82f6" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
      {/* Viền trắng sticker */}
      <g fill="#fff" stroke="#fff" strokeWidth="10" strokeLinejoin="round">
        <path d={VAY} />
        <path d={DAU} />
      </g>
      <path d={VAY} fill="url(#cm-lung)" />
      <path d={DAU} fill="url(#cm-lung)" />
      {/* Vệt sáng dọc sống lưng */}
      <path d="M26 37c22-11 48-17 76-16" fill="none" stroke="#93c5fd" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
      {/* Bụng + hàm dưới sáng */}
      <path d="M54 66c16 2 38 2 64-2 12-2 24-4 34-8-12 16-32 28-56 32-20 4-38 2-50-4l-10-4c6-2 12-6 18-14Z" fill="url(#cm-bung)" />
      {/* Miệng há rộng: lòng tím viền đỏ */}
      <path d="M14 52c16 4 30 8 40 14-6 8-14 14-20 14-8-8-16-18-20-28Z" fill="#3b1d4d" stroke="#b91c1c" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Răng trắng nhọn hàm trên + hàm dưới */}
      <path d="M17 53l4 7 3-5 4 8 3-6 5 8 3-5 5 7 4-4 5 6" fill="#fff" stroke="#fff" strokeWidth="1" strokeLinejoin="round" />
      <path d="M33 78l2-6 3 6 3-7 3 6 3-6 3 4" fill="#fff" stroke="#fff" strokeWidth="1" strokeLinejoin="round" />
      {/* Mang */}
      <path d="M104 46c4 8 4 16 2 22M114 44c4 8 4 16 2 22M124 44c3 7 3 13 1 19" fill="none" stroke="#0b2a7a" strokeWidth="3" strokeLinecap="round" />
      {/* Lỗ mũi */}
      <circle cx="24" cy="42" r="2" fill="#0b2a7a" />
      <circle cx="31" cy="39" r="2" fill="#0b2a7a" />
      {/* Mắt vàng nheo dữ + lông mày chau */}
      <path d="M56 41c6-6 15-7 21-2-5 7-15 8-21 2Z" fill="#facc15" stroke="#0b1f4d" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="67" cy="40" r="2.4" fill="#0b1f4d" />
      <path d="M50 35l32-9" stroke="#0b1f4d" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

// Bản cá mập dễ thương cũ (không còn dùng, giữ để đổi lại nếu cần)
// eslint-disable-next-line no-unused-vars
function ConCaMapCu({ className = '' }) {
  return (
    <svg viewBox="0 0 140 90" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lung-ca-map" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cc4e8" />
          <stop offset="1" stopColor="#3b82b8" />
        </linearGradient>
      </defs>
      {/* Đuôi */}
      <path d="M22 44 2 22c-1 10 2 20 8 24-6 4-9 14-8 24l20-22Z" fill="#3b82b8" stroke="#1e5a87" strokeWidth="2" strokeLinejoin="round" />
      {/* Vây lưng */}
      <path d="M62 22 74 2c4 8 6 16 4 22Z" fill="#3b82b8" stroke="#1e5a87" strokeWidth="2" strokeLinejoin="round" />
      {/* Thân */}
      <path d="M20 46c10-18 34-26 62-24 26 2 46 12 52 24-6 14-26 22-52 22-28 0-52-8-62-22Z" fill="url(#lung-ca-map)" stroke="#1e5a87" strokeWidth="2" />
      {/* Bụng trắng */}
      <path d="M44 54c16 8 44 10 66 4 10-3 18-6 22-10-6 12-26 20-52 20-14 0-28-4-36-14Z" fill="#f1f8fd" />
      {/* Vây ngực */}
      <path d="M70 58 60 76c8-2 16-8 20-16Z" fill="#3b82b8" stroke="#1e5a87" strokeWidth="2" strokeLinejoin="round" />
      {/* Mang */}
      <path d="M90 36v12M96 34v12M102 35v10" stroke="#1e5a87" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      {/* Mắt */}
      <circle cx="114" cy="38" r="6" fill="#fff" />
      <circle cx="115.5" cy="38.5" r="3.2" fill="#0a1d47" />
      <circle cx="116.5" cy="37" r="1.1" fill="#fff" />
      {/* Má hồng + miệng cười có răng */}
      <circle cx="112" cy="50" r="3" fill="#ff8fb1" opacity="0.75" />
      <path d="M118 52q8 4 14-4" fill="#fff" stroke="#0a1d47" strokeWidth="2" strokeLinecap="round" />
      <path d="M121 53l1.5-3 1.5 3.3M125.5 52.5l1.5-3.2 1.3 2.6" fill="none" stroke="#0a1d47" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

// MẪU BÁN CHẠY (trang chủ): 6 mẫu nhiều lượt bán nhất (xếp cùng cách với "Mẫu nổi bật": soSanhBanChay) chạy ngang liên tục trong 1 khung cha.
// Tiêu đề là tab gắn ở góc trái trên của khung. Một lần nhìn: máy tính 5 thẻ, máy tính bảng 3 thẻ, điện thoại 2 thẻ
function KhungBanChay({ soLuong = 6 }) {
  const { mauCoLuotBan } = useDonHang();
  const top = [...mauCoLuotBan].sort(soSanhBanChay).slice(0, soLuong);
  const nhieuNhat = top[0]?.luotBan;

  // Bản sao để nối vòng: bỏ qua khi bấm phím Tab, tránh đi qua mỗi mẫu 2 lần
  const dai = useRef(null);
  useEffect(() => {
    dai.current?.querySelectorAll('li[aria-hidden] a, li[aria-hidden] button').forEach((e) => e.setAttribute('tabindex', '-1'));
  });

  return (
    <div className="mx-auto max-w-trang px-trang pb-16 pt-16 lg:pb-20 lg:pt-20">
      <div className="flex">
        <h2 className={`relative rounded-t-xl px-4 py-4 text-3xl font-black tracking-tight text-white sm:px-6 sm:py-6 sm:text-4xl lg:text-5xl ${MAU_KHUNG}`}>
          {/* Góc lượn nối tab vào thân khung */}
          <span className="pointer-events-none absolute bottom-0 left-full h-3 w-3 bg-[radial-gradient(circle_at_100%_0,transparent_11.5px,#17327a_12px)]" aria-hidden="true" />
          {/* "Khung cá mập": con cá mập ngồi ĐÈ lên góc trái trên của khung chữ (bụng cá phủ lên mép khung),
              khung chữ đè lên trên, viền dày xanh dương cùng màu con cá + viền trắng mảnh như viền sticker của cá */}
          {/* Cá nằm lệch ra ngoài bên trái khung, chỉ phần bụng + hàm đè lên góc trái trên của khung chữ */}
          <ConCaMap className="pointer-events-none absolute -left-4 -top-8 z-20 h-[4.75rem] w-auto drop-shadow-lg sm:-left-7 sm:-top-9 sm:h-[6.5rem] lg:-top-10 lg:h-28" />
          <span className="relative z-10 block rounded-full border-[5px] border-[#1d4ed8] bg-[#0a1d47] py-2 pl-12 pr-6 shadow-lg shadow-black/30 ring-2 ring-white sm:py-3 sm:pl-[4.5rem] sm:pr-12 lg:pl-20">
            Mẫu <span className="text-[#4fd8ff]">bán chạy</span>
          </span>
        </h2>
      </div>

      <div className={`rounded-xl rounded-tl-none p-3 shadow-xl shadow-black/25 sm:p-5 ${MAU_KHUNG}`}>
        {/* py-1.5: chừa chỗ cho thẻ nhích lên khi rê chuột. Chiều rộng thẻ tính theo khung (cqw), mỗi thẻ gồm cả khoảng cách bên phải để nối vòng khít */}
        <div className="khung-bang-chuyen -my-1.5 overflow-hidden py-1.5 [container-type:inline-size]">
          <ol ref={dai} className="bang-chuyen flex w-max">
            {[...top, ...top].map((m, i) => (
              <li
                key={`${m.id}-${i}`}
                aria-hidden={i >= top.length || undefined}
                className="flex w-[calc((100cqw+0.75rem)/2)] flex-none flex-col pr-3 sm:w-[calc((100cqw+1rem)/3)] sm:pr-4 lg:w-[calc((100cqw+1rem)/5)]"
              >
                {/* Lượt bán trên thẻ: mẫu bán nhiều nhất chữ to, đậm, màu xanh sáng; dòng cao cố định để các thẻ thẳng hàng */}
                <p className={`flex h-9 items-center justify-center ${m.luotBan === nhieuNhat ? 'text-xl font-black text-[#4fd8ff]' : 'text-sm font-medium text-blue-100'}`}>
                  {m.luotBan} đã bán
                </p>
                <div className="mt-1 min-h-0 flex-1">
                  <TheMau mau={m} nho />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export default KhungBanChay;
