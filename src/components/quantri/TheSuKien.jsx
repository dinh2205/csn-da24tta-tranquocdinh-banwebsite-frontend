import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import bannerSieuSale from '../../assets/banner-sieu-sale-trang-chu.webp';
import bannerBlackFriday from '../../assets/banner-black-friday-ngang.webp';
import bannerFlashSale from '../../assets/banner-flash-sale.webp';
import { dinhDangGia } from '../../utils/chuyenDoi';
import { phanTramGiam } from '../../utils/nhanMau';

// Thẻ 1 sự kiện khuyến mãi (trang quản trị Khuyến mãi): banner sự kiện thu nhỏ (cùng ảnh banner ngoài trang bán hàng)
// + nhãn trạng thái, thời gian, đồng hồ đếm ngược gọn, và danh sách mẫu đang áp dụng (ảnh, tên, giá giảm). ct: từ utils/chuongTrinhKM.js
const BANNER = { 'sieu-sale': bannerSieuSale, 'black-friday': bannerBlackFriday, 'flash-sale': bannerFlashSale };
const TT = {
    'dang-chay': ['Đang chạy', 'bg-emerald-500 text-white'],
    'sap-dien-ra': ['Sắp diễn ra', 'bg-amber-400 text-slate-900'],
    'da-ket-thuc': ['Đã kết thúc', 'bg-slate-500 text-white'],
};
const SO_HIEN = 4;
const ngay = (ms) => new Date(ms).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
const hai = (n) => String(n).padStart(2, '0');

// Đếm ngược tới mốc den: "7 ngày 08:58:32"
function DemNguoc({ den }) {
    const [bayGio, setBayGio] = useState(() => Date.now());
    useEffect(() => {
        const t = setInterval(() => setBayGio(Date.now()), 1000);
        return () => clearInterval(t);
    }, []);
    const con = Math.max(0, den - bayGio);
    const d = Math.floor(con / 86400000);
    return (
        <span className="tabular-nums">
            {d > 0 && `${d} ngày `}
            {hai(Math.floor(con / 3600000) % 24)}:{hai(Math.floor(con / 60000) % 60)}:{hai(Math.floor(con / 1000) % 60)}
        </span>
    );
}

