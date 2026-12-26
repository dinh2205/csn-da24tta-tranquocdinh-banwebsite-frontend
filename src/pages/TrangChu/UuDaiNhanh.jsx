import { useEffect, useRef } from 'react';
import bannerFlashSale from '../../assets/banner-flash-sale.avif';
import bannerBlackFriday from '../../assets/banner-black-friday.avif';
import { useDonHang } from '../../context/DonHangContext';
import { chuaKetThuc, useSuKienKM } from '../../data/khuyenmai/suKienKM';
import { anGoc, laFlashSale } from '../../utils/khuyenmai/nhanMau';
import BannerSieuSale from './BannerSieuSale';

const SIEU_SALE = { cuonToi: 'khuyen-mai', suKien: 'khuyen-mai', Ve: BannerSieuSale, alt: 'Siêu giảm giá mẫu website, ưu đãi đến 50%', width: 2400, height: 573 };
const FLASH_SALE = { cuonToi: 'flash-sale', src: bannerFlashSale, alt: 'Flash sale 24h, giảm lên đến 29%', width: 2400, height: 742 };
const BLACK_FRIDAY = { cuonToi: 'khuyen-mai', suKien: 'black-friday', src: bannerBlackFriday, alt: 'Black Friday, siêu sale giảm 50%', width: 2400, height: 750 };

const DUNG = 3;
const TRUOT = 0.7;

function DaiAnh({ cuonToi, suKien, src, Ve, alt, width, height, onChonSuKien, className = '' }) {
  const cuon = (e) => {
    e.preventDefault();
    if (suKien) onChonSuKien(suKien);
    document.getElementById(cuonToi)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <a href={`#${cuonToi}`} onClick={cuon} className={`group relative block ${className}`}>
      <span className="relative block overflow-hidden rounded-xl transition-[translate] duration-300 ease-out will-change-[translate] group-hover:-translate-y-1 lg:absolute lg:inset-0">
        {Ve ? (
          <Ve kieu="mauWebsite" className="block aspect-2400/640 h-auto w-full lg:absolute lg:inset-0 lg:h-full" />
        ) : (
          <img src={src} alt={alt} width={width} height={height} decoding="async" className="block aspect-2400/640 h-auto w-full object-cover lg:absolute lg:inset-0 lg:h-full" />
        )}
      </span>
    </a>
  );
}

const viTri = (k) => `transform:translateY(calc(-${k} * (var(--o) + 1rem)))`;
const taoKhungHinh = (n) => {
  const vong = n * (DUNG + TRUOT);
  const cacMoc = Array.from({ length: n }, (_, i) => {
    const a = ((i * (DUNG + TRUOT)) / vong) * 100;
    const b = ((i * (DUNG + TRUOT) + DUNG) / vong) * 100;
    return `${a.toFixed(3)}%{${viTri(i)}} ${b.toFixed(3)}%{${viTri(i)}}`;
  });
  return { vong, css: `${cacMoc.join(' ')} 100%{${viTri(n)}}` };
};

function BangNgang({ ds, onChonSuKien }) {
  const khung = useRef(null);
  const lanCham = useRef(0);
  const n = ds.length;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const hen = setInterval(() => {
      const k = khung.current;
      if (!k?.clientWidth || Date.now() - lanCham.current < DUNG * 1000) return;
      const buoc = k.children[1].offsetLeft - k.children[0].offsetLeft;
      let i = Math.round(k.scrollLeft / buoc);
      if (i >= n) {
        i -= n;
        k.scrollTo({ left: i * buoc, behavior: 'instant' });
      }
      k.scrollTo({ left: (i + 1) * buoc, behavior: 'smooth' });
    }, (DUNG + TRUOT) * 1000);
    return () => clearInterval(hen);
  }, [n]);

  const cham = () => {
    lanCham.current = Date.now();
  };
  return (
    <div ref={khung} onTouchStart={cham} onTouchEnd={cham} onWheel={cham} className="relative flex min-w-0 snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] lg:hidden">
      {[...ds, ...ds.slice(0, 2)].map((b, i) => (
        <DaiAnh key={i} {...b} onChonSuKien={onChonSuKien} className="w-full flex-none snap-start sm:w-[calc((100%-1rem)/2)]" />
      ))}
    </div>
  );
}

function UuDaiNhanh({ onChonSuKien }) {
  const { mauCoLuotBan } = useDonHang();
  const dai = mauCoLuotBan.some(laFlashSale) && !anGoc('flash-sale') ? FLASH_SALE : SIEU_SALE;
  const coSan = [SIEU_SALE, dai, BLACK_FRIDAY];

  const dsTuTao = useSuKienKM()
    .filter((s) => s.anh && chuaKetThuc(s))
    .map((s) => ({ cuonToi: 'khuyen-mai', suKien: s.id, src: s.anh, alt: `Banner sự kiện ${s.ten}`, width: 2400, height: 573 }));
  const tatCa = [...dsTuTao, ...coSan];
  const cuon = tatCa.length > 3;
  const { vong, css } = taoKhungHinh(tatCa.length);

  return (
    <>
      <BangNgang ds={tatCa} onChonSuKien={onChonSuKien} />

      {!cuon && (
        <div className="hidden gap-4 lg:grid lg:grid-rows-[minmax(0,1fr)_minmax(0,1.293fr)_minmax(0,1.313fr)]">
          {coSan.map((b, i) => (
            <DaiAnh key={i} {...b} onChonSuKien={onChonSuKien} />
          ))}
        </div>
      )}

      {cuon && (
        <div data-theo-doi className="khung-uu-dai relative hidden overflow-hidden lg:block" style={{ '--o': 'calc((100% - 2rem) / 3)' }}>
          <style>{`@keyframes bang-uu-dai{${css}} .bang-uu-dai{animation:bang-uu-dai ${vong}s ease-in-out infinite} @media (prefers-reduced-motion:reduce){.bang-uu-dai{animation:none}}`}</style>
          <div className="bang-uu-dai absolute inset-x-0 top-0 flex h-full flex-col gap-4">
            {[...tatCa, ...tatCa.slice(0, 3)].map((b, i) => (
              <DaiAnh key={i} {...b} onChonSuKien={onChonSuKien} className="h-(--o) flex-none" />
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export default UuDaiNhanh;
