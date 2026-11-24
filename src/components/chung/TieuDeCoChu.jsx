// TIÊU ĐỀ KIỂU CHỮ THƯ PHÁP (cảm hứng chữ banner khuyến mãi) dùng chung cho các khối ở Trang chủ:
// chữ Lobster đậm nghiêng, tô chuyển 2 tông + lớp sạn mịn, viền trắng mảnh + quầng sáng mờ cùng màu,
// dải ruy-băng nghiêng phía trên (phu), chấm tròn vàng mờ và tam giác viền trang trí.
// mau: màu đậm, mau2: màu sáng (đầu chữ); phu: chữ trên ruy-băng; duoi: nội dung dưới (vd link); lon: cỡ to; as: thẻ tiêu đề (h2)
const SAN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E")`;

function TieuDeCoChu({ children, mau = '#2563eb', mau2, phu, duoi, lon = false, as: The = 'h2', className = '' }) {
    const sang = mau2 ?? `color-mix(in srgb, ${mau} 40%, white)`;
    const co = lon ? 'text-[clamp(40px,5vw,72px)]' : 'text-[clamp(34px,3.8vw,54px)]';
    return (
        <div className={`relative inline-flex flex-col items-center text-center ${className}`}>
            {/* Chấm tròn vàng mờ + tam giác viền trang trí */}
            <span aria-hidden="true" className="pointer-events-none absolute -left-6 bottom-2 h-9 w-9 rounded-full bg-[#fde68a]/60" />
            <span aria-hidden="true" className="pointer-events-none absolute -right-3 top-1/3 h-5 w-5 rounded-full bg-[#fde68a]/60" />
            <svg viewBox="0 0 20 20" className="pointer-events-none absolute -left-9 top-1/4 h-4 w-4 rotate-12" aria-hidden="true">
                <path d="M10 2 18 17H2Z" fill="none" stroke={mau} strokeWidth="2" strokeLinejoin="round" />
            </svg>
            <svg viewBox="0 0 20 20" className="pointer-events-none absolute -right-8 bottom-3 h-3.5 w-3.5 -rotate-12" aria-hidden="true">
                <path d="M10 2 18 17H2Z" fill="none" stroke={mau} strokeWidth="2.2" strokeLinejoin="round" />
            </svg>

            {/* Dải ruy-băng nghiêng phía trên, lệch trái như mẫu */}
            {phu && (
                <span className="relative z-20 -mb-2 -ml-[30%] -rotate-6">
                    <span
                        className="block whitespace-nowrap px-5 py-1 font-co-chu text-base text-[#0b1f4d] sm:text-lg"
                        style={{
                            background: `linear-gradient(90deg, color-mix(in srgb, ${mau} 55%, white), color-mix(in srgb, ${mau} 25%, white) 70%, transparent)`,
                            clipPath: 'polygon(0 18%, 100% 0, 96% 50%, 100% 100%, 0 82%, 4% 50%)',
                        }}
                    >
                        {phu}
                    </span>
                </span>
            )}

            <The className={`relative z-10 -skew-x-6 font-co-chu leading-[1.05] tracking-tight ${co}`}>
                {/* Chữ màu (sạn mịn + chuyển sáng → đậm); viền trắng mảnh bám sát nét chữ (4 bóng lệch 2px) + quầng sáng nhẹ cùng màu */}
                <span
                    className="relative inline-block pt-[0.18em] pb-[0.08em]"
                    style={{
                        filter: `drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff) drop-shadow(0 6px 12px color-mix(in srgb, ${mau} 35%, transparent))`,
                        backgroundImage: `${SAN}, linear-gradient(170deg, ${sang} 0%, ${mau} 55%, color-mix(in srgb, ${mau} 75%, #0b1530) 100%)`,
                        backgroundSize: '120px 120px, 100% 100%',
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        color: 'transparent',
                        WebkitTextFillColor: 'transparent',
                    }}
                >
                    {children}
                </span>
            </The>
            {duoi && <div className="relative z-10 mt-2">{duoi}</div>}
        </div>
    );
}

export default TieuDeCoChu;
