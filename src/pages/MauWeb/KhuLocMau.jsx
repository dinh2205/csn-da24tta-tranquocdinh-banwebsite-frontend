import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import BannerGiangSinh from '../../components/giangsinh/BannerGiangSinh';
import TuyetRoi from '../../components/giangsinh/TuyetRoi';
import BannerTet from '../../components/tet/BannerTet';
import canhXuan from '../../assets/tet/canh-xuan.svg';
import { LE_CUA_UU_DAI, useDauLe } from '../../utils/cheDoNoel';
import { chaoGiangSinh, roiGiangSinh } from '../../utils/amThanhGiangSinh';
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
    // CHẾ ĐỘ GIÁNG SINH = đang chọn ưu đãi Giáng Sinh, luôn đi cùng công tắc Noel cạnh logo (useLocMau.js):
    // banner Giáng Sinh, tuyết rơi, 20 mẫu Giáng Sinh, nền + thẻ mẫu tông đỏ – xanh thông (index.css .giang-sinh)
    // CHẾ ĐỘ TẾT (ưu đãi Tết ⇔ công tắc Tết): cùng bố cục, banner dê vàng + hoa mai, cánh hoa rơi, tông đỏ – vàng (thêm lớp .trang-tet)
    const le = LE_CUA_UU_DAI[loc.boLoc.uuDai] ?? '';
    useDauLe(le);
    // Đổi luôn thanh đầu trang (Header, nằm ngoài trang này) sang tông Giáng Sinh: gắn lớp lên <body>, rời trang / tắt thì gỡ
    useEffect(() => {
        // Quay lại trang này ở chế độ Giáng Sinh (vd từ trang chi tiết): nhạc tiếp tục chạy
        if (le) chaoGiangSinh(le);
        // Thoát chế độ Giáng Sinh (tắt, chọn ưu đãi khác, rời trang): gỡ lớp + DỪNG âm thanh ông già Noel đang phát
        return () => {
            if (le) roiGiangSinh();
        };
    }, [le]);
    // Đang lọc Siêu sale hoặc Flash sale: banner của sự kiện đó, không phụ thuộc danh mục.
    // Không thì: đang chọn 1 danh mục → banner của danh mục đó (có thể chưa có); "Tất cả" → slider mọi banner
    const uuDai = loc.boLoc.uuDai;
    // Sự kiện có sẵn / admin tạo (vd 20/11, uuDai = id sự kiện): dùng banner của chính sự kiện đó
    const skDangLoc = docSuKien().find((k) => k.id === uuDai && k.anh);
    const bannerUuDai = BANNER_UU_DAI[uuDai] ?? (skDangLoc ? { src: skDangLoc.anh, alt: `Banner sự kiện ${skDangLoc.ten}` } : undefined);
    const bannerLoai = bannerUuDai?.src ?? (loc.loai ? layBannerDanhMuc(loc.loai) : null);
    const coBanner = Boolean(bannerUuDai) || (loc.loai ? Boolean(bannerLoai) : tatCaBannerDanhMuc.length > 0);
    // Chọn bộ lọc thì trang đứng yên, không bị kéo lên đầu.
    // Đổi danh mục / bật tắt ưu đãi có banner làm banner phía trên đổi chiều cao → bù lại độ cuộn để khung lọc giữ nguyên chỗ trên màn hình
    // Ẩn bộ lọc (máy tính): danh sách rộng ra 4 mẫu / hàng. Nhớ lựa chọn trên trình duyệt này
    const [anLocThuong, setAnLoc] = useState(() => {
        try {
            return localStorage.getItem('wd_an_bo_loc') === '1';
        } catch {
            return false;
        }
    });
    // Bật Noel / Tết: bộ lọc tự thu lại (4 mẫu / hàng), khách vẫn mở ra được. Không ghi đè lựa chọn đã nhớ,
    // tắt đi thì bộ lọc trở về như trước; bật lại thì thu lại từ đầu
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
        // Chọn ưu đãi Giáng Sinh / Tết: phát nhạc lễ đó (đang trong lượt bấm nên trình duyệt cho phát)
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
                        {/* 2 nhãn thông tin (không bấm): bật / tắt Noel dùng công tắc cạnh logo, tắt nhạc dùng nút loa */}
                        <span className="rounded-full bg-[#15803d] px-[1.2em] py-[0.5em] font-bold text-white ring-2 ring-white/60">🎁 20 mẫu đón lễ hội</span>
                        <span className="rounded-full bg-white/20 px-[1.2em] py-[0.5em] font-bold text-white ring-2 ring-white/50">🎄 Ưu đãi đến hết 26/12</span>
                    </span>
                </BannerGiangSinh>
            )}
            {/* Banner tràn hết bề ngang màn hình: danh mục đang chọn hoặc ưu đãi có banner (cùng 1 khung cao như nhau), "Tất cả" thì slider mọi danh mục.
                Ô tìm kiếm nằm trên thanh menu (Header), gõ tới đâu lọc danh sách tới đó */}
            {!le && coBanner && (
                <div className="relative">
                    {bannerLoai ? <img src={bannerLoai} alt={bannerUuDai?.alt ?? ''} className={`block h-auto w-full object-cover ${skDangLoc ? 'aspect-2400/573' : 'aspect-2560/705'}`} /> : <SliderBannerDanhMuc onGiangSinh={() => doiBoLoc({ ...loc.boLoc, uuDai: 'giangSinh' })} />}
                </div>
            )}

            <div className={`mx-auto max-w-trang px-4 pb-8 sm:px-6 lg:pb-0 ${coBanner || le ? 'pt-0' : 'pt-8'}`}>
                {/* Có banner thì dải lĩnh vực nằm sát ngay dưới banner, không chừa khoảng trống */}
                {/* 3. TAB LĨNH VỰC */}
                <TabLinhVuc nganh={loc.boLoc.nganh} onChon={(id) => loc.setBoLoc({ ...loc.boLoc, nganh: id })} />

                <div ref={khungLoc} className={`mt-6 grid gap-8 ${anLoc ? '' : 'lg:grid-cols-[250px_1fr]'}`}>
                    {/* 4. BỘ LỌC */}
                    {/* Ẩn bộ lọc chỉ có tác dụng trên máy tính; điện thoại vẫn mở bằng nút "Bộ lọc" */}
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

                    {/* 5. DANH SÁCH MẪU */}
                    <DanhSachMau
                        ketQua={loc.ketQua}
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
            {/* Tết: cuối danh sách là cảnh làng quê ngày xuân (điện thoại chỉ lấy đoạn bên trái cho khỏi bé xíu) */}
            {le === 'tet' && <img src={canhXuan} alt="" loading="lazy" className="pointer-events-none block h-36 w-full select-none object-cover object-[left_bottom] sm:h-auto" />}
        </section>
    );
}

export default KhuLocMau;
