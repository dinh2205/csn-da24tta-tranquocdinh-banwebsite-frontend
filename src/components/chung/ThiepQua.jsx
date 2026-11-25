import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import mauWeb from '../../data/mauWeb';
import { bungQua, lacHop } from '../../utils/amThanhQua';
import { batNhac } from '../../utils/nhacSinhNhat';
import { GIA_MAU_QUA, GIAM_SINH_NHAT, MOC_CHI_TIEU, danhDauXemThiep, daXemThiep, mauChonQua, nhanVoucherSinhNhat, quaConNo, quaDaNhan } from '../../data/quaTang';

// THIỆP QUÀ hiện giữa màn hình khi khách mở web (đặt trong MainLayout):
//  - Thiệp sinh nhật: đúng ngày sinh thì web tự tạo voucher giảm 75% cho 1 mẫu (data/quaTang.js) và mở thiệp kèm mã
//  - Thiệp quà tri ân: admin vừa tặng 1 mẫu cho khách thân thiết (mua đủ 10 mẫu)
// Mỗi thiệp chỉ tự mở 1 lần (đóng là ghi đã xem). Mở lại thiệp sinh nhật: window.dispatchEvent(new Event(SU_KIEN_MO_THIEP))
// Hình vẽ (bóng bay, bánh kem, hộp quà, giấy màu) đều tự vẽ bằng SVG / CSS, không dùng ảnh có bản quyền.
export const SU_KIEN_MO_THIEP = 'wd-mo-thiep-sinh-nhat';
// Mở thiệp chọn mẫu quà (khách đủ mốc chi tiêu mà đã bấm "Để sau")
export const SU_KIEN_MO_CHON_QUA = 'wd-mo-chon-qua';

const dinhDangNgay = (s) => s.split('-').reverse().join('/');
const MAU_GIAY = ['#f472b6', '#facc15', '#38bdf8', '#4ade80', '#a78bfa', '#fb923c'];
// Giấy màu rơi: vị trí, màu, độ trễ cố định (không random mỗi lần vẽ lại)
const GIAY = Array.from({ length: 26 }, (_, i) => ({
    trai: (i * 37) % 100,
    mau: MAU_GIAY[i % MAU_GIAY.length],
    tre: -((i * 0.53) % 4),
    thoiGian: 3.2 + ((i * 0.37) % 2),
    tron: i % 3 === 0,
}));

function GiayMau() {
    return (
        <span className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {GIAY.map((g, i) => (
                <span
                    key={i}
                    className={`giay-mau absolute -top-4 block ${g.tron ? 'h-2 w-2 rounded-full' : 'h-3 w-1.5 rounded-sm'}`}
                    style={{ left: `${g.trai}%`, background: g.mau, animationDelay: `${g.tre}s`, animationDuration: `${g.thoiGian}s` }}
                />
            ))}
        </span>
    );
}

// Bóng bay: thân tròn, vệt sáng, nút thắt + dây cong
function BongBay({ mau, className = '', tre = '0s' }) {
    return (
        <svg viewBox="0 0 40 90" className={`bong-bay pointer-events-none absolute ${className}`} style={{ animationDelay: tre }} aria-hidden="true">
            <path d="M20 52c-1 10 4 16-1 24s3 12 0 14" stroke="#ffffffb3" strokeWidth="1.2" fill="none" />
            <ellipse cx="20" cy="24" rx="16" ry="20" fill={mau} />
            <ellipse cx="14" cy="16" rx="4" ry="6" fill="#fff" opacity="0.45" />
            <path d="M17 44h6l-3 5Z" fill={mau} />
        </svg>
    );
}



// Nút sao chép mã
function NutChep({ ma }) {
    const [daChep, setDaChep] = useState(false);
    const chep = async () => {
        try {
            await navigator.clipboard.writeText(ma);
            setDaChep(true);
            setTimeout(() => setDaChep(false), 1800);
        } catch {
            /* trình duyệt chặn sao chép: khách tự chọn mã */
        }
    };
    return (
        <button type="button" onClick={chep} className={`flex flex-none items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-extrabold text-white shadow-[0_4px_0_#9d174d] transition active:translate-y-0.5 active:shadow-none ${daChep ? 'bg-emerald-500 shadow-[0_4px_0_#047857]' : 'bg-[#db2777] hover:bg-[#be185d]'}`}>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={daChep ? 'M5 12l5 5L20 7' : 'M9 9h10v10H9zM5 15V5h10'} />
            </svg>
            {daChep ? 'Đã chép mã' : 'Sao chép mã'}
        </button>
    );
}

