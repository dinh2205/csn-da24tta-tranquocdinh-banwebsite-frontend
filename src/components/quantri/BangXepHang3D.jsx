import { useEffect, useState } from 'react';
import { useDonHang } from '../../context/DonHangContext';
import { danhGiaQuanTri } from '../../data/mau/chiTietMau';
import { loaiList } from '../../data/mau/danhmuc';
import { dinhDangGia } from '../../utils/chuyenDoi';

const TAB = [
    { id: 'luot', ten: 'Bán chạy', mau: '#ff3b3b', sang: 'rgb(150 6 6 / 0.85)', sangNhat: 'rgb(254 202 202 / 0.75)', mauSang: '#dc2626', chuyen: 'linear-gradient(90deg, #ff2d2d, #ff7a2f)' },
    { id: 'doanhSo', ten: 'Doanh thu', mau: '#22c55e', sang: 'rgb(6 110 50 / 0.8)', sangNhat: 'rgb(187 247 208 / 0.8)', mauSang: '#16a34a', chuyen: 'linear-gradient(90deg, #16d46a, #b6f23a)' },
    { id: 'danhGia', ten: 'Đánh giá', mau: '#facc15', sang: 'rgb(150 100 0 / 0.8)', sangNhat: 'rgb(253 230 138 / 0.8)', mauSang: '#ca8a04', chuyen: 'linear-gradient(90deg, #ffd21f, #ff8a2b)' },
];
const VIEN = '#7dd3fc';
const RONG_THE = 'min(28rem, 72vw)';

const VI_TRI = {
    giua: { transform: 'translateX(-50%) translateZ(0) rotateY(0deg)', zIndex: 5, filter: 'none', opacity: 1 },
    trai: { transform: 'translateX(-122%) translateZ(-150px) rotateY(36deg)', zIndex: 4, filter: 'brightness(0.62)', opacity: 1 },
    phai: { transform: 'translateX(22%) translateZ(-150px) rotateY(-36deg)', zIndex: 4, filter: 'brightness(0.62)', opacity: 1 },
    an: { transform: 'translateX(-50%) translateZ(-500px) rotateY(0deg)', zIndex: 1, filter: 'brightness(0.3)', opacity: 0, pointerEvents: 'none' },
};

