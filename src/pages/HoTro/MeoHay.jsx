import { useEffect } from 'react';
import Icon from '../../components/chung/Icon';
import { chuDeMeo } from '../../data/noidung/hoTro';

export const NUT_PLAY = 'M7 4.5v15l12-7.5-12-7.5Z';
const NGAY_MOI = 14;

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

export function AnhBia({ v, cd }) {
    return (
        <div className="relative aspect-video overflow-hidden">
            {v.youtube ? (
                <img src={`https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            ) : (
                <div className={`relative h-full w-full bg-gradient-to-br ${cd.mau}`}>
                    <Icon d={cd.icon} className="absolute -bottom-6 -right-4 h-40 w-40 -rotate-12 text-white/20 transition duration-500 group-hover:rotate-0 group-hover:scale-105" strokeWidth={1.2} />
                </div>
            )}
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
                    {v.youtube && <p className="mt-3 rounded-xl bg-white/[0.08] px-3.5 py-2.5 text-sm text-[#d9d9d9]">{v.moTa}</p>}
                </div>
            </div>
        </div>
    );
}