// Bánh kem tầng lớn màu tím pastel, kem trắng chảy, nến que pháo bông (thiệp sinh nhật kiểu poster)
function BanhKemTim({ className = '' }) {
    const kemChay = (y, rong, x0) =>
        `M${x0} ${y}h${rong}v10${Array.from({ length: 8 }, (_, i) => {
            const b = rong / 8;
            return `c${-b * 0.2} ${i % 2 ? 14 : 22} ${-b * 0.8} ${i % 2 ? 14 : 22} ${-b} 0`;
        }).join('')}Z`;
    return (
        <svg viewBox="0 0 260 190" className={className} aria-hidden="true">
            <ellipse cx="130" cy="180" rx="118" ry="10" fill="#7c3aed" opacity="0.25" />
            <ellipse cx="130" cy="172" rx="120" ry="14" fill="#f5d0fe" />
            {/* tầng dưới */}
            <rect x="22" y="104" width="216" height="68" rx="18" fill="#a78bfa" />
            <rect x="22" y="104" width="216" height="68" rx="18" fill="url(#bongTang)" />
            <path d={kemChay(104, 216, 22).replace('v10', 'v8')} fill="#f5f3ff" transform="translate(0 0)" />
            {/* tầng trên */}
            <rect x="58" y="52" width="144" height="56" rx="16" fill="#c4b5fd" />
            <rect x="58" y="52" width="144" height="56" rx="16" fill="url(#bongTang)" />
            <path d={kemChay(52, 144, 58)} fill="#faf5ff" />
            {/* chấm kẹo + trái tim */}
            {[[48, 150, '#f472b6'], [92, 158, '#38bdf8'], [150, 154, '#facc15'], [204, 150, '#f472b6'], [96, 92, '#38bdf8'], [164, 94, '#f472b6']].map(([x, y, m]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill={m} />
            ))}
            <path d="M130 96c-6-8-16-2-10 6l10 9 10-9c6-8-4-14-10-6Z" fill="#f472b6" />
            {/* nến que pháo bông */}
            <rect x="127" y="18" width="6" height="36" rx="2" fill="#fde68a" />
            <g className="lua-nen" style={{ transformOrigin: '130px 18px' }}>
                {[0, 45, 90, 135, 180, 225, 270, 315].map((g) => (
                    <path key={g} d="M130 18l0 -14" stroke="#fde047" strokeWidth="2" strokeLinecap="round" transform={`rotate(${g} 130 18)`} />
                ))}
                <circle cx="130" cy="18" r="4" fill="#fff" />
            </g>
            <defs>
                <linearGradient id="bongTang" x1="0" x2="1">
                    <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
                    <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
                    <stop offset="1" stopColor="#4c1d95" stopOpacity="0.18" />
                </linearGradient>
            </defs>
        </svg>
    );
}

// Phiếu nghiêng kiểu poster: nền gradient, viền trắng mờ, 2 mép khoét tròn
const kieuPhieu = 'relative rounded-2xl px-5 py-3 text-white shadow-[0_14px_30px_-10px_rgb(76_29_149/0.6)] ring-2 ring-white/60 [mask-image:radial-gradient(circle_at_0_50%,transparent_9px,black_10px),radial-gradient(circle_at_100%_50%,transparent_9px,black_10px)] [mask-composite:intersect] [-webkit-mask-composite:source-in]';

