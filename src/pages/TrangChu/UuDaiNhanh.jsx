import { Link } from 'react-router-dom';
import bannerFlashSale from '../../assets/banner-flash-sale.webp';
import bannerKhuyenMai from '../../assets/banner-khuyen-mai.webp';
import { useDonHang } from '../../context/DonHangContext';
import { laFlashSale } from '../../utils/nhanMau';

const SIEU_SALE = { to: '/mau-website?uudai=dacBiet', src: bannerKhuyenMai, alt: 'Siêu giảm giá mẫu website, ưu đãi đến 50%', width: 2400, height: 573 };
// cuonToi: bấm vào thì cuộn xuống khối Flash Sale ngay trên trang chủ
const FLASH_SALE = { cuonToi: 'flash-sale', src: bannerFlashSale, alt: 'Flash sale 24h, giảm lên đến 29%', width: 2400, height: 742 };

const KIEU_DAI = 'relative block overflow-hidden rounded-xl shadow-md transition hover:-translate-y-0.5 hover:shadow-lg';

// Máy tính: ảnh phủ kín ô (absolute để ảnh không đẩy cao cột), chiều cao ô do lưới bên dưới chia theo slider
function DaiAnh({ to, cuonToi, src, alt, width, height }) {
  const anh = <img src={src} alt={alt} width={width} height={height} loading="lazy" className="block h-auto w-full object-cover lg:absolute lg:inset-0 lg:h-full" />;

  if (cuonToi) {
    const cuon = (e) => {
      e.preventDefault();
      document.getElementById(cuonToi)?.scrollIntoView({ behavior: 'smooth' });
    };
    return (
      <a href={`#${cuonToi}`} onClick={cuon} className={KIEU_DAI}>
        {anh}
      </a>
    );
  }
  return (
    <Link to={to} className={KIEU_DAI}>
      {anh}
    </Link>
  );
}

// 3 dải bên phải slider: Siêu sale 50% · Flash Sale · Siêu sale 50%. Chưa có mẫu Flash Sale thì dải giữa dùng ảnh Siêu sale
function UuDaiNhanh() {
  const { mauCoLuotBan } = useDonHang();
  const dai = mauCoLuotBan.some(laFlashSale) ? FLASH_SALE : SIEU_SALE;

  return (
    // Ảnh Flash Sale cao hơn 2 ảnh kia nên dải giữa được chia nhiều chỗ hơn để không cắt mất chữ.
    // Máy tính: xếp dọc, cao bằng slider. Máy tính bảng: một hàng, cột rộng theo tỉ lệ ảnh để 3 ảnh cao bằng nhau. Điện thoại: xếp dọc
    <div className="grid gap-3 sm:grid-cols-[4.19fr_3.24fr_4.19fr] lg:grid-cols-1 lg:grid-rows-[minmax(0,1fr)_minmax(0,1.12fr)_minmax(0,1fr)]">
      <DaiAnh {...SIEU_SALE} />
      <DaiAnh {...dai} />
      <DaiAnh {...SIEU_SALE} />
    </div>
  );
}

export default UuDaiNhanh;
