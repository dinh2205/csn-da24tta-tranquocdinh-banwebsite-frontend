import { useEffect, useState } from 'react';
import NutChuyenBanner from '../../components/chung/NutChuyenBanner';
import { tatCaBannerDanhMuc } from './bannerDanhMuc';
import BannerGiangSinh from '../../components/giangsinh/BannerGiangSinh';
import BannerTet from '../../components/tet/BannerTet';
import { BAT_NOEL, BAT_TET } from '../../utils/ngayle/batTet';

const THOI_GIAN = 3000;
const SO_BANNER_LE = (BAT_NOEL ? 1 : 0) + (BAT_TET ? 1 : 0);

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
                {BAT_NOEL && (
                    <div aria-hidden={hienTai !== 0} className="w-full flex-none">
                        <BannerGiangSinh tiLe="aspect-2560/705" nhan="Mùa Giáng Sinh · Giảm đến 50%" giam={50} />
                    </div>
                )}
                {BAT_TET && (
                    <div aria-hidden={hienTai !== (BAT_NOEL ? 1 : 0)} className="w-full flex-none">
                        <BannerTet giam={50} />
                    </div>
                )}
                {tatCaBannerDanhMuc.map((b, i) => (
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
