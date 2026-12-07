import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import BannerGiangSinh from '../../components/giangsinh/BannerGiangSinh';
import TuyetRoi from '../../components/giangsinh/TuyetRoi';
import { datCheDoNoel, useCheDoNoel, useDauGiangSinh } from '../../utils/cheDoNoel';
import { chaoGiangSinh, daTatTieng, datTatTieng, dungAmThanh, roiGiangSinh } from '../../utils/amThanhGiangSinh';
import { MAU_GIANG_SINH } from '../../data/suKienCoSan';
import { docSuKien } from '../../data/suKienKM';
import bannerFlashSale from '../../assets/banner-flash-sale.webp';
import bannerSieuSale from '../../assets/banner-mau-website.webp';
import bannerBlackFriday from '../../assets/banner-black-friday.webp';
import TabLinhVuc from './TabLinhVuc';
import BoLoc from './BoLoc';
import DanhSachMau from './DanhSachMau';
import { layBannerDanhMuc, tatCaBannerDanhMuc } from './bannerDanhMuc';
import SliderBannerDanhMuc from './SliderBannerDanhMuc';

// Ưu đãi có banner riêng: chọn ưu đãi nào thì đầu trang hiện banner của ưu đãi đó
const BANNER_UU_DAI = {
    dacBiet: { src: bannerSieuSale, alt: 'Siêu giảm giá mẫu website' },
    flashSale: { src: bannerFlashSale, alt: 'Flash sale 24h, giảm lên đến 29%' },
    blackFriday: { src: bannerBlackFriday, alt: 'Black Friday, siêu sale giảm 50%' },
};

