import banhTraiTet from '../../assets/tet/banh-trai-tet.webp';
import bongMai from '../../assets/tet/bong-mai.svg';

// CỤM CHỮ "XUÂN Đinh Mùi" trên banner Tết: chữ XUÂN trắng khối to, chữ Đinh Mùi viết tay đè lên, bảng đỏ bên phải.
// Vẽ bằng SVG nên phóng to / thu nhỏ theo banner mà các lớp chữ không lệch nhau
const HOA = [[16, 186, 38], [24, 219, 24], [452, 224, 40], [484, 236, 24], [420, 242, 20]];

function ChuXuan({ className = '' }) {
    return (
        <svg viewBox="0 0 660 270" className={className} role="img" aria-label="Xuân Đinh Mùi – Mẫu web đón Tết">
            <defs>
                <linearGradient id="cx-do" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ee2f33" />
                    <stop offset="1" stopColor="#c5141b" />
                </linearGradient>
                <filter id="cx-bong" x="-10%" y="-10%" width="120%" height="130%">
                    <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#3c0000" floodOpacity="0.55" />
                </filter>
            </defs>
            <g filter="url(#cx-bong)">
                {/* Tấm nền đỏ góc khuyết + bảng bên phải cao hơn */}
                <path d="M26 84H440V222H26A16 16 0 0 0 10 206V100A16 16 0 0 0 26 84Z" fill="url(#cx-do)" />
                <path d="M452 34H632A18 18 0 0 0 650 52V204A18 18 0 0 0 632 222H452A18 18 0 0 0 434 204V52A18 18 0 0 0 452 34Z" fill="url(#cx-do)" />
            </g>
            <path d="M461 45H623A20 20 0 0 0 639 61V195A20 20 0 0 0 623 211H461A20 20 0 0 0 445 195V61A20 20 0 0 0 461 45Z" fill="none" stroke="#fff07a" strokeWidth="2" />
            <g fontFamily="'Be Vietnam Pro', sans-serif" fontWeight="800" fill="#fff" textAnchor="middle">
                <text x="222" y="166" fontSize="150" textLength="396" lengthAdjust="spacingAndGlyphs" stroke="#b3121a" strokeWidth="22" strokeLinejoin="round">XUÂN</text>
                <text x="222" y="166" fontSize="150" textLength="396" lengthAdjust="spacingAndGlyphs" stroke="#fff" strokeWidth="7" strokeLinejoin="round">XUÂN</text>
                <text x="542" y="93" fontSize="31">MẪU WEB</text>
                <text x="542" y="140" fontSize="37" fill="#fff07a">ĐÓN TẾT</text>
                <text x="542" y="187" fontSize="36">2027</text>
            </g>
            <g fontFamily="Lobster, cursive" fontSize="104" textAnchor="middle" strokeLinejoin="round" transform="rotate(-5 235 210)">
                <text x="238" y="226" fill="#8f0a10" stroke="#8f0a10" strokeWidth="20">Đinh Mùi</text>
                <text x="238" y="226" fill="#fff07a" stroke="#fff07a" strokeWidth="10">Đinh Mùi</text>
                <text x="238" y="226" fill="#d3191f">Đinh Mùi</text>
            </g>
            {HOA.map(([x, y, co]) => (
                <image key={x} href={bongMai} x={x - co / 2} y={y - co / 2} width={co} height={co} />
            ))}
            <image href={banhTraiTet} x="548" y="186" width="104" height="81" />
        </svg>
    );
}

export default ChuXuan;
