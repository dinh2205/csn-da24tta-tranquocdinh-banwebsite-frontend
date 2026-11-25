// DÂY THÔNG trang trí mép trên thanh "Tìm thấy N mẫu" (chế độ Giáng Sinh), tự vẽ SVG:
// dải lá kim xanh chạy ngang (co giãn theo bề ngang), nơ đỏ ở giữa, quả châu đỏ / trắng / xanh treo lủng lẳng, kẹo gậy + ngôi sao vàng + bông tuyết.
// Đặt trong khung relative; không chặn chuột
// Quả châu chỉ treo ở khoảng giữa thanh (bên trái là số kết quả, bên phải là ô sắp xếp) cho khỏi che chữ
const CHAU = [
    { trai: '36%', mau: ['#ef4444', '#991b1b'], dai: 10 },
    { trai: '42%', mau: ['#f8fafc', '#94a3b8'], dai: 22 },
    { trai: '58%', mau: ['#3b82f6', '#1e3a8a'], dai: 18 },
    { trai: '64%', mau: ['#ef4444', '#991b1b'], dai: 8 },
];

function QuaChau({ mau: [sang, toi], dai }) {
    return (
        <svg viewBox={`0 0 30 ${dai + 30}`} className="h-auto w-6 sm:w-7" style={{ height: (dai + 30) * 0.9 }} aria-hidden="true">
            <path d={`M15 0V${dai}`} stroke="#ca8a04" strokeWidth="1.2" />
            <rect x="11" y={dai - 1} width="8" height="5" rx="1" fill="#eab308" />
            <circle cx="15" cy={dai + 16} r="12" fill={`url(#chau-${toi.slice(1)})`} />
            <ellipse cx="11" cy={dai + 11} rx="3.5" ry="2.5" fill="#fff" opacity="0.7" />
            <defs>
                <radialGradient id={`chau-${toi.slice(1)}`} cx="35%" cy="30%" r="75%">
                    <stop offset="0" stopColor={sang} />
                    <stop offset="1" stopColor={toi} />
                </radialGradient>
            </defs>
        </svg>
    );
}

function DayThong() {
    return (
        <div className="pointer-events-none absolute inset-x-0 -top-7 z-10 h-0" aria-hidden="true">
            {/* dải lá kim: 2 lớp xanh đậm / xanh sáng, co giãn bề ngang */}
            <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-11 w-full drop-shadow-[0_3px_3px_rgb(0_0_0/0.25)]">
                {Array.from({ length: 150 }, (_, i) => {
                    const x = i * 6.8;
                    const y = 20 + Math.sin(i * 1.3) * 3;
                    return (
                        <g key={i}>
                            <path d={`M${x} ${y}l-9 -14M${x} ${y}l9 -14M${x} ${y}l-11 9M${x} ${y}l11 9M${x} ${y}l0 16`} stroke={i % 3 === 0 ? '#14532d' : i % 3 === 1 ? '#166534' : '#15803d'} strokeWidth="4.5" strokeLinecap="round" />
                            <path d={`M${x + 5} ${y - 2}l-6 -10M${x + 5} ${y - 2}l7 -9`} stroke="#4ade80" strokeWidth="2" strokeLinecap="round" />
                        </g>
                    );
                })}
            </svg>
            {/* quả châu treo */}
            {CHAU.map((c) => (
                <span key={c.trai} className="absolute top-8 -translate-x-1/2" style={{ left: c.trai }}>
                    <QuaChau mau={c.mau} dai={c.dai} />
                </span>
            ))}
            {/* kẹo gậy + ngôi sao + bông tuyết trên dây */}
            <svg viewBox="0 0 40 50" className="absolute left-[30%] top-[-4px] h-11 w-9">
                <path d="M28 46V16a10 10 0 0 0-20 0v4" stroke="#fff" strokeWidth="7" strokeLinecap="round" fill="none" />
                <path d="M28 46V16a10 10 0 0 0-20 0v4" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" strokeDasharray="5 5" fill="none" />
            </svg>
            <svg viewBox="0 0 24 24" className="absolute left-[70%] top-0 h-7 w-7 drop-shadow">
                <path d="M12 1l3 7.3 7.8.6-6 5.1 1.9 7.6L12 17.5 5.3 21.6l1.9-7.6-6-5.1 7.8-.6Z" fill="#facc15" stroke="#ca8a04" strokeWidth="1" />
            </svg>
            {['left-[24%]', 'left-[56%]', 'left-[86%]'].map((v) => (
                <span key={v} className={`absolute top-1 text-lg leading-none text-white drop-shadow ${v}`}>❄</span>
            ))}
            {/* nơ đỏ giữa */}
            <svg viewBox="0 0 120 80" className="absolute left-1/2 top-[-10px] h-16 w-24 -translate-x-1/2 drop-shadow-md">
                <path d="M60 30C40 4 8 6 10 26s34 20 50 4Z" fill="#dc2626" />
                <path d="M60 30C80 4 112 6 110 26S76 46 60 30Z" fill="#dc2626" />
                <path d="M60 30C46 14 24 14 22 24c10 6 26 8 38 6Z" fill="#991b1b" opacity="0.5" />
                <path d="M60 30C74 14 96 14 98 24c-10 6-26 8-38 6Z" fill="#991b1b" opacity="0.5" />
                <path d="M56 32 36 76l12-4 8 8 4-44Z" fill="#b91c1c" />
                <path d="M64 32l20 44-12-4-8 8-4-44Z" fill="#b91c1c" />
                <circle cx="60" cy="31" r="9" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
            </svg>
        </div>
    );
}

export default DayThong;