// THIỆP SINH NHẬT kiểu poster tiệc pastel: nền trời xanh → tím → hồng, chữ to bóng viền trắng, bánh kem tầng lớn,
// 2 phiếu nghiêng (GIẢM 50% · mã quà), lời chúc + nút ở khung trắng mờ dưới cùng
function ThiepSinhNhat({ ten, voucher, onDong }) {
    return (
        <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] bg-linear-to-b from-[#7dd3fc] via-[#c4b5fd] to-[#f472b6] shadow-[0_30px_80px_-20px_rgb(124_58_237/0.6)]">
            <GiayMau />
            {/* quầng sáng + vệt sáng cong */}
            <span className="pointer-events-none absolute left-1/2 top-40 h-72 w-72 -translate-x-1/2 rounded-full bg-white/50 blur-3xl" aria-hidden="true" />
            <svg viewBox="0 0 400 300" className="pointer-events-none absolute inset-x-0 top-44 w-full opacity-70" aria-hidden="true">
                <path d="M-20 220C80 120 300 120 420 40" stroke="#fff" strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.5" />
                <path d="M-20 250C90 160 300 160 420 80" stroke="#fbcfe8" strokeWidth="5" fill="none" strokeLinecap="round" />
            </svg>
            <BongBay mau="#a78bfa" className="right-5 top-28 h-24 w-11" />
            <BongBay mau="#f9a8d4" className="left-4 top-40 h-20 w-9" tre="-1.4s" />
            {['left-8 top-24', 'right-16 top-12', 'left-24 top-72', 'right-8 top-64'].map((v, i) => (
                <svg key={v} viewBox="0 0 24 24" className={`sao-lap-lanh pointer-events-none absolute h-4 w-4 ${v}`} style={{ animationDelay: `${-i * 0.5}s` }} aria-hidden="true">
                    <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6Z" fill="#fff" />
                </svg>
            ))}
            <button type="button" onClick={onDong} aria-label="Đóng thiệp" className="absolute right-3 top-3 z-20 rounded-full bg-white/40 p-1.5 text-violet-700 transition hover:bg-white/70">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>

            <div className="relative px-5 pt-7 text-center">
                <span className="inline-block rounded-full bg-white/70 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.25em] text-violet-700">Website Design gửi bạn</span>
                {/* Chữ to bóng như kẹo: viền trắng dày + bóng đổ tím */}
                <h2 className="mt-2 font-sticker leading-[0.95]">
                    <span className="block text-[2.4rem] font-extrabold text-[#4f46e5] [-webkit-text-stroke:5px_#fff] [paint-order:stroke_fill] drop-shadow-[0_4px_0_rgb(76_29_149/0.45)]">CHÚC MỪNG</span>
                    <span className="block text-[3.6rem] font-extrabold text-[#ff4fa3] [-webkit-text-stroke:6px_#fff] [paint-order:stroke_fill] drop-shadow-[0_5px_0_rgb(157_23_77/0.45)]">SINH NHẬT</span>
                </h2>
                <span className="mt-1 inline-block max-w-full truncate rounded-full bg-linear-to-r from-[#6366f1] to-[#a855f7] px-4 py-1 text-sm font-bold text-white shadow-md">
                    Dành riêng cho {ten} 🎉
                </span>
            </div>

            {/* Bánh kem + 2 phiếu nghiêng đè lên chân bánh */}
            <div className="relative mt-1 px-4">
                <BanhKemTim className="relative mx-auto h-44 w-auto" />
                <div className="relative -mt-12 flex items-end justify-center gap-3">
                    <div className={`${kieuPhieu} -rotate-6 bg-linear-to-br from-[#60a5fa] to-[#8b5cf6] text-center`}>
                        <p className="font-sticker text-sm font-extrabold uppercase leading-none">Giảm</p>
                        <p className="font-sticker text-5xl font-extrabold leading-none drop-shadow-[0_3px_0_rgb(49_46_129/0.4)]">{GIAM_SINH_NHAT}%</p>
                        <p className="text-[11px] font-bold">cho 1 mẫu website</p>
                    </div>
                    <div className={`${kieuPhieu} mb-3 rotate-[5deg] bg-linear-to-br from-[#f472b6] to-[#a855f7]`}>
                        <p className="text-[10px] font-extrabold uppercase tracking-widest text-white/85">Mã quà</p>
                        <p className="font-mono text-lg font-black tracking-wider">{voucher.ma}</p>
                    </div>
                </div>
            </div>

            {/* Lời chúc + nút: khung trắng mờ */}
            <div className="relative mx-4 mb-4 mt-4 rounded-3xl bg-white/85 p-4 text-center shadow-lg backdrop-blur-sm">
                {/* Ô mã quà rõ ràng: viền đứt hồng + nút "Sao chép mã" to (khách dễ thấy, không tưởng là hình) */}
                <div className="mb-3 flex items-center gap-3 rounded-2xl border-2 border-dashed border-pink-300 bg-pink-50 p-2 pl-4 text-left">
                    <span className="min-w-0 flex-1">
                        <span className="block text-[10px] font-extrabold uppercase tracking-widest text-pink-500">Mã quà sinh nhật</span>
                        <span className="block truncate font-mono text-xl font-black tracking-wider text-[#0f1b45]">{voucher.ma}</span>
                    </span>
                    <NutChep ma={voucher.ma} />
                </div>
                <p className="text-sm leading-relaxed text-slate-600">
                    Chúc bạn tuổi mới thật nhiều niềm vui, sức khỏe và mọi dự án đều thành công rực rỡ!
                </p>
                <p className="mt-1 text-[11px] text-slate-400">Áp cho mẫu đắt nhất trong giỏ · Dùng 1 lần · Hạn dùng đến {dinhDangNgay(voucher.hetHan)}</p>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                    <Link to="/mau-website" onClick={onDong} className="flex-1 rounded-xl bg-linear-to-r from-[#ec4899] to-[#a855f7] py-3 text-center text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgb(168_85_247/0.8)] transition hover:brightness-110 active:scale-95">
                        🎁 Chọn mẫu dùng quà
                    </Link>
                    <button type="button" onClick={onDong} className="rounded-xl px-5 py-3 text-sm font-semibold text-slate-500 transition hover:bg-slate-100">
                        Để sau
                    </button>
                </div>
            </div>
        </div>
    );
}

// Xe cắm trại màu vàng chở hộp quà trên nóc (thiệp tri ân kiểu poster trời đêm)
function XeQua({ className = '' }) {
    return (
        <svg viewBox="0 0 260 150" className={className} aria-hidden="true">
            <ellipse cx="130" cy="140" rx="110" ry="8" fill="#000" opacity="0.2" />
            {/* hộp quà trên nóc */}
            <rect x="62" y="6" width="38" height="30" rx="4" fill="#ef4444" />
            <rect x="78" y="6" width="6" height="30" fill="#fde047" />
            <path d="M81 6c-8-10-20-6-14 2 4 4 10 0 14-2Zm0 0c8-10 20-6 14 2-4 4-10 0-14-2Z" fill="#fde047" />
            <rect x="110" y="14" width="30" height="22" rx="4" fill="#38bdf8" />
            <rect x="122" y="14" width="6" height="22" fill="#fff" />
            <rect x="150" y="2" width="44" height="34" rx="4" fill="#a855f7" />
            <rect x="168" y="2" width="8" height="34" fill="#fde047" />
            <rect x="52" y="34" width="150" height="6" rx="3" fill="#475569" />
            {/* thân xe */}
            <path d="M18 72c0-20 14-32 34-32h138c18 0 30 10 38 26l12 22c4 8 4 14 4 22v4c0 8-6 14-14 14H30c-8 0-12-6-12-14Z" fill="#facc15" />
            <path d="M18 104h222v6c0 8-6 14-14 14H30c-8 0-12-6-12-14Z" fill="#eab308" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
                <rect key={i} x="24" y={86 + i * 3.5} width="200" height="1.2" fill="#ca8a04" opacity="0.35" />
            ))}
            {/* cửa sổ */}
            <rect x="34" y="50" width="44" height="30" rx="8" fill="#bfdbfe" />
            <rect x="86" y="50" width="44" height="30" rx="8" fill="#bfdbfe" />
            <rect x="138" y="50" width="44" height="30" rx="8" fill="#bfdbfe" />
            <path d="M190 50h12c8 0 14 6 18 14l6 16h-36Z" fill="#bfdbfe" />
            {[40, 92, 144].map((x) => (
                <path key={x} d={`M${x + 6} 54l10 0-16 20v-10Z`} fill="#fff" opacity="0.6" />
            ))}
            <circle cx="236" cy="98" r="5" fill="#fff7ed" />
            {/* bánh xe */}
            {[66, 196].map((x) => (
                <g key={x}>
                    <circle cx={x} cy="124" r="18" fill="#1f2937" />
                    <circle cx={x} cy="124" r="8" fill="#e5e7eb" />
                </g>
            ))}
        </svg>
    );
}

