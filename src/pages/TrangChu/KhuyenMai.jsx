import { Fragment, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import bannerKhuyenMai from '../../assets/banner-khuyen-mai.webp';
import TheMau from '../../components/sanpham/TheMau';
import { useDonHang } from '../../context/DonHangContext';
import { HET_SALE, laDacBiet, soNgayConSale, soSanhBanChay } from '../../utils/nhanMau';

const LINK_SALE = '/mau-website?uudai=dacBiet';

// Đồng hồ đếm ngược: tách riêng để mỗi giây chỉ vẽ lại phần này, không vẽ lại cả khối thẻ mẫu
function DemNguocSale() {
    const [bayGio, setBayGio] = useState(() => Date.now());
    useEffect(() => {
        const hen = setInterval(() => setBayGio(Date.now()), 1000);
        return () => clearInterval(hen);
    }, []);

    const giay = Math.max(0, Math.floor((HET_SALE - bayGio) / 1000));
    const oSo = [
        [Math.floor(giay / 86400), 'Ngày'],
        [Math.floor(giay / 3600) % 24, 'Giờ'],
        [Math.floor(giay / 60) % 60, 'Phút'],
        [giay % 60, 'Giây'],
    ];

    return (
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-5">
            <p className="flex items-center gap-2 text-lg font-extrabold text-white sm:text-xl">
                <svg viewBox="0 0 24 24" className="h-6 w-6 flex-none text-white" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="13" r="8" />
                    <path d="M12 9v4l2.5 1.5M9.5 2.5h5" />
                </svg>
                Hạn hết sự kiện
            </p>

            <div role="timer" className="flex items-start gap-1.5">
                {oSo.map(([so, nhan], i) => (
                    <Fragment key={nhan}>
                        {i > 0 && <span className="pt-1.5 text-xl font-black text-white" aria-hidden="true">:</span>}
                        <div className="text-center">
                            <span className="flex h-11 w-12 items-center justify-center rounded-lg bg-white text-xl font-black tabular-nums text-[#0b57c7] shadow-md shadow-blue-950/30">
                                {String(so).padStart(2, '0')}
                            </span>
                            <span className="mt-0.5 block text-xs font-semibold text-white">{nhan}</span>
                        </div>
                    </Fragment>
                ))}
            </div>
        </div>
    );
}

// KHUYẾN MÃI (ngay dưới banner đầu trang): đếm ngược + banner Siêu sale + tối đa 4 mẫu Siêu sale (giảm đúng 50%) bán chạy nhất. Hết sự kiện thì ẩn cả khối
function KhuyenMai() {
    const { mauCoLuotBan } = useDonHang();
    if (soNgayConSale() === 0) return null;

    const tatCaSale = mauCoLuotBan.filter(laDacBiet).sort(soSanhBanChay);
    const mauSale = tatCaSale.slice(0, 4);

    return (
        <section>
            {/* Khung sát hai mép màn hình; banner trải hết chiều ngang */}
            <div className="bg-[#41abff] pb-10">
                {/* Dải tiêu đề: bóng ở đáy để tách khỏi banner cùng tông xanh. Chữ Khuyến mãi bên trái, đếm ngược bên phải (điện thoại thì xếp chồng) */}
                <div className="relative z-10 shadow-[0_8px_16px_rgba(11,31,77,0.45)]">
                    <div className="mx-auto flex max-w-trang flex-col items-center gap-3 px-4 py-4 sm:flex-row sm:justify-between sm:px-6">
                        <h2 className="text-2xl font-extrabold uppercase tracking-wide text-white sm:text-3xl">Khuyến mãi</h2>
                        <DemNguocSale />
                    </div>
                </div>

                <Link to={LINK_SALE} className="block">
                    <img
                        src={bannerKhuyenMai}
                        alt="Siêu giảm giá mẫu website, ưu đãi đến 50%, diễn ra từ 01/11 đến 20/11"
                        width="2400"
                        height="573"
                        loading="lazy"
                        className="block h-auto w-full"
                    />
                </Link>

                {/* 4 thẻ kiểu nhỏ gọn: máy tính 1 hàng, màn nhỏ hơn 2 hàng */}
                <div className="mx-auto mt-8 grid max-w-7xl grid-cols-2 gap-3 px-4 sm:gap-5 sm:px-8 lg:grid-cols-4">
                    {mauSale.map((m) => (
                        <TheMau key={m.id} mau={m} nho />
                    ))}
                </div>

                <div className="mt-8 text-center">
                    <Link
                        to={LINK_SALE}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0f7ae5] to-[#0b57c7] px-10 py-3 font-bold text-white shadow-md shadow-blue-950/30 transition duration-200 hover:-translate-y-0.5 hover:from-[#1a86ee] hover:to-[#0f63d6] hover:shadow-[0_8px_24px_rgba(11,87,199,0.55)] active:translate-y-0 active:scale-95"
                    >
                        Xem tất cả {tatCaSale.length} mẫu
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default KhuyenMai;
