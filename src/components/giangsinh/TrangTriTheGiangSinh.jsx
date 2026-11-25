// TRANG TRÍ THÂN THẺ MẪU sự kiện Giáng Sinh (tự vẽ SVG), đặt trong thân thẻ (relative, overflow-hidden):
//  - bông tuyết + ngôi sao mờ rải trên nền đỏ
//  - góc phải dưới: mảng xanh thông cong viền vàng, trong có lá thông, quả mọng đỏ, quả châu vàng, kẹo gậy
//  - kẹo gậy treo dưới ô giá (góc trái dưới)
// Không chặn chuột. Nội dung thẻ nằm trên (index.css .than-giang-sinh)
function BongTuyet({ x, y, r }) {
    return (
        <g transform={`translate(${x} ${y})`} stroke="#fff" strokeWidth={r / 6} strokeLinecap="round">
            {[0, 60, 120].map((g) => (
                <g key={g} transform={`rotate(${g})`}>
                    <path d={`M0 ${-r}V${r}M0 ${-r * 0.55}l${-r * 0.3} ${-r * 0.3}M0 ${-r * 0.55}l${r * 0.3} ${-r * 0.3}M0 ${r * 0.55}l${-r * 0.3} ${r * 0.3}M0 ${r * 0.55}l${r * 0.3} ${r * 0.3}`} />
                </g>
            ))}
        </g>
    );
}

// Kẹo gậy sọc đỏ trắng viền đỏ sẫm
function KeoGay({ className = '', style }) {
    return (
        <svg viewBox="0 0 40 64" className={className} style={style} aria-hidden="true">
            <defs>
                <pattern id="soc-keo" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
                    <rect width="9" height="9" fill="#fff7ed" />
                    <rect width="4.5" height="9" fill="#ef4444" />
                </pattern>
            </defs>
            <path d="M12 60 V20 a10 10 0 0 1 20 0 v4" fill="none" stroke="#7f1d1d" strokeWidth="11" strokeLinecap="round" />
            <path d="M12 60 V20 a10 10 0 0 1 20 0 v4" fill="none" stroke="url(#soc-keo)" strokeWidth="7.5" strokeLinecap="round" />
        </svg>
    );
}

function TrangTriTheGiangSinh() {
    return (
        <span className="tt-gs pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {/* bông tuyết + sao mờ */}
            <svg viewBox="0 0 400 200" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-20">
                <BongTuyet x={22} y={20} r={9} />
                <BongTuyet x={250} y={18} r={8} />
                <BongTuyet x={230} y={110} r={9} />
                <BongTuyet x={110} y={175} r={8} />
                <path d="M330 80l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="none" stroke="#fff" strokeWidth="1.5" />
            </svg>
            {/* góc phải dưới: mảng xanh thông viền vàng cong */}
            <svg viewBox="0 0 160 120" className="absolute bottom-0 right-0 h-[62%] max-h-28 w-auto">
                <path d="M160 0 C150 60 100 105 20 120 H160Z" fill="#166534" />
                <path d="M160 0 C150 60 100 105 20 120" fill="none" stroke="#f2c86b" strokeWidth="2.5" />
                {/* lá thông */}
                {Array.from({ length: 22 }, (_, i) => {
                    const x = 70 + (i % 11) * 9;
                    const y = 100 + Math.floor(i / 11) * 10 - (i % 3) * 3;
                    return <path key={i} d={`M${x} ${y}l${14 + (i % 4) * 3} ${-10 - (i % 3) * 3}`} stroke={i % 2 ? '#14532d' : '#3f9b5a'} strokeWidth="4" strokeLinecap="round" />;
                })}
                {/* quả mọng + quả châu vàng */}
                <circle cx="98" cy="113" r="6" fill="#ca9a3a" />
                <circle cx="114" cy="110" r="7" fill="#e11d48" />
                <circle cx="150" cy="102" r="9" fill="#d4a845" />
                <circle cx="150" cy="102" r="3.5" fill="#fde68a" />
            </svg>
            {/* kẹo gậy nhỏ trong góc xanh */}
            <KeoGay className="absolute bottom-0 right-[9%] h-8 w-auto rotate-[30deg]" />
            {/* kẹo gậy treo dưới ô giá */}
            <KeoGay className="absolute bottom-0 left-[1.1rem] h-9 w-auto -rotate-[25deg]" />
        </span>
    );
}

export default TrangTriTheGiangSinh;
