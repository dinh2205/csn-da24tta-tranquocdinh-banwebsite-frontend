// BANNER GIÁNG SINH: nền đỏ nhung + bông tuyết + dây thông vẽ bằng SVG; ông già Noel là ẢNH (assets/giang-sinh/ong-noel.webp, nền trong suốt)
// do chủ web cung cấp, đứng bên trái đưa tay mời về phía chữ, dây thông + quả thông + quả mọng bên phải,
// giữa là chữ "Merry Christmas" (Lobster) + nhãn trắng. Dùng ở slider trang chủ và đầu trang Mẫu website.
// tiLe: class tỉ lệ khung (vd 'aspect-255/100' trang chủ, 'aspect-2560/705' trang Mẫu website); hình vẽ tự cắt vừa khung (slice)
// nhan: chữ trong nhãn trắng; children: nút / nội dung thêm dưới nhãn

// Bông tuyết 6 cánh
function BongTuyet({ x, y, r = 14, o = 0.9 }) {
    return (
        <g transform={`translate(${x} ${y})`} stroke="#fff" strokeWidth={r / 7} strokeLinecap="round" opacity={o}>
            {[0, 60, 120].map((g) => (
                <g key={g} transform={`rotate(${g})`}>
                    <path d={`M0 ${-r}V${r}`} />
                    <path d={`M0 ${-r * 0.6}l${-r * 0.3} ${-r * 0.3}M0 ${-r * 0.6}l${r * 0.3} ${-r * 0.3}M0 ${r * 0.6}l${-r * 0.3} ${r * 0.3}M0 ${r * 0.6}l${r * 0.3} ${r * 0.3}`} />
                </g>
            ))}
        </g>
    );
}

// Quả thông: hình giọt nâu + các vảy
function QuaThong({ x, y, s = 1, xoay = 0 }) {
    return (
        <g transform={`translate(${x} ${y}) rotate(${xoay}) scale(${s})`}>
            <ellipse cx="0" cy="0" rx="22" ry="30" fill="#7c4a24" />
            {[-18, -6, 6, 18].map((yy) =>
                [-12, 0, 12].map((xx) => <path key={`${xx}${yy}`} d={`M${xx - 8} ${yy}q8 9 16 0`} stroke="#d6b48a" strokeWidth="2.5" fill="#9a6232" />),
            )}
        </g>
    );
}

// Chùm lá thông xù: lá kim tỏa tròn quanh 1 tâm, lớp dưới xanh đậm dài, lớp trên ngắn sáng (đầu lá), lệch góc theo hạt giống
function ChumThong({ x, y, r = 30, hat = 0 }) {
    const la = (n, dai, mau, rong, lech) =>
        Array.from({ length: n }, (_, i) => {
            const g = ((i * 360) / n + lech + hat * 37) * (Math.PI / 180);
            const d = dai * (0.75 + (((i * 7 + hat) % 5) / 5) * 0.35);
            return <path key={i} d={`M0 0L${(d * Math.cos(g)).toFixed(1)} ${(d * Math.sin(g)).toFixed(1)}`} stroke={mau} strokeWidth={rong} strokeLinecap="round" />;
        });
    return (
        <g transform={`translate(${x} ${y})`}>
            {la(26, r, '#14532d', 4.2, 0)}
            {la(22, r * 0.8, '#15803d', 3.4, 8)}
            {la(18, r * 0.55, '#22c55e', 2.6, 4)}
            {la(10, r * 0.3, '#4ade80', 2, 12)}
        </g>
    );
}

