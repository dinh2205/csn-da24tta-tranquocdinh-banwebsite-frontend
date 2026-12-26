import { useEffect, useRef } from 'react';
import { useDonHang } from '../../context/DonHangContext';
import { soSanhBanChay } from '../../utils/khuyenmai/nhanMau';
import TheMau from './TheMau';

const MAU_KHUNG = 'bg-[#17327a]';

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
      <path d="M22 44 2 22c-1 10 2 20 8 24-6 4-9 14-8 24l20-22Z" fill="#3b82b8" stroke="#1e5a87" strokeWidth="2" strokeLinejoin="round" />
      <path d="M62 22 74 2c4 8 6 16 4 22Z" fill="#3b82b8" stroke="#1e5a87" strokeWidth="2" strokeLinejoin="round" />
      <path d="M20 46c10-18 34-26 62-24 26 2 46 12 52 24-6 14-26 22-52 22-28 0-52-8-62-22Z" fill="url(#lung-ca-map)" stroke="#1e5a87" strokeWidth="2" />
      <path d="M44 54c16 8 44 10 66 4 10-3 18-6 22-10-6 12-26 20-52 20-14 0-28-4-36-14Z" fill="#f1f8fd" />
      <path d="M70 58 60 76c8-2 16-8 20-16Z" fill="#3b82b8" stroke="#1e5a87" strokeWidth="2" strokeLinejoin="round" />
      <path d="M90 36v12M96 34v12M102 35v10" stroke="#1e5a87" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <circle cx="114" cy="38" r="6" fill="#fff" />
      <circle cx="115.5" cy="38.5" r="3.2" fill="#0a1d47" />
      <circle cx="116.5" cy="37" r="1.1" fill="#fff" />
      <circle cx="112" cy="50" r="3" fill="#ff8fb1" opacity="0.75" />
      <path d="M118 52q8 4 14-4" fill="#fff" stroke="#0a1d47" strokeWidth="2" strokeLinecap="round" />
      <path d="M121 53l1.5-3 1.5 3.3M125.5 52.5l1.5-3.2 1.3 2.6" fill="none" stroke="#0a1d47" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

function KhungBanChay({ soLuong = 6 }) {
  const { mauCoLuotBan } = useDonHang();
  const top = [...mauCoLuotBan].sort(soSanhBanChay).slice(0, soLuong);
  const nhieuNhat = top[0]?.luotBan;

  const dai = useRef(null);
  useEffect(() => {
    dai.current?.querySelectorAll('li[aria-hidden] a, li[aria-hidden] button').forEach((e) => e.setAttribute('tabindex', '-1'));
  });

  return (
    <div className="mx-auto max-w-trang px-trang pb-16 pt-16 lg:pb-20 lg:pt-20">
      <div className="flex">
        <h2 className={`relative rounded-t-xl px-4 py-4 text-3xl font-black tracking-tight text-white sm:px-6 sm:py-6 sm:text-4xl lg:text-5xl ${MAU_KHUNG}`}>
          <span className="pointer-events-none absolute bottom-0 left-full h-3 w-3 bg-[radial-gradient(circle_at_100%_0,transparent_11.5px,#17327a_12px)]" aria-hidden="true" />
          <span className="relative z-10 block rounded-full border-[5px] border-[#1d4ed8] bg-[#0a1d47] px-6 py-2 ring-2 ring-white sm:px-12 sm:py-3">
            Mẫu <span className="text-[#4fd8ff]">bán chạy</span>
          </span>
        </h2>
      </div>

      <div className={`rounded-xl rounded-tl-none p-3 sm:p-5 ${MAU_KHUNG}`}>
        <div className="khung-bang-chuyen -my-1.5 overflow-hidden py-1.5 [container-type:inline-size]">
          <ol ref={dai} className="bang-chuyen flex w-max">
            {[...top, ...top].map((m, i) => (
              <li
                key={`${m.id}-${i}`}
                aria-hidden={i >= top.length || undefined}
                className="flex w-[calc((100cqw+0.75rem)/2)] flex-none flex-col pr-3 sm:w-[calc((100cqw+1rem)/3)] sm:pr-4 lg:w-[calc((100cqw+1rem)/5)]"
              >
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
