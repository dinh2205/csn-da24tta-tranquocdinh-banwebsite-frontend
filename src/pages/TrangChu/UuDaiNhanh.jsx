import { useEffect, useRef } from 'react';
import bannerFlashSale from '../../assets/banner-flash-sale.webp';
import bannerKhuyenMai from '../../assets/banner-khuyen-mai.webp';
import bannerBlackFriday from '../../assets/banner-black-friday.webp';
import { useDonHang } from '../../context/DonHangContext';
import { chuaKetThuc, useSuKienKM } from '../../data/suKienKM';
import { anGoc, laFlashSale } from '../../utils/nhanMau';

// cuonToi: bấm vào thì cuộn tới khối đó ngay trên trang chủ; suKien: mở đúng tab ở khung sự kiện
const SIEU_SALE = { cuonToi: 'khuyen-mai', suKien: 'khuyen-mai', src: bannerKhuyenMai, alt: 'Siêu giảm giá mẫu website, ưu đãi đến 50%', width: 2400, height: 573 };
const FLASH_SALE = { cuonToi: 'flash-sale', src: bannerFlashSale, alt: 'Flash sale 24h, giảm lên đến 29%', width: 2400, height: 742 };
const BLACK_FRIDAY = { cuonToi: 'khuyen-mai', suKien: 'black-friday', src: bannerBlackFriday, alt: 'Black Friday, siêu sale giảm 50%', width: 2400, height: 750 };

const DUNG = 3; // giây đứng yên mỗi banner
const TRUOT = 0.7; // giây trượt lên banner kế

// Màn nhỏ: mọi ảnh cùng 1 tỉ lệ cho băng ngang đều nhau. Máy tính: ảnh phủ kín ô (absolute để ảnh không đẩy cao cột), chiều cao ô do lưới / băng cuộn chia
function DaiAnh({ cuonToi, suKien, src, alt, width, height, onChonSuKien, className = '' }) {
  const cuon = (e) => {
    e.preventDefault();
    if (suKien) onChonSuKien(suKien);
    document.getElementById(cuonToi)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    // Link đứng yên để nhận chuột, chỉ khung ảnh bên trong nhích lên: chuột ở sát mép không bị rơi ra ngoài nên không giật
    <a href={`#${cuonToi}`} onClick={cuon} className={`group relative block ${className}`}>
      <span className="relative block overflow-hidden rounded-xl transition-[translate] duration-300 ease-out will-change-[translate] group-hover:-translate-y-1 lg:absolute lg:inset-0">
        <img src={src} alt={alt} width={width} height={height} decoding="async" className="block aspect-2400/640 h-auto w-full object-cover lg:absolute lg:inset-0 lg:h-full" />
      </span>
    </a>
  );
}

// Khung hình CSS cho băng cuộn: banner thứ i đứng yên DUNG giây ở vị trí -i, rồi trượt TRUOT giây lên vị trí -(i+1).
// Hết vòng ở vị trí -n (đang hiện 3 bản sao đầu, giống hệt vị trí 0) nên lặp lại liền mạch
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

// Máy tính bảng / điện thoại: băng ngang tự trượt từng banner (máy tính bảng thấy 2, điện thoại thấy 1), vẫn vuốt tay được.
// Cuối băng có 2 bản sao banner đầu: trượt tới đó thì lặng lẽ nhảy về đầu nên vòng lặp liền mạch
function BangNgang({ ds, onChonSuKien }) {
  const khung = useRef(null);
  const lanCham = useRef(0);
  const n = ds.length;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const hen = setInterval(() => {
      const k = khung.current;
      // Đang ẩn (máy tính) hoặc khách vừa chạm / vuốt thì chưa trượt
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

// Dải ưu đãi bên phải slider: Siêu sale · Flash Sale · Black Friday + sự kiện admin tạo (chưa kết thúc, không tạm ẩn, có banner).
// Máy tính: luôn thấy 3 ô; hơn 3 banner thì băng tự cuộn lên từng ô bằng CSS animation, chạy liên tục kể cả khi rê chuột (không dừng, không chạy lại từ đầu).
// Máy tính bảng / điện thoại: băng ngang tự trượt đủ mọi banner (BangNgang)
function UuDaiNhanh({ onChonSuKien }) {
  const { mauCoLuotBan } = useDonHang();
  // Flash Sale đang tạm ẩn (admin) thì dải giữa cũng dùng ảnh Siêu sale
  const dai = mauCoLuotBan.some(laFlashSale) && !anGoc('flash-sale') ? FLASH_SALE : SIEU_SALE;
  const coSan = [SIEU_SALE, dai, BLACK_FRIDAY];

  const dsTuTao = useSuKienKM()
    .filter((s) => s.anh && chuaKetThuc(s))
    .map((s) => ({ cuonToi: 'khuyen-mai', suKien: s.id, src: s.anh, alt: `Banner sự kiện ${s.ten}`, width: 2400, height: 573 }));
  // Sự kiện tự tạo lên đầu băng
  const tatCa = [...dsTuTao, ...coSan];
  const cuon = tatCa.length > 3;
  const { vong, css } = taoKhungHinh(tatCa.length);

  return (
    <>
      <BangNgang ds={tatCa} onChonSuKien={onChonSuKien} />

      {/* Máy tính khi chỉ có 3 banner: 3 ô đứng yên */}
      {!cuon && (
        <div className="hidden gap-4 lg:grid lg:grid-rows-[minmax(0,1fr)_minmax(0,1.293fr)_minmax(0,1.313fr)]">
          {coSan.map((b, i) => (
            <DaiAnh key={i} {...b} onChonSuKien={onChonSuKien} />
          ))}
        </div>
      )}

      {/* Máy tính, hơn 3 banner: băng dọc tự cuộn lên, mỗi ô cao 1/3 cột (trừ khe) */}
      {cuon && (
        <div className="khung-uu-dai relative hidden overflow-hidden lg:block" style={{ '--o': 'calc((100% - 2rem) / 3)' }}>
          <style>{`@keyframes bang-uu-dai{${css}} .bang-uu-dai{animation:bang-uu-dai ${vong}s ease-in-out infinite} @media (prefers-reduced-motion:reduce){.bang-uu-dai{animation:none}}`}</style>
          <div className="bang-uu-dai absolute inset-x-0 top-0 flex h-full flex-col gap-4">
            {/* Thêm 3 bản sao ở cuối để vòng lặp liền mạch */}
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