// Số mẫu mỗi lượt theo độ rộng màn hình (lưới luôn 2 hàng): điện thoại 2 cột = 4, máy tính bảng 3 cột = 6, máy tính 6 cột = 12
const tinhSoMoiTrang = () => (window.innerWidth >= 1024 ? 12 : window.innerWidth >= 640 ? 6 : 4);
function useSoMoiTrang() {
    const [so, setSo] = useState(tinhSoMoiTrang);
    useEffect(() => {
        const doi = () => setSo(tinhSoMoiTrang());
        window.addEventListener('resize', doi);
        return () => window.removeEventListener('resize', doi);
    }, []);
    return so;
}

// MÀN MỞ QUÀ sau khi chọn mẫu: nền trời đêm → xanh lá (cùng thẻ tri ân).
// Bước 0 (1,6 s): hộp quà to giữa màn hình rung lắc mạnh dần + tiếng lạch cạch.
// Bước 1: nắp bay lên, chùm tia sáng + giấy màu bung ra, tiếng bụp + chuông; ảnh mẫu đã chọn phóng ra từ trong hộp kèm tên, giá gạch, "MIỄN PHÍ".
// Nút "Xem trong Đơn hàng" → đóng thiệp, sang trang Đơn hàng; "Đóng" → đóng thiệp
function ManMoQua({ mau, onXong }) {
    const [buoc, setBuoc] = useState(0);
    useEffect(() => {
        lacHop(1.6);
        const t = setTimeout(() => {
            setBuoc(1);
            bungQua();
        }, 1650);
        return () => clearTimeout(t);
    }, []);
    return (
        <div className="relative flex h-dvh w-screen flex-col items-center justify-center overflow-hidden bg-linear-to-b from-[#1e3a8a] via-[#1d4ed8] to-[#16a34a] px-4 text-center">
            {buoc === 1 && <GiayMau />}
            <p className="font-su-kien text-[clamp(1.4rem,4vh,2.4rem)] tracking-wide text-white drop-shadow-[0_3px_0_rgb(20_83_45/0.6)]">
                {buoc === 0 ? 'ĐANG MỞ QUÀ...' : 'QUÀ CỦA BẠN ĐÂY!'}
            </p>
            <div className="relative mt-[3vh] flex h-[55vh] w-full max-w-3xl items-center justify-center">
                {/* chùm tia sáng xoay sau hộp khi bung */}
                {buoc === 1 && <span aria-hidden="true" className="qua-tia absolute left-1/2 top-1/2 h-[140vmin] w-[140vmin] -translate-x-1/2 -translate-y-1/2 rounded-full" />}
                {buoc === 0 ? (
                    <svg viewBox="0 0 160 160" className="qua-lac h-[32vh] w-auto drop-shadow-[0_20px_30px_rgb(0_0_0/0.35)]" aria-label="Hộp quà">
                        <rect x="22" y="62" width="116" height="86" rx="8" fill="#ef4444" />
                        <rect x="72" y="62" width="16" height="86" fill="#fde047" />
                        <rect x="14" y="44" width="132" height="24" rx="6" fill="#f87171" />
                        <rect x="72" y="44" width="16" height="24" fill="#facc15" />
                        <path d="M80 44c-14-26-42-28-40-10 2 12 24 12 40 10Zm0 0c14-26 42-28 40-10-2 12-24 12-40 10Z" fill="#fde047" stroke="#ca8a04" strokeWidth="2.5" />
                    </svg>
                ) : (
                    <>
                        {/* nắp bay lên + hộp mở phía dưới */}
                        <svg viewBox="0 0 160 60" className="qua-nap pointer-events-none absolute left-1/2 top-[38%] h-[9vh] w-auto -translate-x-1/2" aria-hidden="true">
                            <rect x="14" y="20" width="132" height="24" rx="6" fill="#f87171" />
                            <rect x="72" y="20" width="16" height="24" fill="#facc15" />
                            <path d="M80 20c-14-26-42-28-40-10 2 12 24 12 40 10Zm0 0c14-26 42-28 40-10-2 12-24 12-40 10Z" fill="#fde047" stroke="#ca8a04" strokeWidth="2.5" />
                        </svg>
                        <div className="qua-hien relative z-10 w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-15px_rgb(0_0_0/0.5)] ring-4 ring-[#fde047]">
                            <img src={mau.anh?.[0]} alt={mau.ten} className="aspect-[16/9] max-h-[38vh] w-full object-cover object-top" />
                            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-left">
                                <p className="min-w-0 truncate text-lg font-extrabold text-[#0f1b45]">{mau.ten}</p>
                                <p className="flex items-center gap-2">
                                    <span className="text-sm text-slate-400 line-through">{mau.gia.toLocaleString('vi-VN')} đ</span>
                                    <span className="rounded-lg bg-[#16a34a] px-2.5 py-1 text-sm font-black text-white">MIỄN PHÍ</span>
                                </p>
                            </div>
                        </div>
                    </>
                )}
            </div>
            {buoc === 1 && (
                <div className="qua-nut mt-[3vh] flex flex-wrap items-center justify-center gap-3">
                    <Link to="/tai-khoan/don-hang" onClick={onXong} className="rounded-xl bg-[#facc15] px-10 py-3 text-base font-extrabold text-[#14532d] shadow-[0_6px_0_#a16207] transition hover:brightness-105 active:translate-y-0.5 active:shadow-none">
                        Xem trong Đơn hàng →
                    </Link>
                    <button type="button" onClick={onXong} className="rounded-xl px-6 py-3 text-sm font-semibold text-white/85 transition hover:bg-white/10">
                        Đóng
                    </button>
                </div>
            )}
        </div>
    );
}

