import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import BannerGiangSinh from '../../components/giangsinh/BannerGiangSinh';
import TuyetRoi from '../../components/giangsinh/TuyetRoi';
import BannerTet from '../../components/tet/BannerTet';
import canhXuan from '../../assets/tet/canh-xuan.svg';
import { LE_CUA_UU_DAI, useDauLe } from '../../utils/ngayle/cheDoNoel';
import { chaoGiangSinh, roiGiangSinh } from '../../utils/amthanh/amThanhGiangSinh';
import { docSuKien } from '../../data/khuyenmai/suKienKM';
import bannerFlashSale from '../../assets/banner-flash-sale.webp';
import bannerSieuSale from '../../assets/banner-mau-website.webp';
import bannerBlackFriday from '../../assets/banner-black-friday.webp';
import TabLinhVuc from './TabLinhVuc';
import BoLoc from './BoLoc';
import DanhSachMau from './DanhSachMau';
import { layBannerDanhMuc, tatCaBannerDanhMuc } from './bannerDanhMuc';
import SliderBannerDanhMuc from './SliderBannerDanhMuc';
import BannerSieuSale from '../TrangChu/BannerSieuSale';

const BANNER_UU_DAI = {
    dacBiet: { src: bannerSieuSale, ve: 'mauWebsite', alt: 'Siêu giảm giá mẫu website' },
    flashSale: { src: bannerFlashSale, alt: 'Flash sale 24h, giảm lên đến 29%' },
    blackFriday: { src: bannerBlackFriday, alt: 'Black Friday, siêu sale giảm 50%' },
};