// ct.tuTao (sự kiện admin tự tạo): có nút Sửa / Xóa (onSua, onXoa), nhãn "Đang ẩn" khi tạm ẩn khỏi Trang chủ
// ct.coSan (Siêu sale, Black Friday, Flash sale): nút Sửa, đã sửa thì thêm nút Khôi phục (onKhoiPhuc)
function TheSuKien({ ct, onSua, onXoa, onKhoiPhuc }) {
    const [moHet, setMoHet] = useState(false);
    const [ten, mau] = TT[ct.trangThai];
    const ds = [...ct.dsMau].sort((a, b) => phanTramGiam(b) - phanTramGiam(a));
    const hien = moHet ? ds : ds.slice(0, SO_HIEN);

    return (
        <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgb(15_23_42/0.04),0_10px_28px_-16px_rgb(15_23_42/0.18)]">
            {/* Banner nhỏ + nhãn trạng thái */}
            <div className="relative aspect-[3.6/1] overflow-hidden bg-slate-100">
                {(ct.anh ?? BANNER[ct.id]) ? (
                    <img src={ct.anh ?? BANNER[ct.id]} alt={`Banner ${ct.ten}`} className="h-full w-full object-cover object-left" loading="lazy" />
                ) : (
                    <span className="flex h-full items-center justify-center text-sm font-semibold text-slate-400">Chưa có banner</span>
                )}
                <span className="absolute left-2.5 top-2.5 flex gap-1.5">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold shadow ${mau}`}>{ten}</span>
                    {ct.tat && <span className="rounded-full bg-slate-800/80 px-2.5 py-0.5 text-xs font-bold text-white shadow">Đang ẩn</span>}
                </span>
            </div>

            <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                        <h3 className="truncate text-base font-extrabold text-slate-900">{ct.ten}</h3>
                        <p className="text-xs text-slate-500">
                            {ct.id === 'flash-sale' ? 'Đổi 5 mẫu mỗi ngày' : `${ngay(ct.batDau)} – ${ngay(ct.ketThuc)}`}
                            {ct.daSua && ' · Đã chỉnh sửa'}
                        </p>
                    </div>
                    <span className="flex-none rounded-lg bg-red-50 px-2 py-1 text-sm font-extrabold text-red-600">-{ct.giam}</span>
                </div>
                {ct.trangThai !== 'da-ket-thuc' && (
                    <p className="mt-2 flex items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700">
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 flex-none" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 7v5l3 2" />
                        </svg>
                        {ct.trangThai === 'sap-dien-ra' ? 'Bắt đầu sau' : 'Còn lại'} <DemNguoc den={ct.trangThai === 'sap-dien-ra' ? ct.batDau : ct.ketThuc} />
                    </p>
                )}

                {/* Mẫu trong sự kiện */}
                <p className="mb-2 mt-4 text-xs font-bold uppercase tracking-wider text-slate-400">{ct.dsMau.length} mẫu áp dụng</p>
                {ds.length === 0 ? (
                    <p className="rounded-lg bg-slate-50 px-3 py-4 text-center text-sm text-slate-400">Chưa có mẫu nào</p>
                ) : (
                    <ul className="space-y-1">
                        {hien.map((m) => (
                            <li key={m.id}>
                                <Link to={`/mau-website/${m.id}`} target="_blank" className="flex items-center gap-2.5 rounded-lg p-1.5 transition hover:bg-slate-50" title={m.ten}>
                                    <img src={m.anh?.[0]} alt="" className="h-9 w-14 flex-none rounded-md object-cover object-top ring-1 ring-slate-200" loading="lazy" />
                                    <span className="min-w-0 flex-1">
                                        <span className="block truncate text-sm font-semibold text-slate-800">{m.ten}</span>
                                        <span className="text-xs">
                                            <b className="so-tien text-red-600">{dinhDangGia(m.gia)}</b> {m.giaGoc > m.gia && <span className="text-slate-400 line-through">{dinhDangGia(m.giaGoc)}</span>}
                                        </span>
                                    </span>
                                    {phanTramGiam(m) > 0 && <span className="flex-none rounded-md bg-red-500 px-1.5 py-0.5 text-[11px] font-bold text-white">-{phanTramGiam(m)}%</span>}
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
                {ds.length > SO_HIEN && (
                    <button type="button" onClick={() => setMoHet(!moHet)} className="mt-2 rounded-lg py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-50">
                        {moHet ? 'Thu gọn' : `Xem thêm ${ds.length - SO_HIEN} mẫu`}
                    </button>
                )}
                {/* Sự kiện tự tạo: Sửa + Xóa. Sự kiện có sẵn: Sửa + Khôi phục (chỉ hiện khi đã sửa; không xóa được, muốn tắt thì Tạm ẩn) */}
                {(ct.tuTao || ct.coSan) && (
                    <div className="mt-auto flex gap-2 pt-4">
                        <button type="button" onClick={() => onSua?.(ct.goc)} className="flex-1 rounded-lg border border-slate-200 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700">
                            Sửa sự kiện
                        </button>
                        {ct.tuTao && (
                            <button type="button" onClick={() => onXoa?.(ct.goc)} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-500 transition hover:border-red-300 hover:text-red-600">
                                Xóa
                            </button>
                        )}
                        {ct.coSan && ct.daSua && (
                            <button type="button" onClick={() => onKhoiPhuc?.(ct)} title="Trả sự kiện về như ban đầu" className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-500 transition hover:border-amber-300 hover:text-amber-700">
                                Khôi phục
                            </button>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
}

export default TheSuKien;