function ThiepTriAn({ ten, email, onDong }) {
    // Khách chọn 1 mẫu (giá tới GIA_MAU_QUA, chưa có) → "Nhận mẫu này" tạo đơn quà 0 đ; xong hiện mẫu vừa nhận + nút xem Đơn hàng
    const { donCuaToi, tangMau } = useDonHang();
    const [chon, setChon] = useState(null);
    const [daNhan, setDaNhan] = useState(null);
    // Lưới 2 hàng (máy tính 6 mẫu / hàng = 12 mẫu), không thanh cuộn; nút "Xem mẫu khác" đổi sang 12 mẫu tiếp theo
    const tatCaMau = mauChonQua(mauWeb, donCuaToi, email);
    const SO_MOI_TRANG = useSoMoiTrang();
    const soTrang = Math.max(1, Math.ceil(tatCaMau.length / SO_MOI_TRANG));
    const [trangChon, setTrang] = useState(0);
    const trang = Math.min(trangChon, soTrang - 1); // đổi cỡ màn hình làm ít trang hơn thì không vượt trang cuối
    const ds = tatCaMau.slice(trang * SO_MOI_TRANG, trang * SO_MOI_TRANG + SO_MOI_TRANG);
    // Bấm "Nhận": lưu quà ngay, rồi chạy màn MỞ QUÀ (hộp rung lắc + tiếng lạch cạch → nắp bung + tiếng ta-da → hiện mẫu đã chọn)
    const [moQua, setMoQua] = useState(null);
    const nhan = () => {
        const ma = tangMau(email, ten, chon);
        danhDauXemThiep(`qua-${ma}`);
        setMoQua(chon);
    };
    const mau = daNhan;
    if (moQua)
        return (
            <ManMoQua mau={moQua} onXong={onDong} />
        );
    return (
        // THIỆP TRI ÂN kiểu poster: nửa trên trời đêm xanh (trăng, sao lấp lánh) + xe vàng chở quà chạy trên đồi cỏ,
        // nửa dưới nền cỏ xanh lá: chữ to đậm vàng / trắng (font Bangers), lưới chọn mẫu trên khung trắng, nút vàng
        <div className="relative flex h-dvh w-screen flex-col overflow-hidden bg-linear-to-b from-[#16a34a] to-[#14532d] shadow-[0_30px_80px_-20px_rgb(20_83_45/0.7)]">
            <div className="relative h-[22vh] min-h-28 flex-none overflow-hidden bg-linear-to-b from-[#1e3a8a] via-[#1d4ed8] to-[#3b82f6]">
                {/* trăng khuyết */}
                <svg viewBox="0 0 40 40" className="absolute left-7 top-6 h-12 w-12" aria-hidden="true">
                    <path d="M26 4a16 16 0 1 0 10 26A14 14 0 0 1 26 4Z" fill="#fde047" />
                </svg>
                {['right-10 top-6 h-6 w-6', 'right-28 top-16 h-4 w-4', 'left-28 top-8 h-4 w-4', 'left-44 top-24 h-3 w-3', 'right-6 top-28 h-4 w-4', 'left-10 top-32 h-3 w-3'].map((v, i) => (
                    <svg key={v} viewBox="0 0 24 24" className={`sao-lap-lanh absolute ${v}`} style={{ animationDelay: `${-i * 0.4}s` }} aria-hidden="true">
                        <path d="M12 1l3 7.5 8 .7-6 5.3 1.8 7.9L12 18.3 5.2 22.4 7 14.5 1 9.2l8-.7Z" fill="#fde047" />
                    </svg>
                ))}
                <button type="button" onClick={onDong} aria-label="Đóng thiệp" className="absolute right-3 top-3 z-10 rounded-full bg-white/20 p-1.5 text-white transition hover:bg-white/35">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
                </button>
                {/* đồi cỏ + đường */}
                <svg viewBox="0 0 400 80" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[6vh] w-full" aria-hidden="true">
                    <path d="M0 30C80 10 160 26 240 18s120-2 160 8V80H0Z" fill="#4ade80" />
                    <path d="M0 52C120 40 260 56 400 44V80H0Z" fill="#16a34a" />
                </svg>
                <XeQua className="bong-bay absolute bottom-[1vh] left-1/2 h-[14vh] w-auto -translate-x-1/2" />
            </div>

            <div className="relative flex-none px-4 pt-[1.2vh] text-center">
                <p className="font-su-kien text-[clamp(1rem,3vh,2rem)] leading-tight tracking-wide text-white drop-shadow-[0_2px_0_rgb(20_83_45/0.6)]">
                    {daNhan ? 'QUÀ ĐÃ VỀ ĐƠN HÀNG!' : `CẢM ƠN ${ten.toUpperCase()} ĐÃ ĐỒNG HÀNH`}
                </p>
                {!daNhan && (
                    <>
                        <p className="font-su-kien text-[clamp(1.8rem,6vh,4rem)] leading-none tracking-wide text-[#fde047] drop-shadow-[0_4px_0_rgb(20_83_45/0.8)]">
                            {(MOC_CHI_TIEU / 1000000).toLocaleString('vi-VN')} TRIỆU
                        </p>
                        <p className="mt-1 text-xs font-semibold text-white/95 sm:text-sm">
                            Chi tiêu đạt mốc <b className="text-[#fde047]">{MOC_CHI_TIEU.toLocaleString('vi-VN')} đ</b> · Tặng bạn <b className="text-[#fde047]">1 mẫu website</b> giá tới {GIA_MAU_QUA.toLocaleString('vi-VN')} đ
                        </p>
                    </>
                )}
                {daNhan && <p className="mt-1 text-sm font-semibold text-white/95">Mẫu quà đã vào Đơn hàng của bạn, tải mã nguồn được ngay. Cảm ơn bạn đã luôn tin chọn Website Design!</p>}
            </div>
            {/* Lưới mẫu để chọn (cuộn trong thẻ) */}
            {!daNhan && (
                <ul className="mx-3 mt-[1.5vh] grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-2 rounded-2xl bg-white/95 p-2 ring-4 ring-[#fde047]/70 sm:mx-5 sm:grid-cols-3 sm:gap-2.5 sm:p-2.5 lg:mx-8 lg:grid-cols-6">
                    {ds.map((m) => (
                        <li key={m.id} className="group/mau relative min-h-0">
                            {/* Xem demo mẫu ở tab mới (thiệp vẫn giữ nguyên để chọn tiếp) */}
                            <a
                                href={`/mau-website/${m.id}/demo`}
                                target="_blank"
                                rel="noreferrer"
                                className="absolute bottom-[3.6rem] left-1.5 z-10 inline-flex items-center gap-1 rounded-full bg-blue-600 px-2.5 py-1 text-[10px] font-bold text-white shadow ring-1 ring-white/40 transition hover:bg-blue-500"
                            >
                                <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                                </svg>
                                Xem demo
                            </a>
                            <button
                                type="button"
                                onClick={() => setChon(m)}
                                aria-pressed={chon?.id === m.id}
                                className={`relative w-full overflow-hidden rounded-xl bg-white text-left ring-2 transition flex h-full flex-col ${chon?.id === m.id ? 'ring-[#16a34a]' : 'ring-transparent hover:ring-[#86efac]'}`}
                            >
                                <img src={m.anh?.[0]} alt="" loading="lazy" className="min-h-0 w-full flex-1 object-cover object-top" />
                                <span className="block truncate px-2 pt-1.5 text-xs font-semibold text-[#0f1b45]">{m.ten}</span>
                                <span className="block px-2 pb-2 text-[11px] text-slate-400 line-through">{m.gia.toLocaleString('vi-VN')} đ</span>
                                {chon?.id === m.id && (
                                    <span className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#16a34a] text-white shadow" aria-hidden="true">
                                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
                                    </span>
                                )}
                            </button>
                        </li>
                    ))}
                    {ds.length === 0 && <li className="col-span-full py-8 text-center text-sm text-slate-500">Bạn đã có hết các mẫu trong mức quà, đội ngũ sẽ liên hệ để đổi quà khác.</li>}
                </ul>
            )}
            {!daNhan && soTrang > 1 && (
                <div className="mx-3 mt-[1vh] flex flex-none items-center justify-between gap-2 text-xs text-white/85 sm:mx-5 lg:mx-8">
                    <span>{tatCaMau.length} mẫu được chọn · đang xem {trang * SO_MOI_TRANG + 1}–{Math.min(tatCaMau.length, (trang + 1) * SO_MOI_TRANG)}</span>
                    <button type="button" onClick={() => setTrang((trang + 1) % soTrang)} className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 font-bold text-white ring-1 ring-white/30 transition hover:bg-white/25">
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" />
                        </svg>
                        Xem mẫu khác
                    </button>
                </div>
            )}
            {mau && (
                <div className="mx-3 mt-[2vh] flex items-center gap-3 rounded-2xl bg-white p-3 ring-4 ring-[#fde047]/70 sm:mx-auto sm:w-full sm:max-w-xl">
                    <img src={mau.anh?.[0]} alt="" className="h-16 w-24 flex-none rounded-lg object-cover object-top" />
                    <div className="min-w-0">
                        <p className="truncate font-bold text-[#0f1b45]">{mau.ten}</p>
                        <p className="text-sm">
                            <span className="font-extrabold text-[#16a34a]">Miễn phí</span> <span className="text-slate-400 line-through">{mau.gia.toLocaleString('vi-VN')} đ</span>
                        </p>
                    </div>
                </div>
            )}
            <div className="flex flex-none items-center gap-2 px-3 pb-[2vh] pt-[1.5vh] sm:px-5 lg:px-8">
                {daNhan ? (
                    <Link to="/tai-khoan/don-hang" onClick={onDong} className="flex-1 rounded-xl bg-[#facc15] py-3 text-center text-sm font-extrabold text-[#14532d] shadow-[0_6px_0_#a16207] transition hover:brightness-105 active:translate-y-0.5 active:shadow-none">
                        Xem trong Đơn hàng
                    </Link>
                ) : (
                    <button type="button" disabled={!chon} onClick={nhan} className="flex-1 truncate rounded-xl bg-[#facc15] px-4 py-3 text-sm font-extrabold text-[#14532d] shadow-[0_6px_0_#a16207] transition hover:brightness-105 active:translate-y-0.5 active:shadow-none disabled:bg-white/25 disabled:text-white disabled:shadow-none">
                        {chon ? `🎁 Nhận "${chon.ten}"` : 'Chọn 1 mẫu để nhận'}
                    </button>
                )}
                <button type="button" onClick={onDong} className="rounded-xl px-5 py-3 text-sm font-semibold text-white/85 transition hover:bg-white/10">
                    {daNhan ? 'Đóng' : 'Để sau'}
                </button>
            </div>
        </div>
    );
}

