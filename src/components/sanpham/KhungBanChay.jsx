import { useEffect, useRef } from 'react';
import { useDonHang } from '../../context/DonHangContext';
import { soSanhBanChay } from '../../utils/khuyenmai/nhanMau';
import TheMau from './TheMau';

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

function KhungBanChay({ soLuong = 8 }) {
  const { mauCoLuotBan } = useDonHang();
  const top = [...mauCoLuotBan].filter((m) => !m.daAn).sort(soSanhBanChay).slice(0, soLuong);
  const nhieuNhat = top[0]?.luotBan;

  const dai = useRef(null);
  useEffect(() => {
    dai.current?.querySelectorAll('li[aria-hidden] a, li[aria-hidden] button').forEach((e) => e.setAttribute('tabindex', '-1'));
  });

  return (
    <div className="pb-12 lg:pb-16">
      <div className="relative mx-auto h-16 w-80 sm:h-20 sm:w-[30rem] lg:h-24 lg:w-[38rem]">
        <svg viewBox="0 0 608 96" preserveAspectRatio="none" className="absolute inset-x-0 -top-0.5 h-full w-full text-[#e9edf3]" fill="currentColor" aria-hidden="true">
          <path d="M0 0h608c-26 0-38 10-48 28l-26 46c-8 15-18 22-36 22H110c-18 0-28-7-36-22L48 28C38 10 26 0 0 0Z" />
        </svg>
        <h2 className="relative flex h-full items-center justify-center pb-1 text-3xl font-black tracking-tight text-blue-950 sm:text-4xl lg:text-5xl">
          <span>
            Mẫu <span className="text-blue-600">bán chạy</span>
          </span>
        </h2>
      </div>

      <div className="khung-bang-chuyen mt-6 overflow-hidden py-1.5 [container-type:inline-size] lg:mt-8">
        <ol ref={dai} className="bang-chuyen flex w-max">
          {[...top, ...top].map((m, i) => (
            <li
              key={`${m.id}-${i}`}
              aria-hidden={i >= top.length || undefined}
              className="flex w-[calc(100cqw/1.9)] flex-none flex-col pr-3 sm:w-[calc(100cqw/3.2)] sm:pr-4 lg:w-[calc(100cqw/5.2)] 2xl:w-[calc(100cqw/6.2)]"
            >
              <p className={`mb-2 flex h-8 items-center justify-center gap-1.5 whitespace-nowrap text-sm font-semibold sm:text-base ${m.luotBan === nhieuNhat ? 'text-yellow-300' : 'text-white'}`}>
                <span className="text-xl font-black sm:text-2xl">{m.luotBan}</span> đã bán
              </p>
              <div className="min-h-0 flex-1">
                <TheMau mau={m} nho />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default KhungBanChay;
