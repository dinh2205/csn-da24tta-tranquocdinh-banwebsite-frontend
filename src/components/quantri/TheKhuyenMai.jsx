import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import bannerSieuSale from '../../assets/banner-sieu-sale-trang-chu.webp';
import bannerBlackFriday from '../../assets/banner-black-friday-ngang.webp';
import bannerFlashSale from '../../assets/banner-flash-sale.webp';

const BANNER = { 'sieu-sale': bannerSieuSale, 'black-friday': bannerBlackFriday, 'flash-sale': bannerFlashSale };
const ngayVN = (ms) => new Date(ms).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });

// Thẻ "Khuyến mãi đang chạy": banner thật của sự kiện, nhãn vàng số mẫu áp dụng, ô đỏ % giảm, đồng hồ đếm ngược Ngày / Giờ / Phút / Giây.
// ct: 1 chương trình từ utils/chuongTrinhKM.js. coTieuDe: có dòng tiêu đề "Khuyến mãi đang chạy · Xem tất cả" (dùng ở Tổng quan)

function useDemNguoc(den) {
    const [bayGio, setBayGio] = useState(() => Date.now());
    useEffect(() => {
        const t = setInterval(() => setBayGio(Date.now()), 1000);
        return () => clearInterval(t);
    }, []);
    const con = Math.max(0, den - bayGio);
    return [Math.floor(con / 86400000), Math.floor(con / 3600000) % 24, Math.floor(con / 60000) % 60, Math.floor(con / 1000) % 60];
}

function TheKhuyenMai({ ct, coTieuDe = false, className = '' }) {
    const sapDienRa = ct?.trangThai === 'sap-dien-ra';
    const so = useDemNguoc(ct ? (sapDienRa ? ct.batDau : ct.ketThuc) : 0);

    return (
        <section className={`min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_24px_-12px_rgb(15_23_42/0.15)] ${className}`}>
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
                <div className="overflow-hidden rounded-2xl border border-slate-200">
                    {/* Banner thật của sự kiện (cùng ảnh ngoài trang bán hàng) + nhãn số mẫu, ô % giảm */}
                    <Link to="/admin/khuyen-mai" className="relative block aspect-[2.6/1] overflow-hidden bg-slate-100">
                        <img src={ct.anh ?? BANNER[ct.id]} alt={`Banner ${ct.ten}`} className="h-full w-full object-cover object-left" />
                        <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-lg bg-yellow-300 px-2 py-0.5 text-[11px] font-extrabold uppercase text-slate-900 shadow">
                            <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden="true">
                                <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
                            </svg>
                            {ct.dsMau.length} mẫu áp dụng
                        </span>
                    </Link>
                    <div className="p-4">
                        <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                                <p className="font-extrabold uppercase leading-snug text-slate-900">{ct.ten}</p>
                                <p className="text-sm text-slate-500">{sapDienRa ? `Bắt đầu: ${ngayVN(ct.batDau)}` : `Kết thúc: ${ngayVN(ct.ketThuc)}`}</p>
                            </div>
                            <span className="flex-none rounded-lg bg-linear-to-b from-rose-500 to-red-600 px-2.5 py-1 text-center text-white shadow">
                                <span className="block text-[10px] font-bold uppercase leading-tight text-red-100">Giảm</span>
                                <span className="block text-lg font-extrabold leading-tight">{ct.giam}</span>
                            </span>
                        </div>
                        <p className="mb-2 mt-3 text-xs font-semibold uppercase tracking-wider text-slate-400">{sapDienRa ? 'Bắt đầu sau' : 'Thời gian còn lại'}</p>
                        <div className="grid grid-cols-4 gap-2">
                            {['Ngày', 'Giờ', 'Phút', 'Giây'].map((ten, i) => (
                                <span key={ten} className="rounded-xl bg-blue-50 py-2 text-center">
                                    <span className="block text-xl font-extrabold tabular-nums text-blue-700">{String(so[i]).padStart(2, '0')}</span>
                                    <span className="block text-xs text-slate-500">{ten}</span>
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default TheKhuyenMai;
