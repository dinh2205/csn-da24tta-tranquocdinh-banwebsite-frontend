import { useLayoutEffect, useRef } from 'react';
import bannerFlashSale from '../../assets/banner-flash-sale.webp';
import bannerSieuSale from '../../assets/banner-mau-website.webp';
import TabLinhVuc from './TabLinhVuc';
import BoLoc from './BoLoc';
import DanhSachMau from './DanhSachMau';
import { layBannerDanhMuc, tatCaBannerDanhMuc } from './bannerDanhMuc';
import SliderBannerDanhMuc from './SliderBannerDanhMuc';

// Ưu đãi có banner riêng: chọn ưu đãi nào thì đầu trang hiện banner của ưu đãi đó
const BANNER_UU_DAI = {
    dacBiet: { src: bannerSieuSale, alt: 'Siêu giảm giá mẫu website' },
    flashSale: { src: bannerFlashSale, alt: 'Flash sale 24h, giảm lên đến 29%' },
};

// 3–5. KHU LỌC MẪU: tab lĩnh vực + bộ lọc + danh sách.
// loc: kết quả useLocMau() do trang cha (MauWeb.jsx) truyền xuống
function KhuLocMau({ loc }) {
    // Đang lọc Siêu sale hoặc Flash sale: banner của sự kiện đó, không phụ thuộc danh mục.
    // Không thì: đang chọn 1 danh mục → banner của danh mục đó (có thể chưa có); "Tất cả" → slider mọi banner
    const uuDai = loc.boLoc.uuDai;
    const bannerUuDai = BANNER_UU_DAI[uuDai];
    const bannerLoai = bannerUuDai?.src ?? (loc.loai ? layBannerDanhMuc(loc.loai) : null);
    const coBanner = Boolean(bannerUuDai) || (loc.loai ? Boolean(bannerLoai) : tatCaBannerDanhMuc.length > 0);

    // Chọn bộ lọc thì trang đứng yên, không bị kéo lên đầu.
    // Đổi danh mục / bật tắt ưu đãi có banner làm banner phía trên đổi chiều cao → bù lại độ cuộn để khung lọc giữ nguyên chỗ trên màn hình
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
        <section className="overflow-x-clip bg-[#ebedf4]">
            {/* Banner tràn hết bề ngang màn hình: danh mục đang chọn hoặc ưu đãi có banner (cùng 1 khung cao như nhau), "Tất cả" thì slider mọi danh mục.
                Ô tìm kiếm nằm trên thanh menu (Header), gõ tới đâu lọc danh sách tới đó */}
            {coBanner && (
                <div className="relative">
                    {bannerLoai ? <img src={bannerLoai} alt={bannerUuDai?.alt ?? ''} className="block aspect-2560/705 h-auto w-full object-cover" /> : <SliderBannerDanhMuc />}
                </div>
            )}

            <div className="mx-auto max-w-trang px-4 pb-8 pt-8 sm:px-6 lg:pb-0">
                {/* 3. TAB LĨNH VỰC */}
                <TabLinhVuc nganh={loc.boLoc.nganh} onChon={(id) => loc.setBoLoc({ ...loc.boLoc, nganh: id })} />

                <div ref={khungLoc} className="mt-6 grid gap-8 lg:grid-cols-[250px_1fr]">
                    {/* 4. BỘ LỌC */}
                    <BoLoc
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

                    {/* 5. DANH SÁCH MẪU */}
                    <DanhSachMau
                        ketQua={loc.ketQua}
                        uuDai={loc.boLoc.uuDai}
                        // Nhãn Khuyến mãi / Mẫu mới: chỉ bỏ lọc ưu đãi, trang đứng yên (không đổi banner)
                        onBoUuDai={() => loc.setBoLoc({ ...loc.boLoc, uuDai: '' })}
                        // Nút "Xem tất cả mẫu" ở dải Siêu sale: xóa hết bộ lọc (về Tất cả) rồi cuộn lên đầu trang
                        onXemTatCa={() => {
                            cuonLenDau.current = true;
                            loc.xoaTatCa();
                        }}
                        tuKhoa={loc.tuKhoa}
                        onXoaTuKhoa={() => loc.doiThamSo('tim', '')}
                        sapXep={loc.sapXep}
                        setSapXep={loc.setSapXep}
                        soLocDangBat={loc.soLocDangBat}
                        onBatTatBoLoc={() => loc.setMoBoLoc(!loc.moBoLoc)}
                        onXoaTatCa={loc.xoaTatCa}
                        dsMau={loc.dsMau}
                        soDaMua={loc.soDaMua}
                        trang={loc.trang}
                        setTrang={loc.setTrang}
                    />
                </div>
            </div>
        </section>
    );
}

export default KhuLocMau;
