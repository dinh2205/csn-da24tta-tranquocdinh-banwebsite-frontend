import { useEffect, useState } from 'react';
import NutChuyenBanner from '../../components/chung/NutChuyenBanner';
import { tatCaBannerDanhMuc } from './bannerDanhMuc';
import BannerGiangSinh from '../../components/giangsinh/BannerGiangSinh';
import BannerTet from '../../components/tet/BannerTet';
import { BAT_TET } from '../../utils/batTet';

const THOI_GIAN = 3000; // 3 giây đổi banner
const SO_BANNER_LE = BAT_TET ? 2 : 1; // Giáng Sinh + Tết

// Chọn "Tất cả": banner của mọi danh mục trượt ngang, tự chuyển mỗi 3 giây (rê chuột vẫn chạy), có nút trái / phải.
// Bấm nút thì đếm lại từ đầu để banner vừa chọn không bị đổi ngay
// Banner Giáng Sinh và banner Tết (tự vẽ) đứng đầu slider, chỉ để trang trí
function SliderBannerDanhMuc() {
    const [hienTai, setHienTai] = useState(0);
    const soBanner = tatCaBannerDanhMuc.length + SO_BANNER_LE;
    const chuyen = (buoc) => setHienTai((i) => (i + buoc + soBanner) % soBanner);

    useEffect(() => {
        if (soBanner < 2) return undefined;
        const hen = setTimeout(() => setHienTai((i) => (i + 1) % soBanner), THOI_GIAN);
        return () => clearTimeout(hen);
    }, [hienTai, soBanner]);

    return (
        <div className="relative overflow-hidden">
            <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${hienTai * 100}%)` }}>
                {/* Banner Giáng Sinh chỉ để trang trí (không bấm): bật / tắt Noel dùng công tắc cạnh logo */}
                <div aria-hidden={hienTai !== 0} className="w-full flex-none">
                    <BannerGiangSinh tiLe="aspect-2560/705" nhan="Mùa Giáng Sinh · Giảm đến 50%" giam={50} />
                </div>
                {BAT_TET && (
                    <div aria-hidden={hienTai !== 1} className="w-full flex-none">
                        <BannerTet giam={50} />
                    </div>
                )}
                {tatCaBannerDanhMuc.map((b, i) => (
                    // Các banner cao lệch nhau vài px: cùng 1 khung tỉ lệ cho khỏi giật
                    <img
                        key={b.loai}
                        src={b.src}
                        alt={`Mẫu website ${b.ten}`}
                        aria-hidden={i + SO_BANNER_LE !== hienTai}
                        className="block aspect-2560/705 w-full flex-none object-cover"
                    />
                ))}
            </div>
            <NutChuyenBanner huong="trai" onClick={() => chuyen(-1)} />
            <NutChuyenBanner huong="phai" onClick={() => chuyen(1)} />
        </div>
    );
}

export default SliderBannerDanhMuc;
