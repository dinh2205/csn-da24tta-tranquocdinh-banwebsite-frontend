import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import mauWeb from '../../data/mauWeb';
import { chonQua, moHopQua, moLaThu } from '../../utils/amThanhQua';
import { tungGiay } from '../../utils/tungGiay';
import logo from '../../assets/logo-website-design.webp';
import nenMoQua from '../../assets/nen-gio-hang.webp';
import { batNhacThienNhien, tatNhacThienNhien } from '../../utils/nhacThienNhien';
import { tamDungGiangSinh, tiepTucGiangSinh } from '../../utils/amThanhGiangSinh';

// Đang mở thiệp (sinh nhật / tri ân / xem lại quà): tạm dừng nhạc Giáng Sinh, đóng thiệp thì phát tiếp
function TamDungNhacNoel() {
    useEffect(() => {
        tamDungGiangSinh();
        return () => tiepTucGiangSinh();
    }, []);
    return null;
}
import nhacSinhNhat from '../../assets/am-thanh/nhac-sinh-nhat.mp3';
import { GIA_MAU_QUA, GIAM_SINH_NHAT, MOC_CHI_TIEU, danhDauXemThiep, daXemThiep, comboQua, mauChonQua, nhanVoucherSinhNhat, quaConNo, quaDaNhan, ghiMauSinhNhat, voucherSinhNhat } from '../../data/quaTang';

