import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mauGoc } from '../../data/mau/mauWeb';

const ID_DAU = ['GTLumiSpa', 'BHShantiVeggie', 'BHGlowSkin'];
const ID_CHINH = [
    'LDBacSi1', 'PLBaoNgoc', 'GTVietRoof',
    'LDNoiThat', 'PLHiros', 'LDFashion',
    'GTLauAnVien', 'PLPortaFolio', 'PLQuocDinh',
    'GTHamsura', 'GTDaiKim', 'PLMinhChau',
];
const ANH_TUONG = [
    ...[...ID_DAU, ...ID_CHINH].map((id) => mauGoc.find((m) => m.id === id)).filter(Boolean),
    ...mauGoc.filter((m) => ![...ID_DAU, ...ID_CHINH].includes(m.id) && m.anh?.[0] && m.anh[0] !== '#'),
];
const COT_TUONG = Array.from({ length: Math.ceil(ANH_TUONG.length / 3) }, (_, c) => ANH_TUONG.slice(c * 3, c * 3 + 3));
const COT_VONG = [...COT_TUONG, ...COT_TUONG];

function TuongMau() {
    const dai = useRef(null);
    const keo = useRef(null);
    useEffect(() => {
        const el = dai.current;
        const c1 = el?.children[1], c4 = el?.children[4];
        if (c1 && c4) el.scrollLeft = (c1.offsetLeft + c4.offsetLeft + c4.offsetWidth) / 2 - el.clientWidth / 2;
    }, []);
    const [hienDai, setHienDai] = useState(false);
    const [xongHien, setXongHien] = useState(false);
    useEffect(() => {
        const el = dai.current;
        if (!el || !('IntersectionObserver' in window)) return setHienDai(true);
        const quan = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setHienDai(true); setTimeout(() => setXongHien(true), 2200); quan.disconnect(); }
        }, { threshold: 0.2 });
        quan.observe(el);
        return () => quan.disconnect();
    }, []);
    useEffect(() => {
        const el = dai.current;
        if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let raf;
        let truoc = performance.now();
        let du = el.scrollLeft;
        const chay = (bayGio) => {
            const dt = Math.min(64, bayGio - truoc);
            truoc = bayGio;
            const n = COT_TUONG.length;
            const vong = el.children[n] ? el.children[n].offsetLeft - el.children[0].offsetLeft : 0;
            if (!keo.current && vong > 0) {
                du += (dt * 40) / 1000;
                if (du >= vong) du -= vong;
                el.scrollLeft = du;
            } else {
                du = el.scrollLeft % (vong || 1);
            }
            raf = requestAnimationFrame(chay);
        };
        raf = requestAnimationFrame(chay);
        return () => cancelAnimationFrame(raf);
    }, []);
    const batDauKeo = (e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        keo.current = { x: e.clientX, s: dai.current.scrollLeft };
        dai.current.setPointerCapture(e.pointerId);
    };
    const dangKeo = (e) => {
        if (keo.current) dai.current.scrollLeft = keo.current.s - (e.clientX - keo.current.x);
    };
    const diToi = useNavigate();
    const moMau = (x, y) => {
        const id = document.elementFromPoint(x, y)?.closest('[data-mau]')?.dataset.mau;
        if (id) diToi(`/mau-website/${id}`);
    };
    const thaKeo = (e) => {
        const k = keo.current;
        keo.current = null;
        if (k && e?.type === 'pointerup' && Math.abs(e.clientX - k.x) < 6) moMau(e.clientX, e.clientY);
    };

    return (
        <div data-hien className="relative z-30 mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20">
            <div className="relative left-1/2 w-screen -translate-x-1/2">
                <div
                    ref={dai}
                    onPointerDown={batDauKeo}
                    onPointerMove={dangKeo}
                    onPointerUp={thaKeo}
                    onPointerCancel={thaKeo}
                    className="flex cursor-grab select-none gap-2 overflow-x-auto px-2 pb-6 pt-3 active:cursor-grabbing sm:gap-3 sm:pb-8 lg:gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    aria-label="Một số mẫu website, kéo ngang để xem thêm"
                >
                    {COT_VONG.map((cot, c) => (
                        <div key={c} className={'flex w-[46vw] flex-none flex-col gap-2 sm:w-[260px] sm:gap-3 lg:w-[300px] lg:gap-4 ' + ((c % COT_TUONG.length) % 2 ? 'mt-8 sm:mt-12' : '')}>
                            {cot.map((m, h) => (
                                <img
                                    key={`${m.id}-${c}`}
                                    data-mau={m.id}
                                    role="link"
                                    tabIndex={0}
                                    title={`Xem mẫu ${m.ten}`}
                                    onClick={(e) => e.nativeEvent.pointerType !== 'mouse' && diToi(`/mau-website/${m.id}`)}
                                    onKeyDown={(e) => e.key === 'Enter' && diToi(`/mau-website/${m.id}`)}
                                    style={hienDai && !xongHien ? { transitionDelay: Math.min(c, 8) * 80 + h * 120 + 'ms' } : undefined}
                                    src={m.anh[0]}
                                    alt={m.ten}
                                    loading="lazy"
                                    draggable={false}
                                    className={'aspect-[16/10] w-full cursor-pointer rounded-lg object-cover object-top shadow-xl shadow-black/50 transition duration-700 ease-out hover:scale-105 hover:duration-300 sm:rounded-xl ' + (hienDai ? 'translate-y-0 opacity-100' : '-translate-y-16 opacity-0')}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default TuongMau;
