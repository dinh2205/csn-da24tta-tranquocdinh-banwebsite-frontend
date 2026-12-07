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
// Màu dải "Hạn hết sự kiện" theo banner từng sự kiện: [nền dải, màu số trong ô trắng]
// Siêu sale xanh trời, Black Friday xanh navy, Flash sale xanh hoàng gia; sự kiện tự tạo theo màu thẻ / màu nhãn admin chọn (vd Giáng Sinh đỏ)
const MAU_DEM = {
    'sieu-sale': ['linear-gradient(90deg, #22b8f0, #0a6ce8)', '#0a6ce8'],
    'black-friday': ['linear-gradient(90deg, #0b47c4, #04206b)', '#04206b'],
    'flash-sale': ['linear-gradient(90deg, #2440aa, #1f277d)', '#1f277d'],
};
const mauDem = (ct) => {
    if (MAU_DEM[ct.id]) return MAU_DEM[ct.id];
    const m = ct.goc?.mauThe || ct.goc?.mauNhan;
    return m ? [`linear-gradient(90deg, color-mix(in srgb, ${m} 80%, white), ${m})`, m] : ['#41abff', '#0b57c7'];
};
const ngay = (ms) => new Date(ms).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
const hai = (n) => String(n).padStart(2, '0');

// Đếm ngược dạng 4 ô (Ngày : Giờ : Phút : Giây) giống khung "Hạn hết sự kiện" ở banner Trang chủ
function DemNguoc({ den, mauSo = '#0b57c7' }) {
    const [bayGio, setBayGio] = useState(() => Date.now());
    useEffect(() => {
        const t = setInterval(() => setBayGio(Date.now()), 1000);
        return () => clearInterval(t);
    }, []);
    const con = Math.max(0, den - bayGio);
    const o = [
        [Math.floor(con / 86400000), 'Ngày'],
        [Math.floor(con / 3600000) % 24, 'Giờ'],
        [Math.floor(con / 60000) % 60, 'Phút'],
        [Math.floor(con / 1000) % 60, 'Giây'],
    ];
    return (
        <span role="timer" className="flex items-start gap-1">
            {o.map(([so, nhan], i) => (
                <span key={nhan} className="flex items-start gap-1">
                    {i > 0 && <span className="pt-1 text-base font-black" style={{ color: '#fff' }}>:</span>}
                    <span className="text-center">
                        <span className="flex h-9 w-10 items-center justify-center rounded-lg text-base font-black tabular-nums shadow-md" style={{ background: '#fff', color: mauSo }}>
                            {hai(so)}
                        </span>
                        <span className="mt-0.5 block text-[10px] font-semibold" style={{ color: '#fff' }}>{nhan}</span>
                    </span>
                </span>
            ))}
        </span>
    );
}

// ct.tuTao (sự kiện admin tự tạo): có nút Sửa / Xóa (onSua, onXoa), nhãn "Đang ẩn" khi tạm ẩn khỏi Trang chủ
// ct.coSan (Siêu sale, Black Friday, Flash sale): nút Sửa, đã sửa thì thêm nút Khôi phục (onKhoiPhuc)
function TheSuKien({ ct, onSua, onXoa, onKhoiPhuc }) {
    const [moHet, setMoHet] = useState(false);
    const [moMau, setMoMau] = useState(false); // danh sách mẫu áp dụng: ẩn, bấm nút mới hiện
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
            {/* Khung thời gian ngay dưới banner (giống banner Khuyến mãi ở Trang chủ) */}
            {ct.trangThai !== 'da-ket-thuc' && (
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3" style={{ background: mauDem(ct)[0] }}>
                    <span className="flex items-center gap-1.5 text-sm font-extrabold" style={{ color: '#fff' }}>
                        <svg viewBox="0 0 24 24" className="h-4 w-4 flex-none" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                            <circle cx="12" cy="13" r="8" />
                            <path d="M12 9v4l2.5 1.5M9.5 2.5h5" />
                        </svg>
                        {ct.trangThai === 'sap-dien-ra' ? 'Bắt đầu sau' : 'Hạn hết sự kiện'}
                    </span>
                    <DemNguoc den={ct.trangThai === 'sap-dien-ra' ? ct.batDau : ct.ketThuc} mauSo={mauDem(ct)[1]} />
                </div>
            )}

            <div className="than-su-kien flex flex-1 flex-col p-4">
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

                {/* Mẫu trong sự kiện: bấm nút mới hiện */}
                <button
                    type="button"
                    onClick={() => setMoMau(!moMau)}
                    aria-expanded={moMau}
                    className="mt-4 flex w-full items-center justify-between gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-600"
                >
                    <span className="flex items-center gap-2">
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-[11px] font-bold text-white">{ct.dsMau.length}</span>
                        Mẫu áp dụng
                    </span>
                    <svg viewBox="0 0 24 24" className={`h-4 w-4 transition ${moMau ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m6 9 6 6 6-6" />
                    </svg>
                </button>
                {moMau && (
                    <div className="mt-2">
                                <p className="mb-2 mt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-[11px] text-white">{ct.dsMau.length}</span>
                    mẫu áp dụng
                </p>
                {ds.length === 0 ? (
                    <p className="rounded-lg bg-slate-50 px-3 py-4 text-center text-sm text-slate-400">Chưa có mẫu nào</p>
                ) : (
                    /* Lưới thẻ nhỏ 2 cột: ảnh mẫu tràn thẻ + nhãn % giảm góc ảnh, dưới là tên (1 dòng) và giá */
                    <ul className="grid grid-cols-2 gap-2">
                        {hien.map((m) => (
                            <li key={m.id}>
                                <Link to={`/mau-website/${m.id}`} target="_blank" title={m.ten} className="group block overflow-hidden rounded-lg bg-slate-50 ring-1 ring-slate-200 transition hover:ring-blue-400">
                                    <span className="relative block aspect-[16/9] overflow-hidden">
                                        <img src={m.anh?.[0]} alt="" loading="lazy" className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105" />
                                        {phanTramGiam(m) > 0 && (
                                            <span className="absolute right-1.5 top-1.5 rounded bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white shadow">-{phanTramGiam(m)}%</span>
                                        )}
                                    </span>
                                    <span className="block px-2 py-1.5">
                                        <span className="block truncate text-xs font-semibold text-slate-800">{m.ten}</span>
                                        <span className="flex items-baseline gap-1.5 text-xs">
                                            <b className="so-tien text-red-600">{dinhDangGia(m.gia)}</b>
                                            {m.giaGoc > m.gia && <span className="truncate text-[10px] text-slate-400 line-through">{dinhDangGia(m.giaGoc)}</span>}
                                        </span>
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
                {ds.length > SO_HIEN && (
                    <button type="button" onClick={() => setMoHet(!moHet)} className="mt-2 w-full rounded-lg border border-dashed border-slate-300 py-2 text-xs font-semibold text-blue-600 transition hover:border-blue-400 hover:bg-blue-50">
                        {moHet ? 'Thu gọn' : `Xem thêm ${ds.length - SO_HIEN} mẫu`}
                    </button>
                )}
                    </div>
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
