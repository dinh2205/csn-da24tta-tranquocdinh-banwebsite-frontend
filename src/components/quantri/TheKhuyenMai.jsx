import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import bannerSieuSale from '../../assets/banner-sieu-sale-trang-chu.webp';
import bannerBlackFriday from '../../assets/banner-black-friday-ngang.webp';
import bannerFlashSale from '../../assets/banner-flash-sale.webp';

const BANNER = { 'sieu-sale': bannerSieuSale, 'black-friday': bannerBlackFriday, 'flash-sale': bannerFlashSale };

// Thẻ "Khuyến mãi đang chạy": banner thật của sự kiện, nhãn vàng số mẫu áp dụng, ô đỏ % giảm, đồng hồ đếm ngược Ngày / Giờ / Phút / Giây.
// ct: 1 chương trình từ utils/chuongTrinhKM.js. coTieuDe: có dòng tiêu đề "Khuyến mãi đang chạy · Xem tất cả" (dùng ở Tổng quan)

function useDemNguoc(den) {
    const [bayGio, setBayGio] = useState(() => Date.now());
    useEffect(() => {
        const t = setInterval(() => setBayGio(Date.now()), 1000);
        return () => clearInterval(t);
    }, []);
    const con = Math.max(0, den - bayGio);
    return [[Math.floor(con / 86400000), Math.floor(con / 3600000) % 24, Math.floor(con / 60000) % 60, Math.floor(con / 1000) % 60], bayGio];
}

function TheKhuyenMai({ ct, coTieuDe = false, className = '' }) {
    const sapDienRa = ct?.trangThai === 'sap-dien-ra';
    const [so] = useDemNguoc(ct ? (sapDienRa ? ct.batDau : ct.ketThuc) : 0);

    return (
        <section className={`flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_24px_-12px_rgb(15_23_42/0.15)] ${className}`}>
            {coTieuDe && (
                <div className="mb-4 flex items-center justify-between gap-3">
                    <h2 className="flex items-center gap-3 text-lg font-bold text-slate-900">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8ZM7.5 7.5h.01" />
                            </svg>
                        </span>
                        Khuyến mãi đang chạy
                    </h2>
                    <Link to="/admin/khuyen-mai" className="whitespace-nowrap text-sm font-semibold text-blue-600 hover:text-blue-700">
                        Xem tất cả
                    </Link>
                </div>
            )}
            {!ct ? (
                <p className="rounded-xl bg-slate-50 px-4 py-10 text-center text-sm text-slate-500">Hiện chưa có chương trình khuyến mãi nào.</p>
            ) : (
                <div className="flex flex-1 flex-col">
                    {/* Banner thật của sự kiện; máy tính thì giãn cao cho vừa khung (không chừa khoảng trắng) */}
                    <Link to="/admin/khuyen-mai" className="relative block aspect-[2.6/1] overflow-hidden rounded-xl bg-slate-100 lg:aspect-auto lg:min-h-40 lg:flex-1">
                        <img src={ct.anh ?? BANNER[ct.id]} alt={`Banner ${ct.ten}`} className="absolute inset-0 h-full w-full object-cover object-left" />
                        <span className="absolute bottom-2.5 left-2.5 rounded-md bg-white/90 px-2 py-0.5 text-[11px] font-bold text-[#1e293b] shadow-sm">
                            {ct.dsMau.length} mẫu áp dụng
                        </span>
                    </Link>

                    {/* Khung đếm ngược màu xanh giống phần Khuyến mãi ở trang chủ: đồng hồ + 4 ô trắng chữ xanh.
                        Dùng màu viết thẳng (#fff, #0b57c7) để giao diện tối của admin không đổi màu */}
                    <div role="timer" className="mt-4 flex flex-col items-center gap-3 rounded-xl bg-[#41abff] px-4 py-4 sm:flex-row sm:justify-between">
                        <p className="flex items-center gap-2 whitespace-nowrap text-base font-extrabold text-[#fff]">
                            <svg viewBox="0 0 24 24" className="h-5 w-5 flex-none" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <circle cx="12" cy="13" r="8" />
                                <path d="M12 9v4l2.5 1.5M9.5 2.5h5" />
                            </svg>
                            {sapDienRa ? 'Bắt đầu sau' : 'Hạn hết sự kiện'}
                        </p>
                        <div className="flex items-start gap-1.5">
                            {['Ngày', 'Giờ', 'Phút', 'Giây'].map((ten, i) => (
                                <div key={ten} className="flex items-start gap-1.5">
                                    {i > 0 && <span className="pt-1.5 text-lg font-black text-[#fff]" aria-hidden="true">:</span>}
                                    <div className="text-center">
                                        <span className="flex h-10 w-11 items-center justify-center rounded-lg bg-[#fff] text-lg font-black tabular-nums text-[#0b57c7] shadow-md shadow-blue-950/30">
                                            {String(so[i]).padStart(2, '0')}
                                        </span>
                                        <span className="mt-0.5 block text-[11px] font-semibold text-[#fff]">{ten}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default TheKhuyenMai;