// THIỆP QUÀ hiện giữa màn hình khi khách mở web (đặt trong MainLayout):
//  - Thiệp sinh nhật: đúng ngày sinh thì web tự tạo tặng 1 mẫu + voucher giảm 30% đơn từ 500k (data/quaTang.js) và mở thiệp kèm mã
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
// Lưới chọn MẪU TẶNG SINH NHẬT (trong thiệp): 6 mẫu / lượt (giá tới GIA_MAU_QUA, chưa có), nút đổi lượt, Xem demo, bấm "Nhận"
function ChonMauSinhNhat({ email, ten, voucher, onQuayLai, onNhan }) {
    const { donCuaToi, tangMau } = useDonHang();
    const ds = mauChonQua(mauWeb, donCuaToi, email);
    const [trang, setTrang] = useState(0);
    const [chon, setChon] = useState(null);
    const soTrang = Math.max(1, Math.ceil(ds.length / 6));
    const hien = ds.slice(trang * 6, trang * 6 + 6);
    const nhan = () => {
        // Chặn nhận 2 lần (vd mở thiệp lại từ trang Tổng quan): voucher đã có mauQua thì thôi
        if (voucherSinhNhat(email).find((v) => v.ma === voucher.ma)?.mauQua) return onQuayLai();
        const maDon = tangMau(email, ten, chon, true);
        ghiMauSinhNhat(email, voucher.ma, chon, maDon);
        danhDauXemThiep(`qua-${maDon}`);
        onNhan(chon);
    };
    return (
        <div className="relative w-full max-w-2xl rounded-[2rem] bg-linear-to-b from-[#7dd3fc] via-[#c4b5fd] to-[#f472b6] p-4 shadow-[0_30px_80px_-20px_rgb(124_58_237/0.6)] sm:p-6">
            <div className="text-center">
                <p className="font-sticker text-3xl font-extrabold text-[#ff4fa3] [-webkit-text-stroke:4px_#fff] [paint-order:stroke_fill]">🎁 Chọn mẫu quà sinh nhật</p>
                <p className="mt-1 text-sm font-semibold text-violet-900">Chọn 1 mẫu, nhận miễn phí vào Đơn hàng</p>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 rounded-2xl bg-white/90 p-2.5 sm:grid-cols-3">
                {hien.map((m) => (
                    <li key={m.id} className="relative">
                        <a href={`/mau-website/${m.id}/demo`} target="_blank" rel="noreferrer" className="absolute bottom-[3.6rem] left-1.5 z-10 rounded-full bg-blue-600 px-2.5 py-1 text-[10px] font-bold text-white shadow hover:bg-blue-500">
                            Xem demo
                        </a>
                        <button type="button" onClick={() => setChon(m)} aria-pressed={chon?.id === m.id} className={`relative w-full overflow-hidden rounded-xl bg-white text-left ring-2 transition ${chon?.id === m.id ? 'ring-[#ec4899]' : 'ring-transparent hover:ring-[#f9a8d4]'}`}>
                            <img src={m.anh?.[0]} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
                            <span className="block truncate px-2 pt-1.5 text-xs font-semibold text-[#0f1b45]">{m.ten}</span>
                            <span className="block px-2 pb-2 text-[11px] text-slate-400 line-through">{m.gia.toLocaleString('vi-VN')} đ</span>
                            {chon?.id === m.id && <span className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#ec4899] text-xs font-black text-white shadow">✓</span>}
                        </button>
                    </li>
                ))}
            </ul>
            <div className="mt-3 flex items-center justify-between gap-2 text-sm font-bold">
                <button type="button" onClick={onQuayLai} className="rounded-full bg-white px-4 py-2 text-[#6b21a8] shadow-md transition hover:bg-violet-50">← Quay lại thiệp</button>
                {soTrang > 1 && (
                    <button type="button" onClick={() => setTrang((trang + 1) % soTrang)} className="rounded-full bg-[#6b21a8] px-4 py-2 text-white shadow-md transition hover:bg-[#7e22ce]">
                        ↻ Xem mẫu khác
                    </button>
                )}
            </div>
            <button type="button" disabled={!chon} onClick={nhan} className="mt-3 w-full truncate rounded-xl bg-linear-to-r from-[#ec4899] to-[#a855f7] px-4 py-3.5 text-base font-extrabold text-white shadow-lg transition hover:brightness-110 disabled:opacity-50">
                {chon ? `🎁 Nhận "${chon.ten}"` : 'Chọn 1 mẫu để nhận'}
            </button>
        </div>
    );
}

function ThiepSinhNhat({ ten, voucher, onDong }) {
    const { user } = useTaiKhoan();
    // buoc: 'thiep' → 'chon' (lưới chọn mẫu) → 'mo' (màn mở quà, ManMoQua)
    const [buoc, setBuoc] = useState('thiep');
    const [mauMoi, setMauMoi] = useState(null);
    // Đọc lại từ bộ nhớ (không tin bản voucher cũ trong state): đã nhận mẫu tặng thì không cho chọn nữa
    const daNhanMau = voucherSinhNhat(user.email).find((v) => v.ma === voucher.ma)?.mauQua || voucher.mauQua || mauMoi;
    if (buoc === 'chon') return <ChonMauSinhNhat email={user.email} ten={ten} voucher={voucher} onQuayLai={() => setBuoc('thiep')} onNhan={(m) => { setMauMoi(m); setBuoc('mo'); }} />;
    if (buoc === 'mo') return <ManMoQua mau={mauMoi} onXong={onDong} loai="sn" />;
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
                        <p className="font-sticker text-sm font-extrabold uppercase leading-none">Tặng</p>
                        <p className="font-sticker text-4xl font-extrabold leading-none drop-shadow-[0_3px_0_rgb(49_46_129/0.4)]">1 MẪU</p>
                        <p className="text-[11px] font-bold">website miễn phí</p>
                    </div>
                    <div className={`${kieuPhieu} mb-3 rotate-[5deg] bg-linear-to-br from-[#f472b6] to-[#a855f7] text-center`}>
                        <p className="font-sticker text-sm font-extrabold uppercase leading-none">+ Giảm</p>
                        <p className="font-sticker text-4xl font-extrabold leading-none drop-shadow-[0_3px_0_rgb(131_24_67/0.4)]">{GIAM_SINH_NHAT}%</p>
                        <p className="text-[11px] font-bold">đơn từ 500k</p>
                    </div>
                </div>
            </div>

            {/* Lời chúc + nút: khung trắng mờ */}
            <div className="relative mx-4 mb-4 mt-4 rounded-3xl bg-white/85 p-4 text-center shadow-lg backdrop-blur-sm">
                {/* Ô mã quà rõ ràng: viền đứt hồng + nút "Sao chép mã" to (khách dễ thấy, không tưởng là hình) */}
                <div className="mb-3 flex items-center gap-3 rounded-2xl border-2 border-dashed border-pink-300 bg-pink-50 p-2 pl-4 text-left">
                    <span className="min-w-0 flex-1">
                        <span className="block text-[10px] font-extrabold uppercase tracking-widest text-pink-500">Mã giảm {GIAM_SINH_NHAT}% sinh nhật</span>
                        <span className="block truncate font-mono text-xl font-black tracking-wider text-[#0f1b45]">{voucher.ma}</span>
                    </span>
                    <NutChep ma={voucher.ma} />
                </div>
                <p className="text-sm leading-relaxed text-slate-600">
                    Chúc bạn tuổi mới thật nhiều niềm vui, sức khỏe và mọi dự án đều thành công rực rỡ!
                </p>
                <p className="mt-1 text-[11px] text-slate-400">Mã giảm {GIAM_SINH_NHAT}% cho 1 đơn từ 500.000 đ · Dùng 1 lần · Hạn dùng đến {dinhDangNgay(voucher.hetHan)}</p>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                    {daNhanMau ? (
                        <Link to="/tai-khoan/don-hang" onClick={onDong} className="flex-1 truncate rounded-xl bg-linear-to-r from-[#ec4899] to-[#a855f7] px-3 py-3 text-center text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgb(168_85_247/0.8)] transition hover:brightness-110">
                            ✓ Đã nhận mẫu "{daNhanMau.ten}" · Xem đơn hàng
                        </Link>
                    ) : (
                        <button type="button" onClick={() => setBuoc('chon')} className="flex-1 rounded-xl bg-linear-to-r from-[#ec4899] to-[#a855f7] py-3 text-center text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgb(168_85_247/0.8)] transition hover:brightness-110 active:scale-95">
                            🎁 Chọn mẫu quà tặng
                        </button>
                    )}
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

// MÀN MỞ QUÀ sau khi chọn mẫu, kiểu HỘP QUÀ: nền xanh (ảnh nền giỏ hàng), mỗi mẫu nằm trong 1 hộp có nắp + ruy băng mảnh + logo.
// Ruy băng rút lên, logo mờ đi → nắp tách đôi trượt sang 2 bên để lộ mẫu (index.css .hop-qua), giấy + ruy băng bắn tung ra (utils/tungGiay.js) kèm tiếng bật nhẹ và chuông.
// Màu theo loại quà: tri ân VIP = nắp xanh navy + ruy băng vàng, sinh nhật = nắp trắng + ruy băng hồng.
// Nút "Xem trong Đơn hàng" → đóng thiệp, sang trang Đơn hàng; "Đóng" → đóng thiệp
const MAU_MO_QUA = {
    vip: { nap: '#0f2a6b', ruy: '#fbc02d', chuNut: '#0b1735', giay: ['#fbc02d', '#ffe082', '#ffffff', '#ffffff', '#0f2a6b', '#ff8a3d'] },
    sn: { nap: '#ffffff', ruy: '#db2777', chuNut: '#ffffff', giay: ['#db2777', '#f9a8d4', '#ffffff', '#ffffff', '#fbc02d', '#7c3aed'] },
};
const LUC_MO_NAP = 1300; // ms, khớp với độ trễ của .hop-qua-nap
function ManMoQua({ mau, onXong, loai = 'vip' }) {
    const dsQua = Array.isArray(mau) ? mau : [mau];
    const t = MAU_MO_QUA[loai] ?? MAU_MO_QUA.vip;
    const [daMo, setDaMo] = useState(false);
    const luoi = useRef(null);
    const giay = useRef(null);
    useEffect(() => {
        let dungGiay;
        const h = setTimeout(() => {
            setDaMo(true);
            moHopQua();
            // Giấy bật ra từ giữa từng hộp, đúng lúc nắp hộp đó vừa hé
            const cacHop = [...(luoi.current?.children ?? [])].map((o, i) => {
                const k = o.getBoundingClientRect();
                return { x: k.left + k.width / 2, y: k.top + k.height / 2, tre: 0.12 + i * 0.18 };
            });
            dungGiay = tungGiay(giay.current, cacHop, (MAU_MO_QUA[loai] ?? MAU_MO_QUA.vip).giay);
        }, LUC_MO_NAP);
        return () => {
            clearTimeout(h);
            dungGiay?.();
        };
    }, [loai]);
    // fixed inset-0 + createPortal ra thẳng <body>: phủ kín cả màn hình
    return createPortal(
        <div className="fixed inset-0 z-[75] overflow-y-auto bg-[#0f7fe8] bg-cover bg-center" style={{ backgroundImage: `url(${nenMoQua})` }}>
            <canvas ref={giay} className="pointer-events-none fixed inset-0 z-10 h-full w-full" aria-hidden="true" />
            <div className="flex min-h-full flex-col items-center justify-center px-4 py-6 text-center">
                <p aria-live="polite" className="text-[clamp(1.2rem,min(4.4vh,6.2vw),2.5rem)] font-extrabold text-white [text-shadow:0_2px_10px_rgb(3_40_110/0.55)]">
                    {!daMo ? 'Đang mở quà của bạn' : loai === 'sn' ? 'Quà sinh nhật của bạn' : 'Quà tri ân dành cho bạn'}
                </p>
                <div ref={luoi} className={`mt-[3vh] grid w-full gap-4 sm:gap-6 ${dsQua.length > 1 ? 'max-w-4xl sm:grid-cols-2' : 'max-w-xl'}`}>
                    {dsQua.map((m, i) => (
                        <div key={m.id} className="hop-qua relative overflow-hidden rounded-xl bg-white shadow-[0_24px_50px_-16px_rgb(3_30_90/0.65)]" style={{ '--tre': `${i * 0.18}s` }}>
                            {/* Mẫu nằm sẵn bên trong hộp */}
                            <div className={`overflow-hidden ${dsQua.length > 1 ? 'max-h-[21vh] sm:max-h-[32vh]' : 'max-h-[42vh]'}`}>
                                <img src={m.anh?.[0]} alt={m.ten} className="hop-qua-anh aspect-[16/9] w-full object-cover object-top" />
                            </div>
                            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 py-3 text-left">
                                <p className="min-w-0 truncate text-base font-bold text-slate-900">{m.ten}</p>
                                <p className="flex items-center gap-2 text-sm">
                                    <span className="text-slate-500 line-through">{m.gia.toLocaleString('vi-VN')} đ</span>
                                    <span className="font-bold text-emerald-700">Miễn phí</span>
                                </p>
                            </div>
                            {/* Nắp hộp: 2 nửa, ruy băng dọc che khe giữa, logo */}
                            <div className="hop-qua-vo pointer-events-none absolute inset-0" aria-hidden="true">
                                <span className="hop-qua-nap hop-qua-trai absolute inset-y-0 left-0 w-1/2" style={{ background: t.nap }} />
                                <span className="hop-qua-nap hop-qua-phai absolute inset-y-0 right-0 w-1/2" style={{ background: t.nap }} />
                                <span className="hop-qua-ruy absolute inset-y-0 left-1/2 w-4 -translate-x-1/2" style={{ background: t.ruy }} />
                                <span className="hop-qua-logo absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg px-5 py-3" style={{ background: t.nap }}>
                                    <img src={logo} alt="" className="h-12 w-auto" />
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
                {/* Chừa sẵn chỗ cho nút để lúc hiện ra khung quà không bị đẩy lên */}
                <div className={`mt-[3vh] flex flex-wrap items-center justify-center gap-3 transition-opacity delay-700 duration-500 ${daMo ? '' : 'invisible opacity-0'}`}>
                    <Link to="/tai-khoan/don-hang" onClick={onXong} className="rounded-lg px-7 py-3 text-base font-bold transition hover:brightness-110" style={{ background: t.ruy, color: t.chuNut }}>
                        Xem trong Đơn hàng
                    </Link>
                    <button type="button" onClick={onXong} className="rounded-lg bg-white px-7 py-3 text-base font-bold text-[#0f2a6b] transition hover:bg-slate-100">
                        Đóng
                    </button>
                </div>
            </div>
        </div>,
        document.body
    );
}

function ThiepTriAn({ ten, email, onDong }) {
    // Nhạc dạo thiên nhiên nhẹ (hợp âm đệm, đàn hạc thưa, chim hót, gió thoảng) suốt lúc xem thiệp; có nút tắt; mở quà / đóng thì nhỏ dần rồi tắt
    const [tatNhac, setTatNhac] = useState(false);
    // Khách chọn 1 COMBO 2 mẫu (data/quaTang.js comboQua) → "Nhận mẫu này" tạo đơn quà 0 đ; xong hiện mẫu vừa nhận + nút xem Đơn hàng
    const { donCuaToi, tangMau } = useDonHang();
    const [chon, setChon] = useState(null);
    const [daNhan, setDaNhan] = useState(null);
    // Chỉ 6 combo cố định (không đổi lượt)
    const ds = comboQua(mauWeb, donCuaToi, email).slice(0, 6);
    // Bấm "Nhận": lưu quà ngay, rồi chạy màn MỞ QUÀ (nắp hộp mở, giấy bắn tung + tiếng chuông → hiện mẫu đã chọn)
    const [moQua, setMoQua] = useState(null);
    const nhan = () => {
        const ma = tangMau(email, ten, chon);
        danhDauXemThiep(`qua-${ma}`);
        setMoQua(chon);
    };
    const mau = daNhan;
    useEffect(() => {
        if (moQua || tatNhac) return undefined;
        batNhacThienNhien();
        // trình duyệt chặn tự phát khi chưa bấm gì: bấm lần đầu bất kỳ đâu trên thiệp thì phát
        const go = () => batNhacThienNhien();
        window.addEventListener('pointerdown', go, { once: true });
        return () => {
            window.removeEventListener('pointerdown', go);
            tatNhacThienNhien();
        };
    }, [moQua, tatNhac]);
    if (moQua)
        return (
            <ManMoQua mau={moQua} onXong={onDong} loai="vip" />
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
                {/* nút loa: tắt / bật nhạc dạo thiên nhiên */}
                <button type="button" onClick={() => setTatNhac(!tatNhac)} aria-pressed={!tatNhac} aria-label={tatNhac ? 'Bật nhạc nền' : 'Tắt nhạc nền'} title={tatNhac ? 'Bật nhạc' : 'Tắt nhạc'} className="absolute right-14 top-3 z-10 rounded-full bg-white/20 p-1.5 text-white transition hover:bg-white/35">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M11 5 6 9H2v6h4l5 4V5Z" fill="currentColor" />
                        {tatNhac ? <path d="m23 9-6 6M17 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />}
                    </svg>
                </button>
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

            {/* CHỮ CHÍNH: nhãn VIP nhỏ → lời cảm ơn trắng → dải ruy băng vàng "3,5 TRIỆU" (mép cắt đuôi én, hơi nghiêng)
                → 2 viên thông tin (mốc chi tiêu, quà tặng) + dòng nhắc chọn combo. Tự xuống dòng, không tràn ra ngoài */}
            <div className="relative flex-none px-4 pt-[1.2vh] text-center">
                {!daNhan && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14532d]/70 px-3 py-0.5 text-[11px] font-black uppercase tracking-[0.2em] text-[#fde047] ring-1 ring-[#fde047]/50">
                        ★ Khách hàng VIP ★
                    </span>
                )}
                <p className="font-su-kien mt-1 text-[clamp(1.1rem,3.2vh,2.2rem)] leading-tight tracking-wide text-white drop-shadow-[0_2px_0_rgb(20_83_45/0.6)]">
                    {daNhan ? 'QUÀ ĐÃ VỀ ĐƠN HÀNG!' : `CẢM ƠN ${ten.toUpperCase()} ĐÃ ĐỒNG HÀNH`}
                </p>
                {!daNhan && (
                    <>
                        <div className="relative mx-auto mt-1 w-fit -rotate-2">
                            <span className="absolute inset-0 translate-y-1.5 bg-[#a16207] [clip-path:polygon(0_0,100%_0,94%_50%,100%_100%,0_100%,6%_50%)]" aria-hidden="true" />
                            <p className="font-su-kien relative bg-[#fde047] px-[clamp(2rem,5vw,4rem)] py-0.5 text-[clamp(1.8rem,6vh,4rem)] leading-tight tracking-wider text-[#14532d] [clip-path:polygon(0_0,100%_0,94%_50%,100%_100%,0_100%,6%_50%)]">
                                {(MOC_CHI_TIEU / 1000000).toLocaleString('vi-VN')} TRIỆU
                            </p>
                        </div>
                        <div className="mx-auto mt-2 flex max-w-3xl flex-wrap items-center justify-center gap-2 text-xs font-semibold sm:text-sm">
                            <span className="rounded-full bg-white/15 px-3 py-1 text-white ring-1 ring-white/25">
                                Chi tiêu đạt mốc <b className="text-[#fde047]">{MOC_CHI_TIEU.toLocaleString('vi-VN')} đ</b>
                            </span>
                            <span className="rounded-full bg-[#fde047] px-3 py-1 font-bold text-[#14532d] shadow-[0_3px_0_#a16207]">
                                🎁 Tặng 1 combo 2 mẫu website
                            </span>
                        </div>
                        <p className="mt-1.5 text-xs font-semibold text-white/90 sm:text-sm">Chọn 1 trong 6 combo bên dưới ↓</p>
                    </>
                )}
                {daNhan && <p className="mt-1 text-sm font-semibold text-white/95">Mẫu quà đã vào Đơn hàng của bạn, tải mã nguồn được ngay. Cảm ơn bạn đã luôn tin chọn Website Design!</p>}
            </div>
            {/* 6 COMBO bày như ẢNH SẢN PHẨM TRƯNG BÀY: trên tấm khăn picnic kẻ ô giữa bãi cỏ, mỗi combo = 2 trang web chồng lệch 3D
                đặt trên BỤC GỖ TRÒN, tên combo chữ cong phía trên, HUY HIỆU tròn răng cưa "COMBO n" bên cạnh.
                Rê chuột nâng lên + xòe; chọn thì nảy, viền vàng phát sáng, lấp lánh bung ra (index.css .combo-3d, .buc-go) */}
            {!daNhan && (
                <div className="relative mx-auto mb-[2vh] mt-[1vh] min-h-0 w-full max-w-5xl flex-1 px-2 sm:px-6">
                    {/* khăn picnic kẻ ô vàng nhạt, mép lượn */}
                    <span className="khan-picnic pointer-events-none absolute inset-x-[2%] bottom-0 top-[12%] rounded-[45%_55%_40%_60%/18%_22%_14%_20%]" aria-hidden="true" />
                    {['left-[1%] bottom-[4%]', 'right-[2%] bottom-[10%]', 'left-[48%] bottom-[1%]', 'right-[30%] top-[6%]'].map((v) => (
                        <span key={v} className={`pointer-events-none absolute text-xl ${v}`} aria-hidden="true">🌼</span>
                    ))}
                    <ul className="relative grid h-full auto-rows-fr grid-cols-2 gap-x-4 gap-y-3 overflow-y-auto px-1 py-3 lg:grid-cols-3 lg:grid-rows-2 lg:gap-x-10 lg:gap-y-6 lg:overflow-visible">
                        {ds.map((combo, j) => {
                            const daChon = chon && chon[0].id === combo[0].id;
                            const ten = combo.map((m) => m.ten.split(' – ')[0]).join(' + ');
                            return (
                                <li key={combo[0].id} className="relative mx-auto min-h-[10rem] w-full max-w-[17rem]" style={{ perspective: '1100px' }}>
                                    <button
                                        type="button"
                                        onClick={() => { setChon(combo); chonQua(); }}
                                        aria-pressed={!!daChon}
                                        aria-label={`Combo ${j + 1}: ${ten}`}
                                        className={`combo-3d group relative flex h-full w-full flex-col items-center text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#facc15] ${daChon ? 'combo-chon' : ''}`}
                                        style={{ animationDelay: `${j * 0.08}s` }}
                                    >
                                        {/* tên combo trên RUY BĂNG cong: dải vàng 2 đuôi cắt chữ V, chữ xanh thông đậm (chữ gọn, không bị bóp méo) */}
                                        <svg viewBox="0 0 320 58" className="relative z-10 h-[2.9rem] w-[96%] flex-none overflow-visible drop-shadow-[0_4px_4px_rgb(0_0_0/0.3)]" aria-hidden="true">
                                            <defs>
                                                <path id={`cong-${j}`} d="M30 44 Q160 6 290 44" />
                                            </defs>
                                            {/* 2 đuôi ruy băng */}
                                            <path d="M6 30 L34 26 L36 52 L8 56 L18 43Z" fill="#ca8a04" />
                                            <path d="M314 30 L286 26 L284 52 L312 56 L302 43Z" fill="#ca8a04" />
                                            {/* thân ruy băng: dải dày theo đường cong + viền sáng */}
                                            <path d="M30 44 Q160 6 290 44" fill="none" stroke="#a16207" strokeWidth="30" strokeLinecap="butt" />
                                            <path d="M30 42 Q160 4 290 42" fill="none" stroke="#facc15" strokeWidth="26" strokeLinecap="butt" />
                                            <path d="M30 33 Q160 -5 290 33" fill="none" stroke="#fef08a" strokeWidth="2" opacity="0.8" />
                                            <text fontFamily="Be Vietnam Pro, sans-serif" fontSize={ten.length > 30 ? 12.5 : 14} fontWeight="800" fill="#14532d" textAnchor="middle" dy="5">
                                                <textPath href={`#cong-${j}`} startOffset="50%">{ten.length > 38 ? `${ten.slice(0, 37)}…` : ten}</textPath>
                                            </text>
                                        </svg>
                                        {/* 2 trang web chồng lệch */}
                                        <span className="relative -mt-1 min-h-0 w-[86%] flex-1">
                                            <img src={combo[1].anh?.[0]} alt="" loading="lazy" className="combo-sau absolute right-0 top-0 h-[86%] w-[76%] rounded-xl object-cover object-top shadow-[0_14px_30px_-10px_rgb(0_0_0/0.55)] ring-2 ring-white/80" />
                                            <img src={combo[0].anh?.[0]} alt="" loading="lazy" className="combo-truoc absolute bottom-[6%] left-0 h-[86%] w-[76%] rounded-xl object-cover object-top shadow-[0_20px_36px_-12px_rgb(0_0_0/0.65)] ring-2 ring-white" />
                                        </span>
                                        {/* bục gỗ tròn */}
                                        <span className="buc-go relative -mt-[6%] h-[18%] min-h-6 w-[92%] flex-none" aria-hidden="true" />
                                        {/* huy hiệu tròn răng cưa: COMBO n + giá gạch */}
                                        <span className="huy-hieu absolute -left-1 bottom-[14%] z-20 flex h-16 w-16 flex-col items-center justify-center text-center text-white sm:h-[4.6rem] sm:w-[4.6rem]">
                                            <span className="text-[9px] font-extrabold uppercase leading-none tracking-wider">Combo</span>
                                            <span className="font-sticker text-2xl font-extrabold leading-none sm:text-3xl">{j + 1}</span>
                                            <span className="text-[8px] font-bold leading-none line-through opacity-85">{Math.round((combo[0].gia + combo[1].gia) / 1000)}k</span>
                                        </span>
                                        {daChon && (
                                            <>
                                                <span className="absolute right-[4%] top-[18%] z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#facc15] text-[#14532d] shadow-lg ring-4 ring-white" aria-hidden="true">
                                                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
                                                </span>
                                                <span className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-0 w-0" aria-hidden="true">
                                                    {Array.from({ length: 10 }, (_, k) => (
                                                        <span key={k} className="tim-bay absolute select-none" style={{ '--x': `${Math.cos((k / 10) * 6.28) * 130}px`, '--y': `${Math.sin((k / 10) * 6.28) * 90}px`, '--xoay': `${k * 36}deg`, animationDelay: `${(k % 3) * 0.05}s`, fontSize: '18px' }}>
                                                            {['✨', '⭐', '🎉'][k % 3]}
                                                        </span>
                                                    ))}
                                                </span>
                                            </>
                                        )}
                                    </button>
                                    {/* Xem demo từng mẫu (tab mới) */}
                                    <span className="absolute right-[5%] top-[3.1rem] z-20 flex gap-1">
                                        {combo.map((m, k) => (
                                            <a key={m.id} href={`/mau-website/${m.id}/demo`} target="_blank" rel="noreferrer" className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white shadow ring-1 ring-white/40 hover:bg-blue-500">
                                                Demo {k + 1}
                                            </a>
                                        ))}
                                    </span>
                                </li>
                            );
                        })}
                        {ds.length === 0 && <li className="col-span-full py-8 text-center text-sm text-white/90">Bạn đã có hết các mẫu trong mức quà, đội ngũ sẽ liên hệ để đổi quà khác.</li>}
                    </ul>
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
                        {chon ? `🎁 Nhận combo: ${chon.map((m) => m.ten.split(' – ')[0]).join(' + ')}` : 'Chọn 1 combo để nhận'}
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
    // Đã nhận quà tri ân rồi: bấm "Xem quà" ở Tổng quan thì mở lại màn mở quà với combo đã nhận (xem lại, không chọn thêm được)
    const [xemLaiQua, setXemLaiQua] = useState(null);
    useEffect(() => {
        const mo = () => {
            if (soQua > 0) return setKhoaQuaMo(khoaQua);
            const cuoi = quaDaNhan(donCuaToi, email).at(-1);
            const ds = cuoi?.items.map((it) => mauWeb.find((m) => m.id === it.id)).filter(Boolean);
            if (ds?.length) setXemLaiQua(ds);
        };
        window.addEventListener(SU_KIEN_MO_CHON_QUA, mo);
        return () => window.removeEventListener(SU_KIEN_MO_CHON_QUA, mo);
    }, [soQua, khoaQua, donCuaToi, email]);

    if (!user || laAdmin) return null;
    if (xemLaiQua)
        return (
            <>
                <TamDungNhacNoel />
                <ManMoQua mau={xemLaiQua} onXong={() => setXemLaiQua(null)} loai="vip" />
            </>
        );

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
        <>
            <TamDungNhacNoel />
            <IntroThiep key={khoa} loai={loai}>
                {thiep}
            </IntroThiep>
        </>
    );
}

// MÀN INTRO: phủ kín màn hình nền hồng (sinh nhật) / trời xanh (quà tri ân), giấy màu rơi, dòng chữ chào + phong bì rung rinh.
// Bấm phong bì (hoặc chờ 2,5 giây): nắp lật mở, thiệp nhỏ trượt lên khỏi phong bì → hiện thiệp đầy đủ (children) trên cùng nền.
// Phong bì tự vẽ bằng CSS: mặt sau, thiệp, túi trước (clip-path), nắp tam giác (lật quanh mép trên), dấu niêm phong
function IntroThiep({ loai, children }) {
    const [buoc, setBuoc] = useState(0); // 0 phong bì đóng, 1 đang mở, 2 hiện thiệp
    const sn = loai === 'sn';
    // BẤM PHONG BÌ: tiếng mở lá thư lấp lánh (utils/amThanhQua.js) + tim / lấp lánh bay lên.
    // Thiệp sinh nhật: phát nhạc Happy Birthday (assets/am-thanh/nhac-sinh-nhat.mp3, Pixabay) to dần, phát 1 lần; đóng thiệp thì nhỏ dần rồi dừng
    const nhac = useRef(null);
    useEffect(
        () => () => {
            const a = nhac.current;
            if (!a) return;
            let v = a.volume;
            const h = setInterval(() => {
                v = Math.max(0, v - 0.08);
                a.volume = v;
                if (v <= 0) {
                    clearInterval(h);
                    a.pause();
                }
            }, 60);
        },
        [],
    );
    const moPhongBi = () => {
        if (buoc) return;
        moLaThu();
        if (sn && !nhac.current) {
            const a = new Audio(nhacSinhNhat);
            a.volume = 0;
            nhac.current = a;
            setTimeout(() => {
                a.play().catch(() => {});
                let v = 0;
                const h = setInterval(() => {
                    v = Math.min(0.7, v + 0.05);
                    a.volume = v;
                    if (v >= 0.7) clearInterval(h);
                }, 120);
            }, 450);
        }
        setBuoc(1);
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
                    {/* Mở phong bì: tim + lấp lánh bung bay lên từ lá thư (romantic) */}
                    {mo && (
                        <span className="pointer-events-none absolute left-1/2 top-[62%] z-20 h-0 w-0" aria-hidden="true">
                            {Array.from({ length: 16 }, (_, i) => (
                                <span
                                    key={i}
                                    className="tim-bay absolute select-none"
                                    style={{ '--x': `${((i * 47) % 260) - 130}px`, '--y': `${-160 - ((i * 37) % 180)}px`, '--xoay': `${((i * 53) % 70) - 35}deg`, animationDelay: `${(i % 8) * 0.07}s`, fontSize: `${16 + ((i * 7) % 18)}px` }}
                                >
                                    {sn ? ['💖', '💗', '✨', '💕', '🌸', '✨'][i % 6] : ['✨', '🎁', '⭐', '✨'][i % 4]}
                                </span>
                            ))}
                        </span>
                    )}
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
