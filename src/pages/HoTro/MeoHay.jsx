import { useEffect, useRef, useState } from 'react';
import Icon from '../../components/chung/Icon';
import { chuDeMeo, meoHay } from '../../data/hoTro';
import TieuDeHoTro from './TieuDeHoTro';

export const NUT_PLAY = 'M7 4.5v15l12-7.5-12-7.5Z';
const NGAY_MOI = 14; // đăng trong 14 ngày gần nhất thì gắn nhãn "Mới"

// Màu nút "Xem ngay" + logo nhỏ theo nguồn video: YouTube đỏ, TikTok đen (thêm nguon: 'tiktok' vào dòng video trong data/hoTro.js)
export const NGUON = {
    youtube: {
        mau: 'text-[#ff0033]',
        logo: 'M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15.1V8.9l5.4 3.1-5.4 3.1Z',
    },
    tiktok: {
        mau: 'text-black',
        logo: 'M16.6 3c.4 2.2 1.8 3.7 4 3.9v3.3c-1.5.1-2.8-.4-4-1.2v6.3c0 3.4-2.6 5.7-5.7 5.7a5.6 5.6 0 0 1-5.6-5.7c0-3.4 2.9-6 6.6-5.6v3.4c-1.6-.4-3.2.6-3.2 2.2 0 1.3 1 2.3 2.3 2.3 1.4 0 2.4-1 2.4-2.6V3h3.2Z',
    },
};

export const chuDeTheoId = Object.fromEntries(chuDeMeo.map((c) => [c.id, c]));
export const dinhDangNgay = (s) => s.split('-').reverse().join('/');
const laMoi = (s) => (Date.now() - new Date(s).getTime()) / 86400000 <= NGAY_MOI;

