// TIÊU ĐỀ KIỂU CHỮ STICKER dùng chung cho các khối ở Trang chủ (không khung):
// chữ tròn mập (Baloo 2), tô chuyển 2 màu + chấm bi bóng, viền trắng dày + viền đậm ngoài, đám chấm bi mờ phía sau,
// sao lấp lánh và 2 sticker nhỏ chủ đề web (con trỏ chuột, nhãn </>).
// mau: màu chính, mau2: màu thứ 2 của chữ (mặc định = mau sáng hơn); phu: dòng nhãn nhỏ phía trên; duoi: nội dung dưới (vd link)
// lon: cỡ to; as: thẻ HTML của tiêu đề (mặc định h2). Chữ truyền qua children (có thể có <br />)
// (mau / nen / duongDan của kiểu cửa sổ trình duyệt cũ vẫn nhận được, nen / duongDan không dùng)
function Sao({ className, mau }) {
    return (
        <svg viewBox="0 0 24 24" className={`sao-lap-lanh pointer-events-none absolute ${className}`} aria-hidden="true">
            <path d="M12 0c.8 6.6 5.4 11.2 12 12-6.6.8-11.2 5.4-12 12-.8-6.6-5.4-11.2-12-12C6.6 11.2 11.2 6.6 12 0Z" fill={mau} />
        </svg>
    );
}

function TieuDeSticker({ children, mau = '#2563eb', mau2, phu, duoi, lon = false, as: The = 'h2', className = '' }) {
    const m2 = mau2 ?? `color-mix(in srgb, ${mau} 45%, white)`;
    const dam = `color-mix(in srgb, ${mau} 45%, #0b1530)`;
    const co = lon ? 'text-[clamp(34px,4.4vw,64px)]' : 'text-[clamp(30px,3.4vw,48px)]';
    return (
        <div className={`relative inline-flex flex-col items-center text-center ${className}`}>
            {/* Đám chấm bi mờ phía sau */}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-10 -inset-y-4 -z-0"
                style={{
                    backgroundImage: `radial-gradient(color-mix(in srgb, ${mau} 55%, transparent) 1.6px, transparent 1.9px)`,
                    backgroundSize: '9px 9px',
                    maskImage: 'radial-gradient(ellipse at center, #000 30%, transparent 70%)',
                    WebkitMaskImage: 'radial-gradient(ellipse at center, #000 30%, transparent 70%)',
                }}
            />
            {phu && (
                <span className="relative z-30 mb-3 -rotate-2 rounded-full border-2 border-white px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white shadow-md sm:text-xs" style={{ background: mau }}>
                    {phu}
                </span>
            )}
            <The className={`relative z-10 font-sticker font-extrabold leading-[1.02] tracking-tight ${co}`}>
                {/* Lớp viền: trắng dày + viền đậm ngoài + bóng lệch xuống */}
                <span
                    aria-hidden="true"
                    className="absolute inset-0 select-none"
                    style={{ WebkitTextStroke: lon ? '14px #fff' : '11px #fff', color: '#fff', filter: `drop-shadow(0 0 1.5px ${dam}) drop-shadow(0 0 1px ${dam}) drop-shadow(0 4px 0 ${dam})` }}
                >
                    {children}
                </span>
                {/* Lớp chữ màu: chấm bi bóng + chuyển 2 màu */}
                <span
                    className="relative"
                    style={{
                        backgroundImage: `radial-gradient(rgb(255 255 255 / 0.35) 1.2px, transparent 1.5px), linear-gradient(180deg, ${m2} 0%, ${mau} 55%, ${dam} 100%)`,
                        backgroundSize: '7px 7px, 100% 100%',
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        color: 'transparent',
                        WebkitTextFillColor: 'transparent',
                    }}
                >
                    {children}
                </span>
            </The>
            {/* Sao lấp lánh */}
            <Sao mau="#fde047" className="-left-7 top-1 h-5 w-5" />
            <Sao mau="#fff" className="-left-3 bottom-2 h-3 w-3 [animation-delay:-0.8s]" />
            <Sao mau={m2} className="-right-6 top-0 h-4 w-4 [animation-delay:-1.4s]" />
            {/* Sticker chủ đề web: con trỏ chuột (dưới phải), nhãn </> (trên trái) */}
            <svg viewBox="0 0 24 24" className="pointer-events-none absolute -bottom-1 -right-7 z-20 h-7 w-7 rotate-[-12deg] drop-shadow-md" aria-hidden="true">
                <path d="M4 2l16 9-7 1.6L9.5 20Z" fill={mau} stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
            </svg>
            {/* Có dòng nhãn phía trên thì đặt thấp xuống ngang chữ để không che nhãn */}
            <span
                aria-hidden="true"
                className={`pointer-events-none absolute z-20 rotate-[-14deg] rounded-md border-2 border-white px-1.5 font-mono text-[11px] font-bold text-white shadow-md ${phu ? '-left-10 top-1/3' : '-left-9 -top-2'}`}
                style={{ background: dam }}
            >
                &lt;/&gt;
            </span>
            {duoi && <div className="relative z-10 mt-2">{duoi}</div>}
        </div>
    );
}

export default TieuDeSticker;
