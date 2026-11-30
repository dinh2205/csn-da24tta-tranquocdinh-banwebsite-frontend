import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { chuDeMeo, meoHay } from '../../data/hoTro';
import { AnhBia, HopXemVideo, NGUON, NUT_PLAY, chuDeTheoId, dinhDangNgay } from '../HoTro/MeoHay';

// GÓC MẸO LÀM WEB (trang Hỗ trợ, id="meo-hay"; ảnh chụp khối này làm 1 slide banner Trang chủ): khối poster nền trời xanh + đồi cỏ (vẽ bằng SVG), tiêu đề chữ to tông xanh lá / trắng,
// kệ video mẹo trượt ngang ở giữa (dùng chung dữ liệu meoHay + hộp xem video với trang Hỗ trợ). Thêm video: data/hoTro.js

// Đám mây trắng
export function May({ className }) {
    return (
        // Mây ghép từ các hình tròn + thân bo tròn, nằm gọn trong khung vẽ nên không bị cắt; lớp dưới xanh nhạt làm bóng đáy mây
        <svg viewBox="0 0 200 100" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
            <g fill="#dbeefc" transform="translate(0 4)">
                <circle cx="58" cy="60" r="28" />
                <circle cx="100" cy="46" r="38" />
                <circle cx="145" cy="60" r="28" />
                <rect x="30" y="58" width="145" height="32" rx="16" />
            </g>
            <g fill="#fff">
                <circle cx="58" cy="60" r="28" />
                <circle cx="100" cy="46" r="38" />
                <circle cx="145" cy="60" r="28" />
                <rect x="30" y="58" width="145" height="30" rx="15" />
            </g>
        </svg>
    );
}

// Bông hoa trắng nhỏ (5 cánh + nhụy vàng)
export function Hoa({ className, mau = '#fff' }) {
    return (
        <svg viewBox="0 0 40 40" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
            {[0, 72, 144, 216, 288].map((g) => (
                <ellipse key={g} cx="20" cy="10" rx="6" ry="9" fill={mau} transform={`rotate(${g} 20 20)`} />
            ))}
            <circle cx="20" cy="20" r="5" fill="#facc15" />
        </svg>
    );
}

// Chồi lá non
export function Choi({ className }) {
    return (
        <svg viewBox="0 0 80 80" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
            <path d="M40 78V44" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
            <path d="M40 50C18 50 8 34 6 18c18 0 32 10 34 32Z" fill="#4ade80" />
            <path d="M40 46c4-20 18-30 36-30-2 18-14 30-36 30Z" fill="#22c55e" />
            <path d="M40 50C28 42 18 32 10 20M40 46c8-10 18-18 32-26" stroke="#15803d" strokeWidth="1.5" fill="none" />
        </svg>
    );
}