function ThiepQua() {
    const { user, laAdmin } = useTaiKhoan();
    const { donCuaToi } = useDonHang();
    const [voucher, setVoucher] = useState(null);
    const [moSN, setMoSN] = useState(false);
    // Thiệp chọn quà đang mở: lưu khóa "đã xem" lúc mở (nhận quà xong số quà đổi, thiệp vẫn mở tới khi khách đóng)
    const [khoaQuaMo, setKhoaQuaMo] = useState(null);

    // Mở web đúng ngày sinh: tạo voucher (nếu chưa có) và tự mở thiệp 1 lần
    const email = user?.email;
    useEffect(() => {
        if (!user || laAdmin) return setVoucher(null);
        const v = nhanVoucherSinhNhat(user);
        setVoucher(v);
        // Tài khoản đang test sinh nhật: lần nào vào web cũng mở thiệp
        if (v && !v.daDung && (user.testSinhNhat || !daXemThiep(`sn-${email}-${v.ma}`))) setMoSN(true);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [email, user?.ngaySinh, user?.testSinhNhat, laAdmin]);

    // Trang khác (vd Tổng quan tài khoản) gọi mở lại thiệp sinh nhật
    useEffect(() => {
        const mo = () => voucher && setMoSN(true);
        window.addEventListener(SU_KIEN_MO_THIEP, mo);
        return () => window.removeEventListener(SU_KIEN_MO_THIEP, mo);
    }, [voucher]);

    // Quà chi tiêu: còn quà chưa chọn thì tự mở thiệp chọn mẫu 1 lần (khóa theo số quà đã nhận: đủ mốc tiếp theo lại tự mở)
    const soQua = user && !laAdmin ? quaConNo(donCuaToi, email) : 0;
    const khoaQua = `chon-qua-${email}-${quaDaNhan(donCuaToi, email).length}`;
    useEffect(() => {
        if (soQua > 0 && !daXemThiep(khoaQua)) setKhoaQuaMo(khoaQua);
    }, [soQua, khoaQua]);
    useEffect(() => {
        const mo = () => soQua > 0 && setKhoaQuaMo(khoaQua);
        window.addEventListener(SU_KIEN_MO_CHON_QUA, mo);
        return () => window.removeEventListener(SU_KIEN_MO_CHON_QUA, mo);
    }, [soQua, khoaQua]);

    if (!user || laAdmin) return null;

    let thiep = null;
    let loai = 'sn';
    let khoa = '';
    if (moSN && voucher) {
        const dong = () => {
            danhDauXemThiep(`sn-${email}-${voucher.ma}`);
            setMoSN(false);
        };
        thiep = <ThiepSinhNhat ten={user.hoTen} voucher={voucher} onDong={dong} />;
        khoa = voucher.ma;
    } else {
        if (khoaQuaMo) {
            const dong = () => {
                danhDauXemThiep(khoaQuaMo);
                setKhoaQuaMo(null);
            };
            thiep = <ThiepTriAn ten={user.hoTen} email={email} onDong={dong} />;
            loai = 'qua';
            khoa = khoaQuaMo;
        }
    }
    if (!thiep) return null;

    // key: đổi sang thiệp khác (vd đóng thiệp sinh nhật → thiệp quà) thì chạy lại intro phong bì từ đầu
    return (
        <IntroThiep key={khoa} loai={loai}>
            {thiep}
        </IntroThiep>
    );
}

// MÀN INTRO: phủ kín màn hình nền hồng (sinh nhật) / trời xanh (quà tri ân), giấy màu rơi, dòng chữ chào + phong bì rung rinh.
// Bấm phong bì (hoặc chờ 2,5 giây): nắp lật mở, thiệp nhỏ trượt lên khỏi phong bì → hiện thiệp đầy đủ (children) trên cùng nền.
// Phong bì tự vẽ bằng CSS: mặt sau, thiệp, túi trước (clip-path), nắp tam giác (lật quanh mép trên), dấu niêm phong
function IntroThiep({ loai, children }) {
    const [buoc, setBuoc] = useState(0); // 0 phong bì đóng, 1 đang mở, 2 hiện thiệp
    const sn = loai === 'sn';
    // NHẠC SINH NHẬT (utils/nhacSinhNhat.js – Happy Birthday kiểu hộp nhạc, phát 1 lần không lặp): bật khi khách chạm phong bì
    // (trình duyệt chỉ cho phát sau khi bấm), đóng thiệp thì dừng
    const dungNhac = useRef(null);
    useEffect(() => () => dungNhac.current?.(), []);
    const moPhongBi = () => {
        if (sn && !dungNhac.current) dungNhac.current = batNhac({ lap: false });
        setBuoc((b) => b || 1);
    };
    // Phong bì chỉ mở khi khách bấm / chạm (không tự mở)
    // Chuyển cảnh liền mạch: phong bì mở (bước 1) → 0,95 s sau cả cụm phong bì zoom lan ra + mờ dần (bước 1.5)
    // → 0,4 s sau hiện thiệp, thiệp phóng to ra từ chỗ lá thư (lớp .thiep-mo-rong)
    useEffect(() => {
        if (buoc !== 1 && buoc !== 1.5) return;
        const t = setTimeout(() => setBuoc(buoc === 1 ? 1.5 : 2), buoc === 1 ? 950 : 380);
        return () => clearTimeout(t);
    }, [buoc]);
    // Nền intro: sinh nhật = 1 màu xanh navy đậm của web (đơn sắc, không chói); tri ân = trời xanh chuyển cỏ xanh lá
    // tri ân: trời đêm xanh chuyển cỏ xanh lá, trùng màu thẻ cảm ơn bên trong để chuyển cảnh không bị khựng
    const nen = sn ? 'bg-[#0f1b45]' : 'bg-linear-to-b from-[#1e3a8a] via-[#1d4ed8] to-[#16a34a]';
    const [nhat, vua, dam] = sn ? ['#fdf2f8', '#f9a8d4', '#db2777'] : ['#f0fdf4', '#86efac', '#16a34a'];
    const mo = buoc >= 1;

    return (
        <div className={`fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto ${sn ? 'p-4' : 'p-0'} ${nen}`} role="dialog" aria-modal="true" aria-label="Thiệp quà tặng">
            <GiayMau />
            {buoc === 2 ? (
                <div className="thiep-mo-rong flex w-full justify-center">{children}</div>
            ) : (
                <div className={`relative flex flex-col items-center text-center transition duration-[380ms] ease-in ${buoc === 1.5 ? 'scale-[1.35] opacity-0 blur-[2px]' : ''}`}>
                    <p className="intro-chu text-xs font-extrabold uppercase tracking-[0.35em] text-white/90">Website Design</p>
                    <h2 className="intro-chu mt-3 font-sticker text-[clamp(2.2rem,6vw,3.6rem)] font-extrabold leading-tight text-white drop-shadow-[0_4px_0_rgb(0_0_0/0.15)]" style={{ animationDelay: '0.15s' }}>
                        {sn ? 'Có lời chúc dành cho bạn!' : 'Bạn có một món quà!'}
                    </h2>
                    {/* Phong bì */}
                    <button type="button" onClick={moPhongBi} aria-label="Mở thiệp" className={`relative mt-36 h-48 w-80 max-w-[85vw] ${mo ? '' : 'phong-bi-rung'}`} style={{ perspective: '900px' }}>
                        {/* mặt sau */}
                        <span className="absolute inset-0 rounded-2xl shadow-[0_25px_50px_-15px_rgb(0_0_0/0.35)]" style={{ background: vua }} />
                        {/* thiệp bên trong: trượt lên khi mở */}
                        <span
                            className={`absolute inset-x-5 top-3 z-10 flex h-40 flex-col items-center rounded-xl bg-white pt-5 shadow-md transition duration-700 ease-out ${mo ? '-translate-y-28 opacity-100' : 'opacity-0'}`}
                            style={{ transitionDelay: mo ? '350ms' : '0ms' }}
                        >
                            <span className="font-co-chu text-2xl" style={{ color: dam }}>{sn ? 'Chúc mừng sinh nhật' : 'Quà tri ân'}</span>
                            <span className="mt-1 text-2xl" aria-hidden="true">{sn ? '🎂🎈🎉' : '🎁✨🎉'}</span>
                        </span>
                        {/* túi trước */}
                        <span className="absolute inset-0 z-20 rounded-2xl [clip-path:polygon(0_28%,50%_62%,100%_28%,100%_100%,0_100%)]" style={{ background: nhat }} />
                        {/* nắp: lật ra sau khi mở, nằm dưới thiệp */}
                        <span
                            className={`absolute inset-x-0 top-0 h-[62%] origin-top rounded-t-2xl transition-transform duration-500 [clip-path:polygon(0_0,100%_0,50%_100%)] ${mo ? 'z-0 [transform:rotateX(180deg)]' : 'z-30'}`}
                            style={{ background: `linear-gradient(180deg, ${vua}, ${dam})` }}
                        />
                        {/* niêm phong */}
                        <span
                            className={`absolute left-1/2 top-[52%] z-40 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl shadow-lg ring-4 transition duration-300 ${mo ? 'scale-0 opacity-0' : ''}`}
                            style={{ '--tw-ring-color': vua }}
                            aria-hidden="true"
                        >
                            {sn ? '🎂' : '🎁'}
                        </span>
                    </button>
                    <p className={`mt-8 text-sm font-semibold text-white/90 transition ${mo ? 'opacity-0' : 'animate-pulse'}`}>Chạm vào phong bì để mở thiệp</p>
                </div>
            )}
        </div>
    );
}

export default ThiepQua;
