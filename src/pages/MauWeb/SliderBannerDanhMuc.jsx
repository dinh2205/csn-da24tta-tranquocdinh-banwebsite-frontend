import { useEffect, useState } from 'react';
import NutChuyenBanner from '../../components/chung/NutChuyenBanner';
import { tatCaBannerDanhMuc } from './bannerDanhMuc';
import BannerGiangSinh from '../../components/giangsinh/BannerGiangSinh';

const THOI_GIAN = 3000; // 3 giây đổi banner

// Chọn "Tất cả": banner của mọi danh mục trượt ngang, tự chuyển mỗi 3 giây (rê chuột vẫn chạy), có nút trái / phải.
// Bấm nút thì đếm lại từ đầu để banner vừa chọn không bị đổi ngay
// onGiangSinh: banner Giáng Sinh (tự vẽ) đứng đầu slider, bấm để bật chế độ Giáng Sinh cho cả trang
function SliderBannerDanhMuc({ onGiangSinh }) {
    const [hienTai, setHienTai] = useState(0);
    const soBanner = tatCaBannerDanhMuc.length + 1;
    const chuyen = (buoc) => setHienTai((i) => (i + buoc + soBanner) % soBanner);

    useEffect(() => {
        if (soBanner < 2) return undefined;
        const hen = setTimeout(() => setHienTai((i) => (i + 1) % soBanner), THOI_GIAN);
        return () => clearTimeout(hen);
    }, [hienTai, soBanner]);

    return (
        <div className="relative overflow-hidden">
            <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${hienTai * 100}%)` }}>
                <button type="button" onClick={onGiangSinh} aria-hidden={hienTai !== 0} tabIndex={hienTai === 0 ? 0 : -1} aria-label="Bật chế độ Giáng Sinh" className="w-full flex-none cursor-pointer text-left">
                    <BannerGiangSinh tiLe="aspect-2560/705" nhan="Bấm để vào mùa Giáng Sinh 🎄" />
                </button>
                {tatCaBannerDanhMuc.map((b, i) => (
                    // Các banner cao lệch nhau vài px: cùng 1 khung tỉ lệ cho khỏi giật
                    <img
                        key={b.loai}
                        src={b.src}
                        alt={`Mẫu website ${b.ten}`}
                        aria-hidden={i + 1 !== hienTai}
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