// 3–5. KHU LỌC MẪU: tab lĩnh vực + bộ lọc + danh sách.
// loc: kết quả useLocMau() do trang cha (MauWeb.jsx) truyền xuống
function KhuLocMau({ loc }) {
    // CHẾ ĐỘ GIÁNG SINH (?giang-sinh=1, bật từ banner Giáng Sinh ở trang chủ / slider): banner Giáng Sinh, tuyết rơi,
    // nền + thẻ mẫu đổi tông đỏ – xanh thông (index.css .giang-sinh), nút nghe lại tiếng ông già Noel / tắt chế độ
    const [thamSo, setThamSo] = useSearchParams();
    // Bật bằng ?giang-sinh=1 (banner) hoặc chọn ưu đãi "Giáng Sinh" ở bộ lọc
    // hoặc đang bật chế độ Noel chung (công tắc cạnh logo ở đầu trang)
    const noel = useCheDoNoel();
    // locGS: đang LỌC mẫu Giáng Sinh (bấm banner / chọn ưu đãi). Chế độ Noel chung chỉ đổi giao diện + nhạc, bộ lọc vẫn chọn bình thường
    const locGS = thamSo.get('giang-sinh') === '1' || loc.boLoc.uuDai === 'giangSinh';
    const giangSinh = noel || locGS;
    useDauGiangSinh(giangSinh);
    // LIÊN KẾT công tắc Noel (cạnh logo) với ưu đãi "Giáng Sinh" ở bộ lọc:
    // chọn Giáng Sinh → công tắc tự bật; tắt công tắc → bỏ chọn Giáng Sinh; bỏ chọn Giáng Sinh → tắt công tắc nếu do bộ lọc bật
    const truoc = useRef({ noel: false, locGS: false });
    const tuBat = useRef(false);
    useEffect(() => {
        const t = truoc.current;
        truoc.current = { noel, locGS };
        if (locGS && !t.locGS && !noel) {
            tuBat.current = true;
            datCheDoNoel(true);
        } else if (locGS && t.noel && !noel) {
            tuBat.current = false;
            if (loc.boLoc.uuDai === 'giangSinh') loc.setBoLoc({ ...loc.boLoc, uuDai: '' });
            if (thamSo.get('giang-sinh') === '1') {
                const bo = new URLSearchParams(thamSo);
                bo.delete('giang-sinh');
                setThamSo(bo, { replace: true });
            }
        } else if (!locGS && t.locGS && tuBat.current) {
            tuBat.current = false;
            datCheDoNoel(false);
        }
    }, [noel, locGS, loc, thamSo, setThamSo]);
    // Đổi luôn thanh đầu trang (Header, nằm ngoài trang này) sang tông Giáng Sinh: gắn lớp lên <body>, rời trang / tắt thì gỡ
    useEffect(() => {
        // Quay lại trang này ở chế độ Giáng Sinh (vd từ trang chi tiết): nhạc tiếp tục chạy
        if (giangSinh) chaoGiangSinh();
        // Thoát chế độ Giáng Sinh (tắt, chọn ưu đãi khác, rời trang): gỡ lớp + DỪNG âm thanh ông già Noel đang phát
        return () => {
            if (giangSinh) roiGiangSinh();
        };
    }, [giangSinh]);
    // Nút loa: tắt / bật nhạc Jingle Bells (nhớ trên máy)
    const [tatTieng, setTatTieng] = useState(daTatTieng);
    const doiTieng = () => {
        const moi = !tatTieng;
        setTatTieng(moi);
        datTatTieng(moi);
        if (moi) dungAmThanh();
        else chaoGiangSinh();
    };
    const datGiangSinh = (bat) => {
        const moi = new URLSearchParams(thamSo);
        if (bat) moi.set('giang-sinh', '1');
        else moi.delete('giang-sinh');
        setThamSo(moi, { replace: true });
        if (bat) chaoGiangSinh();
        else {
            datCheDoNoel(false);
            dungAmThanh();
            if (loc.boLoc.uuDai === 'giangSinh') loc.setBoLoc({ ...loc.boLoc, uuDai: '' });
        }
    };
    // Đang lọc Siêu sale hoặc Flash sale: banner của sự kiện đó, không phụ thuộc danh mục.
    // Không thì: đang chọn 1 danh mục → banner của danh mục đó (có thể chưa có); "Tất cả" → slider mọi banner
    const uuDai = loc.boLoc.uuDai;
    // Sự kiện có sẵn / admin tạo (vd 20/11, uuDai = id sự kiện): dùng banner của chính sự kiện đó
    const skDangLoc = docSuKien().find((k) => k.id === uuDai && k.anh);
    const bannerUuDai = BANNER_UU_DAI[uuDai] ?? (skDangLoc ? { src: skDangLoc.anh, alt: `Banner sự kiện ${skDangLoc.ten}` } : undefined);
    const bannerLoai = bannerUuDai?.src ?? (loc.loai ? layBannerDanhMuc(loc.loai) : null);
    const coBanner = Boolean(bannerUuDai) || (loc.loai ? Boolean(bannerLoai) : tatCaBannerDanhMuc.length > 0);
    // Banner Giáng Sinh lớn: khi đang lọc Giáng Sinh, hoặc chế độ Noel mà chưa chọn ưu đãi / sự kiện nào có banner riêng.
    // Chọn ưu đãi khác (Black Friday, 20/11...) thì hiện banner của ưu đãi đó như bình thường
    const bannerGS = locGS || (giangSinh && !bannerUuDai);

    // Chọn bộ lọc thì trang đứng yên, không bị kéo lên đầu.
    // Đổi danh mục / bật tắt ưu đãi có banner làm banner phía trên đổi chiều cao → bù lại độ cuộn để khung lọc giữ nguyên chỗ trên màn hình
    // Ẩn bộ lọc (máy tính): danh sách rộng ra 4 mẫu / hàng. Nhớ lựa chọn trên trình duyệt này
    const [anLoc, setAnLoc] = useState(() => {
        try {
            return localStorage.getItem('wd_an_bo_loc') === '1';
        } catch {
            return false;
        }
    });
    const doiAnLoc = (an) => {
        setAnLoc(an);
        try {
            localStorage.setItem('wd_an_bo_loc', an ? '1' : '0');
        } catch {
            /* bỏ qua */
        }
    };

    const khungLoc = useRef(null);
    const viTriTruoc = useRef(null);
    const nhoViTri = () => {
        viTriTruoc.current = khungLoc.current?.getBoundingClientRect().top ?? null;
    };
    // Lần ĐẦU bật từng ưu đãi có banner trong mỗi lần vào trang: cuộn lên đầu trang để thấy banner.
    // Các lần bật / tắt sau đứng yên như bộ lọc khác. Vào lại trang Mẫu website (component mới) thì tính lại từ đầu.
    // Mở trang đã sẵn ưu đãi đó (vd nút "Săn sale ngay" ở trang chủ) thì coi như đã thấy banner
    const daXemBanner = useRef(new Set([uuDai]));
    const cuonLenDau = useRef(false);
    // Đổi bộ lọc: bật / tắt ưu đãi có banner thì nhớ vị trí trước khi banner đổi (hoặc đánh dấu cuộn lên đầu nếu là lần đầu bật)
    const doiBoLoc = (moi) => {
        // Chọn ưu đãi Giáng Sinh: phát lời chào ông già Noel (đang trong lượt bấm nên trình duyệt cho phát)
        if (moi.uuDai === 'giangSinh' && !giangSinh) chaoGiangSinh();
        // Bỏ chọn Giáng Sinh khi đang bật bằng đường link thì tắt luôn chế độ
        if (locGS && moi.uuDai !== 'giangSinh' && thamSo.get('giang-sinh') === '1') {
            const bo = new URLSearchParams(thamSo);
            bo.delete('giang-sinh');
            setThamSo(bo, { replace: true });
        }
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
        <section className={`overflow-x-clip bg-[#ebedf4] ${giangSinh ? 'giang-sinh' : ''}`}>
            {giangSinh && <TuyetRoi />}
            {/* NÚT LOA nổi góc dưới trái: bật / tắt nhạc Jingle Bells */}
            {giangSinh && !noel && (
                <button
                    type="button"
                    onClick={doiTieng}
                    aria-pressed={!tatTieng}
                    aria-label={tatTieng ? 'Bật nhạc Giáng Sinh' : 'Tắt nhạc Giáng Sinh'}
                    title={tatTieng ? 'Bật nhạc' : 'Tắt nhạc'}
                    className="fixed bottom-5 left-5 z-[60] flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg ring-2 ring-white/70 transition hover:scale-105"
                    style={{ background: tatTieng ? '#64748b' : '#dc2626' }}
                >
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M11 5 6 9H2v6h4l5 4V5Z" fill="currentColor" />
                        {tatTieng ? <path d="m23 9-6 6M17 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />}
                    </svg>
                </button>
            )}
            {bannerGS && (
                <BannerGiangSinh tiLe="aspect-2560/705" nhan="Mùa Giáng Sinh · Mẫu web đón lễ hội" giam={50}>
                    <span className="mt-[2%] flex flex-wrap items-center justify-center gap-2 text-[clamp(0.65rem,1.1vw,1rem)]">
                        {/* 2 nhãn thông tin (không bấm): bật / tắt Noel dùng công tắc cạnh logo, tắt nhạc dùng nút loa */}
                        <span className="rounded-full bg-[#15803d] px-[1.2em] py-[0.5em] font-bold text-white ring-2 ring-white/60">🎁 20 mẫu đón lễ hội</span>
                        <span className="rounded-full bg-white/20 px-[1.2em] py-[0.5em] font-bold text-white ring-2 ring-white/50">🎄 Ưu đãi đến hết 26/12</span>
                    </span>
                </BannerGiangSinh>
            )}
            {/* Banner tràn hết bề ngang màn hình: danh mục đang chọn hoặc ưu đãi có banner (cùng 1 khung cao như nhau), "Tất cả" thì slider mọi danh mục.
                Ô tìm kiếm nằm trên thanh menu (Header), gõ tới đâu lọc danh sách tới đó */}
            {!bannerGS && coBanner && (
                <div className="relative">
                    {bannerLoai ? <img src={bannerLoai} alt={bannerUuDai?.alt ?? ''} className={`block h-auto w-full object-cover ${skDangLoc ? 'aspect-2400/573' : 'aspect-2560/705'}`} /> : <SliderBannerDanhMuc onGiangSinh={() => datGiangSinh(true)} />}
                </div>
            )}

            <div className={`mx-auto max-w-trang px-4 pb-8 sm:px-6 lg:pb-0 ${coBanner || bannerGS ? 'pt-0' : 'pt-8'}`}>
                {/* Có banner thì dải lĩnh vực nằm sát ngay dưới banner, không chừa khoảng trống */}
                {/* 3. TAB LĨNH VỰC */}
                <TabLinhVuc nganh={loc.boLoc.nganh} onChon={(id) => loc.setBoLoc({ ...loc.boLoc, nganh: id })} />

                <div ref={khungLoc} className={`mt-6 grid gap-8 ${anLoc ? '' : 'lg:grid-cols-[250px_1fr]'}`}>
                    {/* 4. BỘ LỌC */}
                    {/* Ẩn bộ lọc chỉ có tác dụng trên máy tính; điện thoại vẫn mở bằng nút "Bộ lọc" */}
                    <div className={anLoc ? 'lg:hidden' : 'contents'}>
                    <BoLoc
                        onAn={() => doiAnLoc(true)}
                        // Đang chế độ Giáng Sinh (kể cả bật bằng link) thì ô ưu đãi Giáng Sinh hiện là đang chọn
                        boLoc={locGS ? { ...loc.boLoc, uuDai: 'giangSinh' } : loc.boLoc}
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

                    {/* 5. DANH SÁCH MẪU */}
                    <DanhSachMau
                        // Chế độ Giáng Sinh: chỉ 20 mẫu của sự kiện Giáng Sinh (giảm 20–50%)
                        ketQua={locGS ? loc.ketQua.filter((m) => MAU_GIANG_SINH.includes(m.id)) : loc.ketQua}
                        uuDai={loc.boLoc.uuDai}
                        // Nhãn Khuyến mãi / Mẫu mới: chỉ bỏ lọc ưu đãi, trang đứng yên (không đổi banner)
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
        </section>
    );
}

export default KhuLocMau;