function KhuLocMau({ loc }) {
    const le = LE_CUA_UU_DAI[loc.boLoc.uuDai] ?? '';
    useDauLe(le);
    useEffect(() => {
        if (le) chaoGiangSinh(le);
        return () => {
            if (le) roiGiangSinh();
        };
    }, [le]);
    const uuDai = loc.boLoc.uuDai;
    const skDangLoc = docSuKien().find((k) => k.id === uuDai && k.anh);
    const bannerUuDai = BANNER_UU_DAI[uuDai] ?? (skDangLoc ? { src: skDangLoc.anh, alt: `Banner sự kiện ${skDangLoc.ten}` } : undefined);
    const bannerLoai = bannerUuDai?.src ?? (loc.loai ? layBannerDanhMuc(loc.loai) : null);
    const coBanner = Boolean(bannerUuDai) || (loc.loai ? Boolean(bannerLoai) : tatCaBannerDanhMuc.length > 0);
    const [anLocThuong, setAnLoc] = useState(() => {
        try {
            return localStorage.getItem('wd_an_bo_loc') === '1';
        } catch {
            return false;
        }
    });
    const [moLocLe, setMoLocLe] = useState(false);
    const [leCu, setLeCu] = useState(le);
    if (le !== leCu) {
        setLeCu(le);
        setMoLocLe(false);
    }
    const anLoc = le ? !moLocLe : anLocThuong;
    const doiAnLoc = (an) => {
        if (le) return setMoLocLe(!an);
        setAnLoc(an);
        try {
            localStorage.setItem('wd_an_bo_loc', an ? '1' : '0');
        } catch {
        }
    };

    const khungLoc = useRef(null);
    const viTriTruoc = useRef(null);
    const nhoViTri = () => {
        viTriTruoc.current = khungLoc.current?.getBoundingClientRect().top ?? null;
    };
    const daXemBanner = useRef(new Set([uuDai]));
    const cuonLenDau = useRef(false);
    const doiBoLoc = (moi) => {
        const leMoi = LE_CUA_UU_DAI[moi.uuDai];
        if (leMoi && leMoi !== le) chaoGiangSinh(leMoi);
        if (moi.uuDai !== uuDai && (BANNER_UU_DAI[moi.uuDai] || bannerUuDai)) {
            if (BANNER_UU_DAI[moi.uuDai] && !daXemBanner.current.has(moi.uuDai)) {
                daXemBanner.current.add(moi.uuDai);
                cuonLenDau.current = true;
            } else nhoViTri();
        }
        loc.setBoLoc(moi);
    };
    useLayoutEffect(() => {
        if (cuonLenDau.current) {
            cuonLenDau.current = false;
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        if (viTriTruoc.current == null || !khungLoc.current) return;
        window.scrollBy(0, khungLoc.current.getBoundingClientRect().top - viTriTruoc.current);
        viTriTruoc.current = null;
    }, [loc.loai, uuDai]);

    return (
        <section className={`overflow-x-clip bg-[#ebedf4] ${le ? 'giang-sinh' : ''} ${le === 'tet' ? 'trang-tet' : ''}`}>
            {le && <TuyetRoi />}
            {le === 'tet' && (
                <BannerTet giam={50}>
                    <span className="mt-[2%] flex flex-wrap items-center justify-center gap-2 text-[clamp(0.6rem,1.1vw,1rem)] max-md:hidden">
                        <span className="rounded-full bg-[#7d070c] px-[1.2em] py-[0.5em] font-bold text-[#fff07a]">20 mẫu đón xuân</span>
                        <span className="rounded-full bg-[#7d070c] px-[1.2em] py-[0.5em] font-bold text-[#fff07a]">Ưu đãi đến hết 14/02</span>
                    </span>
                </BannerTet>
            )}
            {le === 'noel' && (
                <BannerGiangSinh tiLe="aspect-2560/705" nhan="Mùa Giáng Sinh · Mẫu web đón lễ hội" giam={50}>
                    <span className="mt-[2%] flex flex-wrap items-center justify-center gap-2 text-[clamp(0.65rem,1.1vw,1rem)]">
                        <span className="rounded-full bg-[#15803d] px-[1.2em] py-[0.5em] font-bold text-white ring-2 ring-white/60">🎁 20 mẫu đón lễ hội</span>
                        <span className="rounded-full bg-white/20 px-[1.2em] py-[0.5em] font-bold text-white ring-2 ring-white/50">🎄 Ưu đãi đến hết 26/12</span>
                    </span>
                </BannerGiangSinh>
            )}
            {!le && coBanner && (
                <div className="relative">
                    {bannerUuDai?.ve ? <BannerSieuSale kieu={bannerUuDai.ve} className={`block h-auto w-full ${skDangLoc ? 'aspect-2400/573' : 'aspect-2560/705'}`} /> : bannerLoai ? <img src={bannerLoai} alt={bannerUuDai?.alt ?? ''} className={`block h-auto w-full object-cover ${skDangLoc ? 'aspect-2400/573' : 'aspect-2560/705'}`} /> : <SliderBannerDanhMuc onGiangSinh={() => doiBoLoc({ ...loc.boLoc, uuDai: 'giangSinh' })} />}
                </div>
            )}

            <div className={`mx-auto max-w-trang px-4 pb-8 sm:px-6 lg:pb-0 ${coBanner || le ? 'pt-0' : 'pt-8'}`}>
                <TabLinhVuc nganh={loc.boLoc.nganh} onChon={(id) => loc.setBoLoc({ ...loc.boLoc, nganh: id })} />

                <div ref={khungLoc} className={`mt-6 grid gap-8 ${anLoc ? '' : 'lg:grid-cols-[250px_1fr]'}`}>
                    <div className={anLoc ? 'lg:hidden' : 'contents'}>
                    <BoLoc
                        onAn={() => doiAnLoc(true)}
                        boLoc={loc.boLoc}
                        setBoLoc={doiBoLoc}
                        loai={loc.loai}
                        onChonLoai={(id) => {
                            nhoViTri();
                            loc.doiThamSo('loai', id);
                        }}
                        onXoa={loc.xoaTatCa}
                        hien={loc.moBoLoc}
                        kiemTraUuDai={loc.kiemTraUuDai}
                        dsMau={loc.dsMau}
                    />
                    </div>

                    <DanhSachMau
                        ketQua={loc.ketQua}
                        uuDai={loc.boLoc.uuDai}
                        onBoUuDai={() => loc.setBoLoc({ ...loc.boLoc, uuDai: '' })}
                        tuKhoa={loc.tuKhoa}
                        onXoaTuKhoa={() => loc.doiThamSo('tim', '')}
                        sapXep={loc.sapXep}
                        setSapXep={loc.setSapXep}
                        soLocDangBat={loc.soLocDangBat}
                        onBatTatBoLoc={() => loc.setMoBoLoc(!loc.moBoLoc)}
                        onXoaTatCa={loc.xoaTatCa}
                        dsMau={loc.dsMau}
                        soDaMua={loc.soDaMua}
                        anLoc={anLoc}
                        onHienLoc={() => doiAnLoc(false)}
                        trang={loc.trang}
                        setTrang={loc.setTrang}
                    />
                </div>
            </div>
            {le === 'tet' && <img src={canhXuan} alt="" loading="lazy" className="pointer-events-none block h-36 w-full select-none object-cover object-[left_bottom] sm:h-auto" />}
        </section>
    );
}

export default KhuLocMau;
