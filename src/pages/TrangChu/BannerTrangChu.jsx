import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import NutChuyenBanner from '../../components/chung/NutChuyenBanner';
import banner2 from '../../assets/banner-mau-website1.webp';
import banner3 from '../../assets/banner-mau-website2.avif';
import bannerQR from '../../assets/banner-thanh-toan-qr.avif';
import bannerMeo from '../../assets/banner-meo-lam-web.avif';

import BannerGiangSinhChinh from '../../components/giangsinh/BannerGiangSinhChinh';
import BannerTetChinh from '../../components/tet/BannerTetChinh';
import { useCheDoLe } from '../../utils/ngayle/cheDoNoel';
import { BAT_NOEL, BAT_TET } from '../../utils/ngayle/batTet';
import { chaoGiangSinh } from '../../utils/amthanh/amThanhGiangSinh';
import { MAU_NUT } from '../../data/mauNut';

const bannerList = [
    
    { giangSinh: true, src: 'giang-sinh', alt: 'Merry Christmas – mẫu web mùa Giáng Sinh' },
    { tet: true, src: 'tet', alt: 'Xuân Đinh Mùi 2027 – mẫu web đón Tết' },
    { src: banner3, alt: 'Hỗ trợ tận tâm, đồng hành cùng bạn', nut: { chu: 'Liên hệ ngay', den: '/ho-tro#lien-he', viTri: 'left-[7.4%] top-[60%]' } },
    { src: bannerMeo, alt: 'Góc mẹo làm web: video miễn phí về màu sắc, hình ảnh, chữ và tốc độ', nut: { chu: 'Xem mẹo ngay', den: '/ho-tro#meo-hay', viTri: 'right-[3%] bottom-[8%]', mau: 'bg-[#16a34a] text-white ring-4 ring-white/70 hover:bg-[#15803d]' } },
    { src: banner2, alt: 'Mẫu website tương thích trên mọi thiết bị' },
    { src: bannerQR, alt: 'Quét mã QR thanh toán nhanh, nhận mẫu website ngay' },
   



].filter((b) => (BAT_TET || !b.tet) && (BAT_NOEL || !b.giangSinh));
const ANH_DAU = bannerList.findIndex((b) => !b.giangSinh && !b.tet);

function NutTrenAnh({ nut, hien }) {
    const kieu = `absolute ${nut.viTri} inline-flex items-center gap-[0.6em] whitespace-nowrap rounded-full px-[1.7em] py-[0.7em] text-[clamp(0.75rem,1.7vw,1.5rem)] font-bold leading-none lg:text-[clamp(0.875rem,1.2vw,1.375rem)] transition active:scale-95 ${nut.mau ?? MAU_NUT.nutChinh}`;
    const noiDung = (
        <>
            {nut.chu}
            <svg viewBox="0 0 24 24" className="h-[1.1em] w-[1.1em]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
        </>
    );
    return (
        <Link to={nut.den} tabIndex={hien ? 0 : -1} className={kieu}>
            {noiDung}
        </Link>
    );
}

const THOI_GIAN = 5000;

function BannerTrangChu() {
    const le = useCheDoLe();
    const [hienTai, setHienTai] = useState(le === 'tet' ? 1 : 0);
    const [leCu, setLeCu] = useState(le);
    if (le !== leCu) {
        setLeCu(le);
        if (le) setHienTai(le === 'tet' ? 1 : 0);
    }
    const [dungLai, setDungLai] = useState(false);
    const chuyen = (buoc) => setHienTai((i) => (i + buoc + bannerList.length) % bannerList.length);

    useEffect(() => {
        if (dungLai) return;
        const hen = setTimeout(() => setHienTai((i) => (i + 1) % bannerList.length), THOI_GIAN);
        return () => clearTimeout(hen);
    }, [hienTai, dungLai]);

    return (
        <section
            className="relative overflow-hidden rounded-xl"
            onPointerEnter={(e) => e.pointerType === 'mouse' && setDungLai(true)}
            onPointerLeave={() => setDungLai(false)}
        >
            <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${hienTai * 100}%)` }}>
                {bannerList.map((b, i) => (
                    <div key={b.src} className={`relative w-full flex-none transition-[visibility] duration-700 ${i === hienTai ? 'visible' : 'invisible'}`} aria-hidden={i !== hienTai} data-ngoai={i === hienTai ? undefined : ''}>
                        {b.giangSinh ? (
                            <BannerGiangSinhChinh>
                                <Link
                                    to="/mau-website?uudai=giangSinh"
                                    onClick={() => chaoGiangSinh('noel')}
                                    tabIndex={i === hienTai ? 0 : -1}
                                    className="mt-[4%] inline-flex items-center gap-2 rounded-full bg-[#dc2626] px-[1.4em] py-[0.6em] font-bold text-white ring-4 ring-[#fde68a]/60 transition hover:bg-[#b91c1c] active:scale-95 text-[clamp(0.7rem,1.4vw,1.25rem)]"
                                >
                                    🎄 Vào mùa Giáng Sinh
                                </Link>
                            </BannerGiangSinhChinh>
                        ) : b.tet ? (
                            <BannerTetChinh>
                                <Link
                                    to="/mau-website?uudai=tet"
                                    onClick={() => chaoGiangSinh('tet')}
                                    tabIndex={i === hienTai ? 0 : -1}
                                    className="mt-[4%] inline-flex items-center rounded-full bg-[#b3121a] px-[1.6em] py-[0.6em] font-bold text-white transition hover:bg-[#8f0a10] active:scale-95 text-[clamp(0.7rem,1.4vw,1.25rem)]"
                                >
                                    Xem mẫu đón Tết
                                </Link>
                            </BannerTetChinh>
                        ) : (
                        <img
                            src={b.src}
                            alt={b.alt}
                            width={2000}
                            height={784}
                            fetchPriority={i === ANH_DAU ? 'high' : 'auto'}
                            loading={i === ANH_DAU || i === hienTai || i === (hienTai + 1) % bannerList.length ? 'eager' : 'lazy'}
                            decoding="async"
                            className="block aspect-255/100 h-auto w-full object-cover"
                        />
                        )}
                        {b.nut && <NutTrenAnh nut={b.nut} hien={i === hienTai} />}
                    </div>
                ))}
            </div>

            <NutChuyenBanner huong="trai" onClick={() => chuyen(-1)} />
            <NutChuyenBanner huong="phai" onClick={() => chuyen(1)} />

            <div className="absolute bottom-1.5 left-1/2 z-10 flex -translate-x-1/2 items-center rounded-full bg-black/35 px-1 sm:bottom-3">
                {bannerList.map((b, i) => (
                    <button key={b.src} type="button" onClick={() => setHienTai(i)} aria-label={`Xem banner ${i + 1}`} aria-current={i === hienTai} className="group/cham p-1 sm:p-1.5">
                        <span className={`block h-1.5 rounded-full transition-all duration-300 sm:h-2 ${i === hienTai ? 'w-5 bg-white sm:w-6' : 'w-1.5 bg-white/55 group-hover/cham:bg-white/90 sm:w-2'}`} />
                    </button>
                ))}
            </div>
        </section>
    );
}

export default BannerTrangChu;
