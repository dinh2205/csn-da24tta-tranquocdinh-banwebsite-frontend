import bannerFlashSale from '../../assets/banner-flash-sale.webp';
import bannerKhuyenMai from '../../assets/banner-khuyen-mai.webp';
import bannerBlackFriday from '../../assets/banner-black-friday.webp';
import { useDonHang } from '../../context/DonHangContext';
import { anGoc, laFlashSale } from '../../utils/nhanMau';

// cuonToi: bấm vào thì cuộn tới khối đó ngay trên trang chủ; suKien: mở đúng tab ở khung sự kiện
const SIEU_SALE = { cuonToi: 'khuyen-mai', suKien: 'khuyen-mai', src: bannerKhuyenMai, alt: 'Siêu giảm giá mẫu website, ưu đãi đến 50%', width: 2400, height: 573 };
const FLASH_SALE = { cuonToi: 'flash-sale', src: bannerFlashSale, alt: 'Flash sale 24h, giảm lên đến 29%', width: 2400, height: 742 };
const BLACK_FRIDAY = { cuonToi: 'khuyen-mai', suKien: 'black-friday', src: bannerBlackFriday, alt: 'Black Friday, siêu sale giảm 50%, từ 20.11 đến 30.11', width: 2400, height: 750 };

// Máy tính: ảnh phủ kín ô (absolute để ảnh không đẩy cao cột), chiều cao ô do lưới bên dưới chia theo slider
function DaiAnh({ cuonToi, suKien, src, alt, width, height, onChonSuKien }) {
  const cuon = (e) => {
    e.preventDefault();
    if (suKien) onChonSuKien(suKien);
    document.getElementById(cuonToi)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    // Link đứng yên để nhận chuột, chỉ khung ảnh bên trong nhích lên: chuột ở sát mép không bị rơi ra ngoài nên không giật
    <a href={`#${cuonToi}`} onClick={cuon} className="group relative block">
      <span className="relative block overflow-hidden rounded-md shadow-md transition-[translate,box-shadow] duration-300 ease-out will-change-[translate] group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-black/40 lg:absolute lg:inset-0">
        <img src={src} alt={alt} width={width} height={height} loading="lazy" className="block h-auto w-full object-cover lg:absolute lg:inset-0 lg:h-full" />
      </span>
    </a>
  );
}

// 3 dải bên phải slider: Siêu sale 50% · Flash Sale · Black Friday. Chưa có mẫu Flash Sale thì dải giữa dùng ảnh Siêu sale
function UuDaiNhanh({ onChonSuKien }) {
  const { mauCoLuotBan } = useDonHang();
  // Flash Sale đang tạm ẩn (admin) thì dải giữa cũng dùng ảnh Siêu sale
  const dai = mauCoLuotBan.some(laFlashSale) && !anGoc('flash-sale') ? FLASH_SALE : SIEU_SALE;

  return (
    // Chiều cao 3 dải chia đúng theo tỉ lệ từng ảnh để hiện trọn ảnh, không cắt mất chữ.
    // Máy tính: xếp dọc, cao bằng slider. Máy tính bảng: một hàng, cột rộng theo tỉ lệ ảnh để 3 ảnh cao bằng nhau. Điện thoại: xếp dọc
    <div className="grid gap-3 sm:grid-cols-[4.19fr_3.24fr_3.19fr] lg:grid-cols-1 lg:grid-rows-[minmax(0,1fr)_minmax(0,1.293fr)_minmax(0,1.313fr)]">
      <DaiAnh {...SIEU_SALE} onChonSuKien={onChonSuKien} />
      <DaiAnh {...dai} onChonSuKien={onChonSuKien} />
      <DaiAnh {...BLACK_FRIDAY} onChonSuKien={onChonSuKien} />
    </div>
  );
}

export default UuDaiNhanh;