function HinhGiangSinh() {
    // Bông tuyết rải cố định
    const tuyet = [[330, 60, 16], [420, 300, 12], [560, 40, 10], [640, 330, 16], [470, 140, 8], [700, 90, 9], [380, 200, 7], [600, 250, 9], [520, 360, 11], [300, 340, 9]];
    return (
        <svg viewBox="0 0 1000 392" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <defs>
                <radialGradient id="gsNen" cx="50%" cy="45%" r="70%">
                    <stop offset="0" stopColor="#d61f2c" />
                    <stop offset="1" stopColor="#8f0d17" />
                </radialGradient>
                <linearGradient id="gsAo" x1="0" x2="1">
                    <stop offset="0" stopColor="#7f1d1d" />
                    <stop offset="1" stopColor="#b91c1c" />
                </linearGradient>
            </defs>
            <rect width="1000" height="392" fill="url(#gsNen)" />
            {/* Tấm vách đỏ đậm bên trái (sau lưng ông Noel) */}
            <rect x="0" y="0" width="292" height="392" fill="#a5121e" />
            <rect x="286" y="0" width="8" height="392" fill="#7a0b14" opacity="0.6" />
            {tuyet.map(([x, y, r], i) => (
                <BongTuyet key={i} x={x} y={y} r={r} o={0.55 + (i % 3) * 0.15} />
            ))}

            {/* DÂY THÔNG bên phải: cành kim xanh dày, quả thông nâu, quả mọng đỏ, vài bông tuyết trắng */}
            <g>
                {/* nền dải thông xanh tối để không lộ nền đỏ giữa các chùm */}
                <path d="M880 0C860 80 870 160 858 240S866 360 872 392H1000V0Z" fill="#0f3d24" />
                {Array.from({ length: 13 }, (_, h) =>
                    [0, 1, 2].map((c) => (
                        <ChumThong key={`${h}-${c}`} x={872 + c * 48 + (h % 2) * 22 + Math.sin(h) * 6} y={-6 + h * 32} r={34 + ((h + c) % 3) * 4} hat={h * 3 + c} />
                    )),
                )}
                <QuaThong x={905} y={40} s={1} xoay={-20} />
                <QuaThong x={870} y={175} s={0.9} xoay={15} />
                <QuaThong x={930} y={300} s={1.05} xoay={-10} />
                {[[850, 20], [862, 30], [930, 120], [942, 112], [840, 260], [852, 270], [960, 210], [890, 360], [902, 352]].map(([x, y], i) => (
                    <circle key={i} cx={x} cy={y} r="8" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.5" />
                ))}
                <BongTuyet x={860} y={110} r={14} />
                <BongTuyet x={950} y={250} r={12} />
            </g>
        </svg>
    );
}

import anhOngNoel from '../../assets/giang-sinh/ong-noel.webp';

// Nhãn tròn răng cưa vàng "GIẢM ĐẾN x%" (đỉnh sao 32 cánh)
const RANG_CUA = Array.from({ length: 32 }, (_, i) => {
    const g = (i * Math.PI) / 16;
    const r = i % 2 ? 42 : 50;
    return `${i ? 'L' : 'M'}${(50 + r * Math.cos(g)).toFixed(1)} ${(50 + r * Math.sin(g)).toFixed(1)}`;
}).join('') + 'Z';

// giam: hiện nhãn "GIẢM ĐẾN x%" nổi bật cạnh chữ (banner khuyến mãi / trang sự kiện)
function BannerGiangSinh({ tiLe = 'aspect-255/100', nhan = 'Mùa lễ hội · Mẫu web Giáng Sinh', giam, children, className = '' }) {
    return (
        <div className={`relative w-full overflow-hidden ${tiLe} ${className}`}>
            <HinhGiangSinh />
            {/* Ông già Noel: cao hơn khung một chút (cắt bớt phần chân), không bóng đổ */}
            <img src={anhOngNoel} alt="Ông già Noel vác túi quà" loading="lazy" className="pointer-events-none absolute left-[1%] top-[4%] h-[125%] w-auto select-none" />
            {/* Chữ ở giữa (giữa vùng đỏ, lệch phải một chút so với ông Noel) */}
            <div className={`absolute inset-y-0 flex ${tiLe.includes('2560') ? 'left-[22%] right-[15%]' : 'left-[34%] right-[16%]'} flex-col items-center justify-center text-center`}>
                <p className="font-co-chu leading-[0.95] text-white drop-shadow-[0_4px_0_rgb(127_29_29/0.5)] text-[clamp(1.6rem,6.2vw,5.6rem)]">
                    Merry
                    <br />
                    Christmas
                </p>
                <span className="mt-[2%] rounded-md bg-white px-[1em] py-[0.35em] font-bold text-[#b91c1c] shadow-md text-[clamp(0.65rem,1.5vw,1.35rem)]">{nhan}</span>
                {children}
            </div>
            {giam && (
                <div className="absolute right-[16%] top-1/2 flex aspect-square w-[11%] min-w-14 -translate-y-1/2 rotate-[-10deg] flex-col items-center justify-center text-center">
                    <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full drop-shadow-[0_6px_10px_rgb(80_0_0/0.45)]" aria-hidden="true">
                        <path d={RANG_CUA} fill="#facc15" stroke="#fff" strokeWidth="2.5" />
                        <circle cx="50" cy="50" r="34" fill="none" stroke="#b91c1c" strokeWidth="1.5" strokeDasharray="3 3" />
                    </svg>
                    <span className="relative font-extrabold uppercase leading-none text-[#991b1b] text-[clamp(0.45rem,0.85vw,1rem)]">Giảm đến</span>
                    <span className="relative font-sticker font-extrabold leading-none text-[#b91c1c] text-[clamp(1rem,2.7vw,3rem)]">{giam}%</span>
                </div>
            )}
        </div>
    );
}

export default BannerGiangSinh;