function BangXepHang3D({ thongKeMau }) {
    const { danhGiaCuaMau } = useDonHang();
    const [tab, setTab] = useState('luot');
    const [loai, setLoai] = useState('');
    const [giua, setGiua] = useState(0);
    const t = TAB.find((x) => x.id === tab);
    useEffect(() => setGiua(0), [tab, loai]);

    const ds = thongKeMau
        .filter((m) => !loai || m.mau.loai === loai)
        .map((m) => {
            const dg = danhGiaQuanTri(m.mau, danhGiaCuaMau(m.mau.id), m.luot);
            return { ...m, diem: dg.diem, soDG: dg.luot };
        })
        .filter((m) => tab !== 'danhGia' || m.soDG > 0)
        .sort(
            {
                luot: (a, b) => b.luot - a.luot || b.doanhSo - a.doanhSo,
                doanhSo: (a, b) => b.doanhSo - a.doanhSo || b.luot - a.luot,
                danhGia: (a, b) => b.diem - a.diem || b.soDG - a.soDG,
            }[tab]
        )
        .slice(0, 5);

    const so = (m) => (tab === 'luot' ? `${m.luot.toLocaleString('vi-VN')} lượt bán` : tab === 'doanhSo' ? dinhDangGia(m.doanhSo) : `★ ${m.diem.toFixed(1)} · ${m.soDG} đánh giá`);
    const phu = (m) => (tab === 'luot' ? `Doanh thu: ${dinhDangGia(m.doanhSo)}` : `${m.luot.toLocaleString('vi-VN')} lượt bán`);
    const tenNgan = (m) => m.mau.ten.split(' – ')[0];
    const n = ds.length;
    const benPhai = n > 1 ? (giua + 1) % n : -1;
    const benTrai = n > 2 ? (giua - 1 + n) % n : -1;
    const vaiTro = (i) => (i === giua ? 'giua' : i === benTrai ? 'trai' : i === benPhai ? 'phai' : 'an');
    const iTrai = ds.findIndex((_, i) => vaiTro(i) === 'trai');
    const iPhai = ds.findIndex((_, i) => vaiTro(i) === 'phai');
    const mGiua = ds[giua];

    return (
        <section className="bxh tran-ngang relative -my-48 flex flex-col justify-center overflow-hidden px-4 py-56 text-center sm:px-8">
            <span aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ maskImage: 'linear-gradient(to bottom, transparent, #000 15rem, #000 calc(100% - 15rem), transparent)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, #000 15rem, #000 calc(100% - 15rem), transparent)' }}>
                <span className="bxh-nen absolute inset-0" style={{ background: '#0a0c12' }} />
                <span className="bxh-quang absolute inset-0" style={{ '--q-toi': t.sang, '--q-sang': t.sangNhat, transition: 'background 0.5s' }} />
            </span>
            <style>{`.khu-admin:not(.admin-toi) .bxh .bxh-tab-chon.bxh-tab-chon { color: ${t.mauSang} !important; }`}</style>
            {['top-0 origin-top rotate-x-[-62deg]', 'bottom-0 origin-bottom'].map((v, k) => (
                <span
                    key={v}
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-[-25%] h-[calc(50%-12rem)] ${k ? 'bottom-48 origin-bottom' : 'top-48 origin-top'}`}
                    data-luoi style={{ transform: `perspective(520px) rotateX(${k ? 62 : -62}deg)`, backgroundImage: 'linear-gradient(rgb(255 255 255 / 0.13) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.13) 1px, transparent 1px)', backgroundSize: '56px 56px', maskImage: `linear-gradient(${k ? 'to top' : 'to bottom'}, #000 25%, transparent)` }}
                />
            ))}

            <div className="relative text-left">
                <p className="select-none text-xl font-black uppercase leading-none tracking-[0.2em] text-transparent sm:text-3xl" style={{ WebkitTextStroke: '1px rgb(255 255 255 / 0.16)' }} aria-hidden="true">Leaderboard</p>
                <h2 className="bxh-tieude -mt-2.5 flex items-center gap-2 pl-1 text-sm font-black italic sm:text-base" style={{ color: '#ffffff' }}>
                    <span className="text-[#6b7280]" aria-hidden="true">⫽⫽</span> Bảng xếp hạng mẫu website <span className="text-[#6b7280]" aria-hidden="true">⫽⫽</span>
                </h2>
            </div>

            <div className="relative mt-1 flex flex-wrap items-end justify-center gap-x-8 gap-y-1">
                {TAB.map((x) => (
                    <button
                        key={x.id}
                        type="button"
                        onClick={() => setTab(x.id)}
                        aria-pressed={tab === x.id}
                        style={tab === x.id ? { color: '#ffffff' } : undefined}
                        className={`font-black italic outline-none transition focus-visible:underline ${tab === x.id ? 'text-2xl bxh-tab-chon sm:text-[1.7rem]' : 'text-base text-[#7c818c] hover:text-[#d1d5db] sm:text-lg'}`}
                    >
                        {x.ten}
                    </button>
                ))}
            </div>
            <div className="relative mt-2 flex flex-wrap justify-center gap-1.5">
                {[{ id: '', ten: 'Tất cả' }, ...loaiList].map((l) => (
                    <button
                        key={l.id || 'tat-ca'}
                        type="button"
                        onClick={() => setLoai(l.id)}
                        aria-pressed={loai === l.id}
                        className="rounded-full px-2.5 py-0.5 text-xs font-bold transition"
                        style={loai === l.id ? { background: t.mau, color: tab === 'danhGia' ? '#1f1300' : '#fff' } : { background: 'rgb(255 255 255 / 0.07)', color: '#a1a1aa' }}
                    >
                        {l.ten}
                    </button>
                ))}
            </div>

            {n === 0 ? (
                <p className="relative py-24 text-sm text-[#9ca3af]">Chưa có mẫu nào trong danh mục này.</p>
            ) : (
                <>
                    <div className="mx-auto mt-4 w-full max-w-5xl" style={{ containerType: 'inline-size' }}>
                    <div className="relative" style={{ height: `calc(${RONG_THE} * 0.625)`, perspective: '1500px', transformStyle: 'preserve-3d' }}>
                        {ds.map((m, i) => {
                            const vt = vaiTro(i);
                            const laGiua = vt === 'giua';
                            return (
                                <button
                                    key={m.mau.id}
                                    type="button"
                                    onClick={() => setGiua(i)}
                                    aria-label={laGiua ? `TOP ${i + 1}: ${m.mau.ten}` : `Xem TOP ${i + 1}: ${m.mau.ten}`}
                                    aria-current={laGiua ? 'true' : undefined}
                                    className={`absolute left-1/2 top-0 h-full ${laGiua ? 'cursor-default' : 'cursor-pointer'}`}
                                    style={{ ...VI_TRI[vt], width: RONG_THE, transition: 'transform 0.7s cubic-bezier(0.25, 0.9, 0.3, 1), filter 0.7s', transformStyle: 'preserve-3d' }}
                                >
                                    <span className="absolute inset-0 overflow-hidden" style={{ boxShadow: laGiua ? 'none' : '0 0 0 1px rgb(255 255 255 / 0.15)' }}>
                                        <img src={m.mau.anh?.[0]} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
                                        <span className={`absolute inset-x-0 bottom-0 bg-linear-to-t from-black via-black/90 to-transparent px-[6%] pb-[5%] pt-[14%] text-left transition-opacity duration-500 ${laGiua ? 'opacity-100' : 'opacity-0'}`}>
                                            <span className="line-clamp-1 text-xs text-[#a1a1aa] sm:text-sm">{m.mau.moTa}</span>
                                            <span className="mt-2 inline-flex items-center gap-1.5 bg-white/[0.07] px-2 py-0.5 text-xs font-bold sm:text-sm" style={{ color: '#5eead4' }}>
                                                ★ {loaiList.find((l) => l.id === m.mau.loai)?.ten}
                                            </span>
                                        </span>
                                    </span>
                                    <span aria-hidden="true" className={`pointer-events-none absolute -inset-[6px] transition-opacity duration-500 ${laGiua ? 'opacity-100' : 'opacity-0'}`}>
                                        <span className="absolute inset-0" style={{ border: `2px solid ${VIEN}`, boxShadow: `0 0 18px rgb(125 211 252 / 0.45), inset 0 0 0 4px rgb(10 12 16 / 0.9), inset 0 0 0 5px rgb(255 255 255 / 0.18)` }} />
                                        <span className="absolute left-1/2 top-[-2px] h-4 w-[28%] -translate-x-1/2" style={{ background: '#0a0c10', clipPath: 'polygon(0 0, 100% 0, 88% 100%, 12% 100%)' }} />
                                        <span className="absolute left-1/2 top-[3px] h-[3px] w-[18%] -translate-x-1/2 rounded-full" style={{ background: t.mau, boxShadow: `0 0 12px ${t.mau}` }} />
                                        <span className="absolute left-[30%] top-1 text-[10px] font-black tracking-[-2px] text-white/40">////</span>
                                        <span className="absolute right-[30%] top-1 text-[10px] font-black tracking-[-2px] text-white/40">////</span>
                                        <span className="absolute right-[-2px] top-[-2px] h-7 w-7" style={{ background: `linear-gradient(225deg, ${VIEN} 0 2px, #0a0c10 2px 50%, transparent 50%)` }} />
                                        <span className="absolute bottom-[-2px] right-[-2px] h-7 w-7" style={{ background: `linear-gradient(315deg, ${VIEN} 0 2px, #0a0c10 2px 50%, transparent 50%)` }} />
                                        <span className="absolute left-[-5px] top-1/2 h-[22%] w-[7px] -translate-y-1/2" style={{ background: 'linear-gradient(90deg, #cbd5e1, #64748b)', clipPath: 'polygon(0 12%, 100% 0, 100% 100%, 0 88%)' }} />
                                        <span className="absolute right-[-5px] top-1/2 h-[22%] w-[7px] -translate-y-1/2" style={{ background: 'linear-gradient(270deg, #cbd5e1, #64748b)', clipPath: 'polygon(0 0, 100% 12%, 100% 88%, 0 100%)' }} />
                                        <span className="absolute -bottom-[3px] left-1/2 h-[3px] w-[45%] -translate-x-1/2 rounded-full bg-white" style={{ boxShadow: '0 0 14px #fff' }} />
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                    </div>

                    <div className="relative mx-auto mt-2 grid w-full max-w-5xl grid-cols-[1fr_1.4fr_1fr] items-start gap-2">
                        <NhanBen m={iTrai >= 0 ? ds[iTrai] : null} hang={iTrai + 1} so={so} ten={tenNgan} t={t} canh="left" onChon={() => setGiua(iTrai)} />
                        <div className="relative">
                            <svg viewBox="0 0 400 40" preserveAspectRatio="none" className="pointer-events-none absolute -top-3 left-[-18%] h-10 w-[136%]" aria-hidden="true">
                                <path d="M0 2 H36 L64 34 H120" fill="none" stroke="rgb(255 255 255 / 0.35)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                                <path d="M400 2 H364 L336 34 H280" fill="none" stroke="rgb(255 255 255 / 0.35)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                            </svg>
                            <div key={mGiua.mau.id} className="qua-hien pt-1">
                                <p className="flex h-12 items-baseline justify-center gap-x-2.5 overflow-hidden whitespace-nowrap sm:h-14">
                                    <span className="flex-none"><ChuTop so={giua + 1} t={t} lon /></span>
                                    <span className="chu-kim min-w-0 truncate text-lg font-black italic sm:text-2xl" title={mGiua.mau.ten}>{tenNgan(mGiua)}</span>
                                </p>
                                <p className="mt-1 inline-block h-8 bg-clip-text pr-1 text-xl font-black italic leading-8 tracking-tight text-transparent sm:h-9 sm:text-2xl sm:leading-9" style={{ backgroundImage: t.chuyen }}>{so(mGiua)}</p>
                                <p className="h-5 text-xs leading-5 text-[#8b8f98]">{phu(mGiua)}</p>
                                <p className="h-5 whitespace-nowrap text-xs leading-5 text-[#8b8f98]">{tab !== 'danhGia' && mGiua.luot > 0 && `TB ${dinhDangGia(Math.round(mGiua.doanhSo / mGiua.luot))} / lượt`}</p>
                            </div>
                        </div>
                        <NhanBen m={iPhai >= 0 ? ds[iPhai] : null} hang={iPhai + 1} so={so} ten={tenNgan} t={t} canh="right" onChon={() => setGiua(iPhai)} />
                    </div>
                    {n > 1 && (
                        <div className="relative mt-4 flex items-center justify-center gap-3">
                            <button type="button" onClick={() => setGiua((giua - 1 + n) % n)} aria-label="Mẫu trước" className="flex h-8 w-8 items-center justify-center rounded-full text-[#d4d4d8] ring-1 ring-white/20 transition hover:bg-white/10">‹</button>
                            {ds.map((m, i) => (
                                <button key={m.mau.id} type="button" onClick={() => setGiua(i)} aria-label={`TOP ${i + 1}`} className="h-1.5 rounded-full transition-all" style={{ width: i === giua ? 28 : 10, background: i === giua ? t.mau : 'rgb(255 255 255 / 0.25)' }} />
                            ))}
                            <button type="button" onClick={() => setGiua((giua + 1) % n)} aria-label="Mẫu kế tiếp" className="flex h-8 w-8 items-center justify-center rounded-full text-[#d4d4d8] ring-1 ring-white/20 transition hover:bg-white/10">›</button>
                        </div>
                    )}
                </>
            )}
        </section>
    );
}

function ChuTop({ so, t, lon = false }) {
    return (
        <span className={`inline-flex items-baseline font-black italic leading-none tracking-tight ${lon ? 'text-3xl sm:text-4xl' : 'text-lg sm:text-xl'}`} style={{ transform: 'skewX(-8deg)' }}>
            <span className="chu-kim pr-0.5">TOP</span>
            <span className="bg-clip-text pr-1 text-transparent" style={{ backgroundImage: t.chuyen, filter: `drop-shadow(0 0 10px ${t.sang})` }}>{so}</span>
        </span>
    );
}

function NhanBen({ m, hang, so, ten, t, canh, onChon }) {
    if (!m) return <span />;
    return (
        <button type="button" onClick={onChon} className={`min-w-0 outline-none transition hover:opacity-100 focus-visible:opacity-100 ${canh === 'left' ? 'pl-[6%] text-left' : 'pr-[6%] text-right'}`} style={{ opacity: 0.8 }}>
            <span className="block h-9"><ChuTop so={hang} t={t} /></span>
            <span className="chu-kim block h-6 truncate text-sm font-black italic leading-6" title={m.mau.ten}>{ten(m)}</span>
            <span className="block h-5 truncate text-xs font-bold italic leading-5 text-[#8b8f98]">{so(m)}</span>
        </button>
    );
}

export default BangXepHang3D;