// chonChuDe: hiện hàng nút lọc theo chủ đề (trang Hỗ trợ)
function GocMeoVideo({ id, nutXemTatCa = true, chonChuDe = false }) {
    const ke = useRef(null);
    const [dangXem, setDangXem] = useState(null);
    const [chuDe, setChuDe] = useState('');
    const ds = meoHay.filter((v) => !chuDe || v.chuDe === chuDe).sort((a, b) => b.ngay.localeCompare(a.ngay));
    const tabs = [{ id: '', ten: 'Tất cả' }, ...chuDeMeo];

    return (
        <section id={id} className="relative scroll-mt-menu overflow-hidden bg-linear-to-b from-[#1d9bf0] via-[#7cc8f8] to-[#d9f1ff] pb-28 pt-14 sm:pb-36 sm:pt-16">
            {/* Mây */}
            <May className="left-[-3%] top-8 w-44 opacity-90 sm:w-60" />
            <May className="right-[6%] top-4 w-36 opacity-80 sm:w-52" />
            <May className="right-[-4%] top-[42%] w-48 opacity-70 sm:w-72" />
            <May className="left-[8%] top-[48%] w-32 opacity-60" />
            {/* Đồi cỏ 3 lớp + ánh nắng */}
            <span aria-hidden="true" className="pointer-events-none absolute -top-24 right-[20%] h-72 w-72 rounded-full bg-white/50 blur-3xl" />
            <svg viewBox="0 0 1440 360" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] w-full" aria-hidden="true">
                <path d="M0 150C220 70 420 80 640 140s420 70 800-40V360H0Z" fill="#86efac" />
                <path d="M0 210C260 130 520 180 760 200s440-30 680-100V360H0Z" fill="#4ade80" />
                <path d="M0 270C300 220 560 270 860 250s400-50 580-40V360H0Z" fill="#22c55e" />
                <path d="M0 320C320 290 700 330 1000 310s320-20 440-10V360H0Z" fill="#16a34a" />
            </svg>
            {/* Hoa + chồi lá */}
            <Hoa className="bottom-10 left-[6%] h-6 w-6" />
            <Hoa className="bottom-16 left-[14%] h-4 w-4" />
            <Hoa className="bottom-6 left-[42%] h-5 w-5" mau="#fef9c3" />
            <Hoa className="bottom-12 right-[18%] h-6 w-6" />
            <Hoa className="bottom-5 right-[8%] h-5 w-5" mau="#fef9c3" />
            <Choi className="bottom-2 right-[24%] h-20 w-20 sm:h-28 sm:w-28" />
            <Choi className="bottom-0 left-[26%] hidden h-16 w-16 -scale-x-100 sm:block" />

            <div className="relative mx-auto max-w-trang px-trang">
                {/* Tiêu đề */}
                <div className="text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#15803d] ring-2 ring-[#bbf7d0] sm:px-4 sm:text-sm sm:tracking-[0.18em]">
                        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#ff0033]" aria-hidden="true">
                            <path d={NGUON.youtube.logo} />
                        </svg>
                        Video miễn phí cho người làm web
                    </span>
                    <h2 className="mt-4 font-sticker text-[clamp(2.4rem,5.5vw,4.5rem)] font-extrabold leading-[1.05] tracking-tight">
                        <span className="block text-white [-webkit-text-stroke:2px_#15803d] [paint-order:stroke_fill] drop-shadow-[0_4px_0_#15803d]">Góc mẹo làm web</span>
                        {/* Điện thoại: "Học nhanh" 1 dòng, khung trắng xuống dòng dưới cho khỏi tràn */}
                        <span className="mt-2 flex flex-col items-center gap-1 text-[0.5em] text-[#14532d] sm:mt-1 sm:block sm:text-[0.55em]">
                            Học nhanh <span className="rounded-lg bg-white px-2 text-[#16a34a]">màu sắc · hình ảnh · chữ · tốc độ</span>
                        </span>
                    </h2>
                </div>

                {/* Nút chọn chủ đề (xanh lá), chỉ ở trang Hỗ trợ */}
                {chonChuDe && (
                    <div className="mt-7 flex justify-center">
                        {/* Điện thoại: nút xuống dòng, canh giữa (không bị cắt); máy tính: 1 hàng */}
                        <div className="-m-2 flex max-w-full flex-wrap justify-center gap-2 p-2 sm:flex-nowrap sm:overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            {tabs.map((t) => (
                                <button
                                    key={t.id || 'tat-ca'}
                                    type="button"
                                    aria-pressed={chuDe === t.id}
                                    onClick={() => {
                                        setChuDe(t.id);
                                        ke.current?.scrollTo({ left: 0 });
                                    }}
                                    className={`flex-none rounded-full px-4 py-1.5 text-[13px] font-bold sm:px-5 sm:py-2 sm:text-sm transition active:scale-95 ${chuDe === t.id ? 'bg-[#16a34a] text-white ring-4 ring-white/70' : 'bg-white text-[#15803d] ring-2 ring-[#bbf7d0] hover:bg-[#dcfce7]'}`}
                                >
                                    {t.ten}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Kệ video trong khung kính trắng */}
                <div className={`relative rounded-[2rem] bg-white/70 p-3 ring-1 ring-white backdrop-blur-md sm:p-5 ${chonChuDe ? 'mt-5' : 'mt-8 sm:mt-10'}`}>
                    <ul ref={ke} className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 pb-1 [scrollbar-width:none] sm:gap-5 [&::-webkit-scrollbar]:hidden">
                        {ds.map((v) => {
                            const cd = chuDeTheoId[v.chuDe];
                            const ng = NGUON[v.nguon] ?? NGUON.youtube;
                            return (
                                // Điện thoại: mỗi lần 1 thẻ vừa khít khung (vuốt ngang xem tiếp); máy tính: 4 thẻ
                                <li key={v.ten} className="w-full flex-none snap-center sm:w-[calc((100%-3.75rem)/4)] sm:snap-start">
                                    <button type="button" onClick={() => setDangXem(v)} className="group flex h-full w-full flex-col rounded-3xl bg-white p-2.5 text-left ring-1 ring-slate-100 transition hover:-translate-y-1 hover:ring-[#22c55e]/50">
                                        <span className="block overflow-hidden rounded-2xl">
                                            <AnhBia v={v} cd={cd} />
                                        </span>
                                        <span className="flex flex-1 flex-col px-2 pb-1.5 pt-3">
                                            <span className="flex items-center justify-between gap-2 text-xs">
                                                <span className={`rounded-full bg-linear-to-r px-2.5 py-1 font-bold text-white ${cd.mau}`}>{cd.ten}</span>
                                                <span className="text-slate-400">{dinhDangNgay(v.ngay)}</span>
                                            </span>
                                            <span className="mb-3 mt-2.5 line-clamp-2 text-[15px] font-bold leading-snug text-[#0b1f4d] group-hover:text-[#16a34a]">{v.ten}</span>
                                            <span className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs">
                                                <span className="flex min-w-0 items-center gap-1.5 text-slate-500">
                                                    <svg viewBox="0 0 24 24" className={`h-4 w-4 flex-none fill-current ${ng.mau}`} aria-hidden="true">
                                                        <path d={ng.logo} />
                                                    </svg>
                                                    <span className="truncate">{v.kenh ?? 'Website Design'}</span>
                                                </span>
                                                <span className={`flex flex-none items-center gap-1 font-bold ${ng.mau}`}>
                                                    Xem ngay
                                                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                                                        <path d={NUT_PLAY} />
                                                    </svg>
                                                </span>
                                            </span>
                                        </span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                    {[
                        { huong: -1, nhan: 'Video trước', d: 'm15 18-6-6 6-6', viTri: '-left-5' },
                        { huong: 1, nhan: 'Video tiếp', d: 'm9 18 6-6-6-6', viTri: '-right-5' },
                    ].map((n) => (
                        <button
                            key={n.huong}
                            type="button"
                            onClick={() => ke.current?.scrollBy({ left: n.huong * (ke.current.clientWidth * 0.8), behavior: 'smooth' })}
                            aria-label={n.nhan}
                            className={`absolute top-[30%] z-10 hidden h-11 w-11 items-center justify-center rounded-full bg-white text-[#16a34a] ring-2 ring-[#bbf7d0] transition hover:bg-[#16a34a] hover:text-white sm:flex ${n.viTri}`}
                        >
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d={n.d} />
                            </svg>
                        </button>
                    ))}
                </div>

                {nutXemTatCa && (
                <div className="mt-6 text-center">
                    <Link to="/ho-tro#meo-hay" className="inline-flex items-center gap-2 rounded-full bg-[#16a34a] px-6 py-3 text-sm font-bold text-white ring-4 ring-white/70 transition hover:bg-[#15803d] active:scale-95">
                        Xem tất cả mẹo
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </Link>
                </div>
                )}
            </div>

            {dangXem && <HopXemVideo v={dangXem} onDong={() => setDangXem(null)} />}
        </section>
    );
}

export default GocMeoVideo;
