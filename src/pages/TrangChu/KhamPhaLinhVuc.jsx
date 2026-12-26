import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import MenuLinhVuc from '../../components/sanpham/MenuLinhVuc';
import { linhVucList } from '../../data/mau/linhVuc';

const MuiTen = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
);

const tatCaBia = import.meta.glob('../../assets/bia-mau/*.{avif,webp}', { eager: true, import: 'default' });

const biaCua = (id) => tatCaBia[`../../assets/bia-mau/${id}.avif`] ?? tatCaBia[`../../assets/bia-mau/${id}.webp`];

const VI_TRI = [
    'z-30 left-[27%] top-[13%] w-[46%] lg:left-[33%] lg:top-[9%] lg:w-[34%]',
    'z-20 left-[4%] top-[27%] w-[38%] lg:left-[14%] lg:top-[21%] lg:w-[28%]',
    'z-20 right-[4%] top-[27%] w-[38%] lg:right-[14%] lg:top-[21%] lg:w-[28%]',
    'z-10 left-[-1%] top-[35%] w-[24%] max-lg:hidden',
    'z-10 right-[-1%] top-[35%] w-[24%] max-lg:hidden',
];

const DAI_LUA = Array.from({ length: 26 }, (_, i) => {
    const t = i / 25;
    const y = (a, b) => Math.round(a + (b - a) * t);
    return `M-60 ${y(430, 250)} C 220 ${y(610, 330)}, 380 ${y(60, 330)}, 690 ${y(250, 210)} S 1130 ${y(560, 60)}, 1460 ${y(120, 330)}`;
});

function HieuUngNen() {
    return (
        <span className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <span className="lv-quang absolute -top-1/4 right-[8%] aspect-square h-[150%] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.38),rgb(255_255_255/0.12)_45%,transparent)]" />
            <span className="lv-quang-2 absolute -bottom-1/2 -left-[6%] aspect-square h-full rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.2),transparent)]" />
            <span className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.28)_1px,transparent_1.5px)] bg-size-[22px_22px] mask-[linear-gradient(115deg,#000,transparent_38%)]" />
            <svg viewBox="0 0 1400 500" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#fff" strokeWidth="1.2" className="lv-lua absolute inset-y-0 -left-[4%] h-full w-[108%]">
                {DAI_LUA.map((d, i) => (
                    <path key={d} d={d} strokeOpacity={0.08 + 0.2 * Math.abs(Math.sin(i * 0.32))} />
                ))}
            </svg>
        </span>
    );
}

function KhungLinhVuc({ nganh, hien }) {
    const { mau } = nganh;
    return (
        <div
            inert={!hien}
            className={`absolute inset-0 flex items-end bg-linear-to-br transition-[opacity,visibility] motion-reduce:transition-none ${mau} ${nganh.nen} ${hien ? 'z-10 duration-300' : 'pointer-events-none invisible opacity-0 delay-300 duration-0'}`}
        >
            <HieuUngNen />

            <div className="absolute inset-0 lg:left-[37%]">
                {nganh.banChay.map((m, i) => (
                    <Link
                        key={m.id}
                        to={`/mau-website/${m.id}`}
                        aria-label={`Xem mẫu ${m.ten}`}
                        title={m.ten}
                        style={hien ? { transitionDelay: `${i * 70}ms` } : undefined}
                        className={`group/trang absolute bottom-0 outline-none transition motion-reduce:transition-none ${VI_TRI[i]} ${hien ? 'duration-700 ease-out' : 'translate-y-16 opacity-0 delay-300 duration-0'}`}
                    >
                        <span className="block h-full overflow-hidden rounded-t-lg bg-white shadow-[0_18px_40px_-8px_rgb(0_0_0/0.5)] transition duration-300 group-hover/trang:-translate-y-2 group-focus-visible/trang:outline-3 group-focus-visible/trang:outline-white lg:rounded-t-xl">
                            <img src={biaCua(m.id) ?? m.anh[0]} alt="" loading="lazy" decoding="async" className="block w-full" />
                        </span>
                    </Link>
                ))}
            </div>
            <span className="pointer-events-none absolute inset-0 z-30 bg-linear-to-t from-current from-28% via-current/85 via-42% to-transparent to-62% lg:hidden" aria-hidden="true" />

            <div className="pointer-events-none relative z-40 w-full p-5 text-white sm:p-7 lg:w-[40%] lg:self-center xl:p-12">
                <h3 className="text-3xl font-extrabold leading-tight sm:text-4xl xl:text-[3.25rem] xl:leading-[1.15]">{nganh.ten}</h3>
                <p className="mt-2 text-white/90 xl:mt-3 xl:text-xl">{nganh.moTa}</p>
                <Link to={`/mau-website?nganh=${nganh.id}#khu-loc`} className={`group/nganh pointer-events-auto mt-5 inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-bold transition duration-300 hover:shadow-lg active:scale-95 xl:mt-8 xl:px-8 xl:py-3.5 xl:text-base ${mau}`}>
                    Xem {nganh.soMau} mẫu
                    <MuiTen className="h-4 w-4 transition group-hover/nganh:translate-x-1" />
                </Link>
            </div>
        </div>
    );
}

function KhamPhaLinhVuc() {
    const { mauCoLuotBan } = useDonHang();
    const [moId, setMoId] = useState(null);
    const [napHet, setNapHet] = useState(false);
    const dsMau = mauCoLuotBan.filter((m) => m.loai !== 'admin-dashboard' && !m.daAn);
    const dsNganh = linhVucList
        .map((n) => {
            const cua = dsMau.filter((m) => m.nganh === n.id).sort((a, b) => b.luotBan - a.luotBan);
            return { ...n, soMau: cua.length, banChay: cua.slice(0, 5) };
        })
        .filter((n) => n.soMau > 0);

    if (dsNganh.length === 0) return null;
    const dangXem = dsNganh.find((n) => n.id === moId) ?? dsNganh[0];

    return (
        <section className="khung-giap py-10 sm:py-14" onPointerEnter={() => setNapHet(true)} onFocus={() => setNapHet(true)}>
            <div className="mx-auto max-w-trang px-trang">
                <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-blue-950 sm:text-4xl xl:text-5xl xl:leading-tight">
                        Mẫu web cho{' '}
                        <span className={`inline-block transition-colors duration-300 ${dangXem.mau}`}>mọi ngành nghề</span>
                    </h2>
                    <Link to="/mau-website#khu-loc" className={`group/xem rounded-full bg-current px-6 py-3 text-sm font-bold transition duration-300 hover:brightness-110 active:scale-95 ${dangXem.mau}`}>
                        <span className="inline-flex items-center gap-2.5 text-white">
                            Xem tất cả {dsMau.length} mẫu
                            <MuiTen className="h-4 w-4 transition group-hover/xem:translate-x-1" />
                        </span>
                    </Link>
                </div>

                <MenuLinhVuc ds={dsNganh} dangChon={dangXem.id} onChon={setMoId} className="-mx-(--le-trang) mt-6 px-trang sm:mt-8 lg:mx-0 lg:px-0" />

                <div className="relative isolate mt-4 h-[27rem] overflow-hidden rounded-2xl sm:h-[30rem] lg:mt-5 lg:h-[26rem] xl:h-[31rem]">
                    {dsNganh.filter((n) => napHet || n.id === dangXem.id).map((n) => (
                        <KhungLinhVuc key={n.id} nganh={n} hien={n.id === dangXem.id} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default KhamPhaLinhVuc;
