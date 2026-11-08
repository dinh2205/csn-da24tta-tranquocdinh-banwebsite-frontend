import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import NutChuyenBanner from '../../components/chung/NutChuyenBanner';
import bannerChinh from '../../assets/banner-trang-chinh.webp';
import bannerSale from '../../assets/banner-sieu-sale-trang-chu.webp';
import bannerFlash from '../../assets/banner-flash-sale-lon.webp';
import banner2 from '../../assets/banner-mau-website1.webp';
import banner3 from '../../assets/banner-mau-website2.webp';

const bannerList = [
    { src: bannerChinh, alt: 'Website Design - khám phá mẫu website đẹp, sẵn sàng sử dụng' },
    { src: banner3, alt: 'Hỗ trợ tận tâm, đồng hành cùng bạn', nut: { chu: 'Liên hệ ngay', den: '/ho-tro', viTri: 'left-[7.4%] top-[60%]' } },
    { src: banner2, alt: 'Mẫu website tương thích trên mọi thiết bị' },
    // den: bấm vào cả ảnh thì sang trang Mẫu website, chọn sẵn ưu đãi Siêu sale trong bộ lọc
    { src: bannerSale, alt: 'Siêu giảm giá mẫu website, ưu đãi đến 50%, diễn ra từ 01/11 đến 20/11', den: '/mau-website?uudai=dacBiet' },
    // cuonToi: bấm vào cả ảnh thì cuộn xuống khối Flash Sale ngay trên trang chủ
    { src: bannerFlash, alt: 'Flash sale 24h, giảm lên đến 29%', cuonToi: 'flash-sale' },
];
// Màu nút mặc định; nut.mau để đổi màu riêng cho banner nền sáng
const MAU_NUT = 'bg-cyan-400 text-blue-950 shadow-cyan-500/30 hover:bg-cyan-300';

// Nút trên banner: link sang trang nut.den (vd Liên hệ ngay, Săn sale ngay)
function NutTrenAnh({ nut, hien }) {
    const kieu = `absolute ${nut.viTri} inline-flex items-center gap-[0.6em] whitespace-nowrap rounded-full px-[1.7em] py-[0.7em] text-[clamp(0.75rem,1.7vw,1.5rem)] font-bold leading-none lg:text-[clamp(0.875rem,1.2vw,1.375rem)] shadow-lg transition active:scale-95 ${nut.mau ?? MAU_NUT}`;
    const noiDung = (
        <>
            {nut.chu}
            <svg viewBox="0 0 24 24" className="h-[1.1em] w-[1.1em]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
        </>
    );
    // Banner đang khuất thì không cho Tab tới nút
    return (
        <Link to={nut.den} tabIndex={hien ? 0 : -1} className={kieu}>
            {noiDung}
        </Link>
    );
}

const THOI_GIAN = 5000; // 5 giây đổi banner

// 1. BANNER: 5 ảnh (rộng 2000, tỉ lệ khoảng 2,55:1) tự chuyển, có nút trái / phải
function BannerTrangChu() {
    const [hienTai, setHienTai] = useState(0);
    const [dungLai, setDungLai] = useState(false);
    const chuyen = (buoc) => setHienTai((i) => (i + buoc + bannerList.length) % bannerList.length);

    // Rê chuột vào thì không đếm; rời ra hoặc đổi banner thì đếm lại từ đầu
    useEffect(() => {
        if (dungLai) return;
        const hen = setTimeout(() => setHienTai((i) => (i + 1) % bannerList.length), THOI_GIAN);
        return () => clearTimeout(hen);
    }, [hienTai, dungLai]);

    return (
        // Chỉ tính chuột, không tính chạm trên điện thoại
        <section
            className="relative overflow-hidden rounded-xl"
            onPointerEnter={(e) => e.pointerType === 'mouse' && setDungLai(true)}
            onPointerLeave={() => setDungLai(false)}
        >
            {/* Dải ảnh trượt ngang */}
            <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${hienTai * 100}%)` }}>
                {bannerList.map((b, i) => (
                    <div key={b.src} className="relative w-full flex-none" aria-hidden={i !== hienTai}>
                        {(() => {
                            const anh = (
                                <img
                                    src={b.src}
                                    alt={b.alt}
                                    width={2000}
                                    height={784}
                                    fetchPriority={i === 0 ? 'high' : 'auto'} // ảnh đầu tải trước
                                    className="block aspect-255/100 h-auto w-full object-cover"
                                />
                            );
                            if (b.cuonToi) {
                                const cuon = (e) => {
                                    e.preventDefault();
                                    document.getElementById(b.cuonToi)?.scrollIntoView({ behavior: 'smooth' });
                                };
                                return (
                                    <a href={`#${b.cuonToi}`} onClick={cuon} tabIndex={i === hienTai ? 0 : -1} className="block w-full">
                                        {anh}
                                    </a>
                                );
                            }
                            // Banner có den: cả ảnh là 1 link
                            return b.den ? (
                                <Link to={b.den} tabIndex={i === hienTai ? 0 : -1} className="block w-full">
                                    {anh}
                                </Link>
                            ) : (
                                anh
                            );
                        })()}
                        {/* Nút trên ảnh: vị trí theo % ảnh (viTri), cỡ theo chiều rộng ảnh (vw) */}
                        {b.nut && <NutTrenAnh nut={b.nut} hien={i === hienTai} />}
                    </div>
                ))}
            </div>

            <NutChuyenBanner huong="trai" onClick={() => chuyen(-1)} />
            <NutChuyenBanner huong="phai" onClick={() => chuyen(1)} />

            {/* Chấm chỉ trang: mỗi ảnh 1 chấm, ảnh đang xem là vạch dài; nền mờ để thấy rõ trên cả ảnh sáng */}
            <div className="absolute bottom-1.5 left-1/2 z-10 flex -translate-x-1/2 items-center rounded-full bg-black/30 px-1 backdrop-blur-sm sm:bottom-3">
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