// Ảnh bìa: có mã YouTube thì lấy ảnh của YouTube, chưa có thì nền màu theo chủ đề + icon to
export function AnhBia({ v, cd }) {
    return (
        <div className="relative aspect-video overflow-hidden">
            {v.youtube ? (
                <img src={`https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            ) : (
                <div className={`relative h-full w-full bg-gradient-to-br ${cd.mau}`}>
                    {/* Icon chủ đề to, mờ, lệch góc phải dưới cho khỏi bị nút play che */}
                    <Icon d={cd.icon} className="absolute -bottom-6 -right-4 h-40 w-40 -rotate-12 text-white/20 transition duration-500 group-hover:rotate-0 group-hover:scale-105" strokeWidth={1.2} />
                </div>
            )}
            {/* Nút play to giữa ảnh theo kiểu nguồn: YouTube viên chữ nhật bo tròn đỏ, TikTok đen, tam giác trắng */}
            <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/15" aria-hidden="true">
                <span className={`flex h-14 w-20 items-center justify-center rounded-2xl shadow-xl shadow-black/30 transition group-hover:scale-110 ${v.nguon === 'tiktok' ? 'bg-black' : 'bg-[#ff0033]'}`}>
                    <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8 fill-white">
                        <path d={NUT_PLAY} />
                    </svg>
                </span>
            </span>
            {laMoi(v.ngay) && <span className="absolute left-3 top-3 rounded-full bg-[#1863ff] px-2.5 py-0.5 text-xs font-bold text-white shadow-md">Mới</span>}
            <span className="absolute bottom-3 right-3 rounded-md bg-black/70 px-2 py-0.5 text-xs font-semibold tabular-nums text-white">{v.thoiLuong}</span>
        </div>
    );
}

// Hộp phát video (bấm nền tối hoặc Esc để đóng)
export function HopXemVideo({ v, onDong }) {
    useEffect(() => {
        const dong = (e) => e.key === 'Escape' && onDong();
        window.addEventListener('keydown', dong);
        return () => window.removeEventListener('keydown', dong);
    }, [onDong]);

    return (
        <div className="fixed inset-0 z-70 flex items-center justify-center bg-slate-950/80 p-4" onMouseDown={(e) => e.target === e.currentTarget && onDong()}>
            <div role="dialog" aria-modal="true" aria-label={v.ten} className="w-full max-w-4xl overflow-hidden rounded-2xl bg-[#0f0f0f] shadow-2xl">
                <div className="relative aspect-video">
                    {v.youtube ? (
                        <iframe
                            src={`https://www.youtube-nocookie.com/embed/${v.youtube}?rel=0&autoplay=1`}
                            title={v.ten}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="absolute inset-0 h-full w-full"
                        />
                    ) : (
                        <div className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br p-6 text-center text-white ${chuDeTheoId[v.chuDe].mau}`}>
                            <p className="text-xl font-extrabold sm:text-2xl">{v.ten}</p>
                            <p className="mt-2 text-sm text-white/85">Video đang được cập nhật, bạn quay lại sau nhé</p>
                        </div>
                    )}
                </div>
                {/* Thanh dưới kiểu YouTube: tiêu đề, kênh gốc (ghi nguồn) + nút Đăng ký, bên phải Xem trên YouTube + Đóng */}
                <div className="p-4 sm:p-5">
                    <p className="text-lg font-bold leading-snug text-[#f1f1f1] sm:text-xl">{v.ten}</p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        {v.youtube ? (
                            <div className="flex min-w-0 items-center gap-3">
                                <a href={v.kenhLink ?? `https://www.youtube.com/watch?v=${v.youtube}`} target="_blank" rel="noreferrer" className="flex min-w-0 items-center gap-3">
                                    <img
                                        src={`/kenh-yt/${v.youtube}.webp`}
                                        alt=""
                                        onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
                                        className="h-10 w-10 flex-none rounded-full bg-white/10 object-cover"
                                    />
                                    <span className="min-w-0 leading-tight">
                                        <span className="block truncate font-semibold text-[#f1f1f1]">{v.kenh ?? 'YouTube'}</span>
                                        {v.kenhDangKy && <span className="block text-xs text-[#aaa]">{v.kenhDangKy} người đăng ký</span>}
                                    </span>
                                </a>
                                <a
                                    href={`${v.kenhLink ?? 'https://www.youtube.com'}?sub_confirmation=1`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="ml-1 flex-none rounded-full bg-[#f1f1f1] px-4 py-2 text-sm font-semibold text-[#0f0f0f] transition hover:bg-white"
                                >
                                    Đăng ký
                                </a>
                            </div>
                        ) : (
                            <p className="text-sm text-[#aaa]">{v.moTa}</p>
                        )}
                        <div className="flex items-center gap-2">
                            {v.youtube && (
                                <a
                                    href={`https://www.youtube.com/watch?v=${v.youtube}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-[#f1f1f1] transition hover:bg-white/20"
                                >
                                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#ff0033]" aria-hidden="true">
                                        <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15.1V8.9l5.4 3.1-5.4 3.1Z" />
                                    </svg>
                                    Xem trên YouTube
                                </a>
                            )}
                            <button type="button" onClick={onDong} autoFocus className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-[#f1f1f1] transition hover:bg-white/20">
                                Đóng
                            </button>
                        </div>
                    </div>
                    {/* Mô tả mẹo trong ô xám như phần mô tả của YouTube */}
                    {v.youtube && <p className="mt-3 rounded-xl bg-white/[0.08] px-3.5 py-2.5 text-sm text-[#d9d9d9]">{v.moTa}</p>}
                </div>
            </div>
        </div>
    );
}

// GÓC MẸO HAY: video mẹo thiết kế (màu sắc, ảnh, chữ, tốc độ) xem miễn phí, cập nhật dần theo thời gian.
// Thêm video: chỉ thêm 1 dòng vào meoHay trong data/hoTro.js
function MeoHay() {
    const [chuDe, setChuDe] = useState('');
    const ke = useRef(null);
    const [dangXem, setDangXem] = useState(null);

    const ds = meoHay
        .filter((v) => !chuDe || v.chuDe === chuDe)
        .sort((a, b) => b.ngay.localeCompare(a.ngay));
    const tabs = [{ id: '', ten: 'Tất cả' }, ...chuDeMeo];

    return (
        <section id="meo-hay" className="mt-16 scroll-mt-menu-ho sm:mt-20">
            <TieuDeHoTro
                giua
                icon="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3Z"
                nhan="Xem miễn phí"
                truoc="Góc"
                nhanManh="mẹo hay"
                moTa="Video mẹo về màu sắc, hình ảnh, chữ và tốc độ web, ai cũng xem được."
            />

            {/* Lọc theo chủ đề */}
            <div className="mt-6 flex justify-center">
                <div className="-m-2 flex max-w-full gap-2 overflow-x-auto p-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {tabs.map((t) => (
                        <button
                            key={t.id || 'tat-ca'}
                            type="button"
                            aria-pressed={chuDe === t.id}
                            onClick={() => {
                                setChuDe(t.id);
                                ke.current?.scrollTo({ left: 0 });
                            }}
                            className={`flex-none rounded-full px-4 py-2 text-sm font-semibold transition ${chuDe === t.id ? 'bg-[#1863ff] text-white shadow-md shadow-blue-600/25' : 'bg-white text-[#0b1f4d] ring-1 ring-slate-200 hover:text-[#1863ff] hover:ring-[#1863ff]/40'}`}
                        >
                            {t.ten}
                        </button>
                    ))}
                </div>
            </div>

            {/* Kệ video trượt ngang: thẻ nhỏ gọn, kéo / vuốt hoặc bấm ‹ › để lướt (khác kiểu "1 lớn + danh sách" của Video hướng dẫn) */}
            {/* Khung nền xanh nhạt bọc kệ video: thẻ trắng nổi lên, không còn trắng chồng trắng */}
            <div className="relative mt-8 rounded-[2rem] bg-linear-to-br from-[#e8f0ff] via-[#f2f7ff] to-[#e3edff] px-4 py-6 ring-1 ring-[#1863ff]/10 sm:px-8 sm:py-8">
                <ul ref={ke} className="-mx-2 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-2 pb-3 pt-1 [scrollbar-width:none] sm:gap-7 [&::-webkit-scrollbar]:hidden">
                    {ds.map((v) => {
                        const cd = chuDeTheoId[v.chuDe];
                        const ng = NGUON[v.nguon] ?? NGUON.youtube;
                        return (
                            <li key={v.ten} className="w-72 flex-none snap-start sm:w-80">
                                <button
                                    type="button"
                                    onClick={() => setDangXem(v)}
                                    className="group flex h-full w-full flex-col rounded-3xl bg-white p-2.5 text-left shadow-[0_10px_30px_-18px_rgb(24_99_255/0.45)] transition hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgb(24_99_255/0.6)]"
                                >
                                    {/* Ảnh bìa bo tròn nằm lọt trong thẻ, chừa viền trắng xung quanh */}
                                    <span className="block overflow-hidden rounded-2xl">
                                        <AnhBia v={v} cd={cd} />
                                    </span>
                                    <span className="flex flex-1 flex-col px-2.5 pb-2 pt-4">
                                        <span className="flex items-center justify-between gap-2 text-xs">
                                            <span className={`rounded-full bg-linear-to-r px-2.5 py-1 font-bold text-white ${cd.mau}`}>{cd.ten}</span>
                                            <span className="text-slate-400">{dinhDangNgay(v.ngay)}</span>
                                        </span>
                                        <span className="mb-4 mt-3 line-clamp-2 text-base font-bold leading-snug text-[#0b1f4d] group-hover:text-[#1863ff]">{v.ten}</span>
                                        {/* Dòng cuối: kênh gốc (ghi nguồn) + "Xem ngay" (mô tả chỉ hiện trong hộp xem video) */}
                                        <span className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs">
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
                {/* Nút lướt trái / phải (máy tính) */}
                {[
                    { huong: -1, nhan: 'Video trước', d: 'm15 18-6-6 6-6', viTri: '-left-5' },
                    { huong: 1, nhan: 'Video tiếp', d: 'm9 18 6-6-6-6', viTri: '-right-5' },
                ].map((n) => (
                    <button
                        key={n.huong}
                        type="button"
                        onClick={() => ke.current?.scrollBy({ left: n.huong * (ke.current.clientWidth * 0.8), behavior: 'smooth' })}
                        aria-label={n.nhan}
                        className={`absolute top-[28%] z-10 hidden h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-lg ring-1 ring-slate-200 transition hover:bg-[#1863ff] hover:text-white sm:flex ${n.viTri}`}
                    >
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d={n.d} />
                        </svg>
                    </button>
                ))}
            </div>

            {dangXem && <HopXemVideo v={dangXem} onDong={() => setDangXem(null)} />}
        </section>
    );
}

export default MeoHay;
