import { useRef } from 'react';

function MenuLinhVuc({ ds, dangChon, onChon, className = '' }) {
    const khung = useRef(null);
    const chon = (e, id) => {
        onChon(id);
        const k = khung.current;
        const nut = e.currentTarget;
        k.scrollTo({ left: nut.offsetLeft - (k.clientWidth - nut.offsetWidth) / 2, behavior: 'smooth' });
    };

    return (
        <div ref={khung} role="group" aria-label="Chọn lĩnh vực" className={`relative flex gap-2.5 overflow-x-auto py-1 [scrollbar-width:none] lg:grid lg:auto-cols-fr lg:grid-flow-col lg:overflow-visible ${className}`}>
            {ds.map((n) => {
                const chonRoi = n.id === dangChon;
                return (
                    <button
                        key={n.id}
                        type="button"
                        onClick={(e) => chon(e, n.id)}
                        aria-pressed={chonRoi}
                        className={`group w-36 min-w-0 flex-none text-left outline-none lg:w-auto ${n.mau}`}
                    >
                        <span className={`block aspect-8/5 overflow-hidden rounded-xl bg-linear-to-br shadow-sm transition duration-300 group-hover:-translate-y-0.5 group-hover:shadow-lg ${n.nen}`}>
                            <img src={n.anhNho} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                        </span>
                        <span className="mt-2.5 flex items-center gap-2 lg:max-xl:justify-center">
                            <span className="grid size-7 flex-none place-items-center rounded-full bg-current lg:max-xl:hidden 2xl:size-8" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 stroke-white 2xl:size-[18px]">
                                    <path d={n.icon} />
                                </svg>
                            </span>
                            <span className={`truncate text-sm font-bold underline-offset-4 group-focus-visible:underline lg:max-xl:text-xs 2xl:text-[15px] ${chonRoi ? '' : 'text-blue-950'}`}>
                                {n.tenNgan ?? n.tenGon ?? n.ten}
                            </span>
                        </span>
                        <span className={`mt-2 block h-1 rounded-full bg-current transition duration-300 ${chonRoi ? '' : 'scale-x-0 opacity-0'}`} aria-hidden="true" />
                    </button>
                );
            })}
        </div>
    );
}

export default MenuLinhVuc;
