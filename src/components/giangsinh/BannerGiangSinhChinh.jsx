import anhOngNoel from '../../assets/giang-sinh/ong-noel.webp';

// BANNER GIÁNG SINH – BỐ CỤC CHÍNH (slider trang chủ), khác hẳn banner khuyến mãi đỏ (BannerGiangSinh) để khỏi 3 banner giống nhau:
// trời đêm xanh thông sâu, trăng + sao, dây đèn màu lấp lánh trên đầu, đồi tuyết trắng + cây thông dưới chân,
// chữ bên TRÁI (nhãn, tiêu đề "Giáng Sinh an lành", ưu đãi giảm đến 50%, nút), ông già Noel bên PHẢI đưa tay mời về phía chữ.
// children: nút đặt dưới dòng ưu đãi
const MAU_DEN = ['#facc15', '#ef4444', '#38bdf8', '#4ade80', '#f472b6'];

function CayThong({ x, cao, mau = '#14532d' }) {
    const r = cao * 0.42;
    return (
        <g transform={`translate(${x} 392)`}>
            <rect x={-cao * 0.05} y={-cao * 0.18} width={cao * 0.1} height={cao * 0.18} fill="#5b3a1e" />
            {[0, 1, 2].map((i) => (
                <path key={i} d={`M0 ${-cao + i * cao * 0.22} L${r - i * 2} ${-cao * 0.5 + i * cao * 0.2} H${-r + i * 2}Z`} fill={mau} />
            ))}
            {[0, 1, 2].map((i) => (
                <path key={`t${i}`} d={`M0 ${-cao + i * cao * 0.22} l${r * 0.45} ${cao * 0.2} q${-r * 0.45} ${-cao * 0.05} ${-r * 0.9} 0Z`} fill="#fff" opacity="0.85" />
            ))}
        </g>
    );
}

function NenChinh() {
    const sao = [[80, 40], [220, 90], [330, 30], [470, 70], [560, 25], [640, 110], [150, 150], [410, 140], [700, 50]];
    return (
        <svg viewBox="0 0 1000 392" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <defs>
                <linearGradient id="gscTroi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#052e1f" />
                    <stop offset="0.6" stopColor="#0b4a32" />
                    <stop offset="1" stopColor="#14684a" />
                </linearGradient>
                <radialGradient id="gscQuang" cx="72%" cy="45%" r="45%">
                    <stop offset="0" stopColor="#fde68a" stopOpacity="0.35" />
                    <stop offset="1" stopColor="#fde68a" stopOpacity="0" />
                </radialGradient>
            </defs>
            <rect width="1000" height="392" fill="url(#gscTroi)" />
            <rect width="1000" height="392" fill="url(#gscQuang)" />
            {/* trăng */}
            <circle cx="560" cy="70" r="30" fill="#fef9c3" />
            <circle cx="574" cy="62" r="28" fill="#0b4a32" />
            {sao.map(([x, y], i) => (
                <path key={i} className="sao-lap-lanh" style={{ animationDelay: `${-i * 0.4}s`, transformBox: 'fill-box', transformOrigin: 'center' }} d={`M${x} ${y - 6}l2 4 4 2-4 2-2 4-2-4-4-2 4-2Z`} fill="#fef3c7" />
            ))}
            {/* đồi tuyết + cây thông phủ tuyết */}
            <CayThong x={60} cao={150} />
            <CayThong x={140} cao={110} mau="#166534" />
            <CayThong x={520} cao={120} mau="#166534" />
            <CayThong x={600} cao={170} />
            <path d="M0 340 C150 300 300 330 470 315 S800 290 1000 320 V392 H0Z" fill="#f8fafc" />
            <path d="M0 365 C200 345 420 372 650 355 S900 350 1000 362 V392 H0Z" fill="#e2e8f0" />
            {/* dây đèn màu trên đầu */}
            <path d="M0 8 Q125 46 250 10 T500 10 T750 10 T1000 10" stroke="#1f2937" strokeWidth="2" fill="none" />
            {Array.from({ length: 24 }, (_, i) => {
                const x = 20 + i * 41.5;
                const pha = (x % 250) / 250;
                const y = 10 + Math.sin(pha * Math.PI) * 28;
                return (
                    <g key={i} transform={`translate(${x} ${y})`}>
                        <rect x="-3" y="0" width="6" height="5" fill="#374151" />
                        <ellipse cx="0" cy="12" rx="5" ry="8" fill={MAU_DEN[i % 5]} className="den-nhay" style={{ animationDelay: `${(i % 5) * 0.25}s` }} />
                    </g>
                );
            })}
        </svg>
    );
}

function BannerGiangSinhChinh({ children }) {
    return (
        <div className="relative aspect-255/100 w-full overflow-hidden">
            <NenChinh />
            {/* Ông già Noel bên phải, đứng trên đồi tuyết */}
            <img src={anhOngNoel} alt="Ông già Noel vác túi quà" loading="lazy" className="pointer-events-none absolute bottom-[-18%] right-[3%] h-[118%] w-auto select-none" />
            {/* Chữ bên trái */}
            <div className="absolute inset-y-0 left-[6%] flex w-[52%] flex-col items-start justify-center text-left">
                <span className="rounded-full bg-[#b91c1c] px-[1em] py-[0.3em] font-extrabold uppercase tracking-[0.18em] text-white ring-2 ring-[#fde68a]/70 text-[clamp(0.55rem,1vw,0.95rem)]">
                    🎄 Mùa lễ hội 2026
                </span>
                <p className="mt-[2.5%] whitespace-nowrap font-co-chu leading-[1.05] text-[#fde68a] drop-shadow-[0_3px_0_rgb(0_0_0/0.35)] text-[clamp(1.3rem,4.2vw,3.9rem)]">
                    Giáng Sinh an lành
                </p>
                <p className="mt-[2%] whitespace-nowrap font-extrabold text-white text-[clamp(0.7rem,1.6vw,1.5rem)]">
                    Mẫu web đón lễ hội · Giảm đến <span className="rounded-md bg-[#dc2626] px-[0.3em] text-[#fde68a]">50%</span>
                </p>
                {children}
            </div>
        </div>
    );
}

export default BannerGiangSinhChinh;
