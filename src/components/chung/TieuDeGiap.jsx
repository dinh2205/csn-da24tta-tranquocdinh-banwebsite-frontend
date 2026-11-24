// TIÊU ĐỀ KIỂU MẶT GIÁP ROBOT dùng chung cho các khối ở Trang chủ (cùng dáng thẻ "Khám phá theo lĩnh vực"):
// 2 cánh vai 2 bên có sọc, tấm giáp bạc vát góc, gờ đèn trên đầu, màn hình tối ở giữa có góc ngắm, 4 đinh tán.
// mau: màu chủ đạo của khối (cánh vai, gờ đèn, góc ngắm, viền màn hình); soc: màu sọc trên cánh vai; nen: màu màn hình
// as: thẻ HTML của tiêu đề (mặc định h2). Chữ truyền qua children
const VAT = (n) => `polygon(${n}px 0, calc(100% - ${n}px) 0, 100% ${n}px, 100% calc(100% - ${n}px), calc(100% - ${n}px) 100%, ${n}px 100%, 0 calc(100% - ${n}px), 0 ${n}px)`;

function TieuDeGiap({ children, mau = '#2563eb', soc = '#ef4444', nen = '#0b1a3d', as: The = 'h2', className = '' }) {
    const canh = (phai) => ({
        background: `repeating-linear-gradient(${phai ? 120 : 60}deg, transparent 0 10px, ${soc} 10px 17px, transparent 17px 28px) center / 100% 46% no-repeat, linear-gradient(135deg, ${mau}, color-mix(in srgb, ${mau} 55%, black))`,
        clipPath: phai ? 'polygon(0 12%, 70% 0, 100% 30%, 100% 70%, 70% 100%, 0 88%)' : 'polygon(100% 12%, 30% 0, 0 30%, 0 70%, 30% 100%, 100% 88%)',
    });
    return (
        <div className={`relative inline-flex items-center drop-shadow-[0_14px_26px_rgba(5,12,40,0.5)] ${className}`}>
            {/* Cánh vai trái / phải */}
            <span aria-hidden="true" className="absolute -left-8 top-1/2 h-[84%] w-14 -translate-y-1/2 sm:-left-11 sm:w-20" style={canh(false)} />
            <span aria-hidden="true" className="absolute -right-8 top-1/2 h-[84%] w-14 -translate-y-1/2 sm:-right-11 sm:w-20" style={canh(true)} />
            {/* Tấm giáp bạc */}
            <div className="relative p-1.5 sm:p-2" style={{ clipPath: VAT(14), background: 'linear-gradient(180deg,#f1f5f9 0%,#cbd5e1 45%,#94a3b8 55%,#e2e8f0 100%)' }}>
                {/* Gờ đèn trên đầu */}
                <span aria-hidden="true" className="den-robot absolute left-1/2 top-0 z-10 h-1.5 w-1/4 -translate-x-1/2 rounded-b" style={{ background: mau, boxShadow: `0 0 10px ${mau}` }} />
                {/* Đinh tán */}
                {['left-1 top-1', 'right-1 top-1', 'left-1 bottom-1', 'right-1 bottom-1'].map((v) => (
                    <span key={v} aria-hidden="true" className={`absolute z-10 h-2 w-2 rounded-full border border-[#334155] bg-[radial-gradient(circle_at_35%_35%,#e2e8f0,#64748b_60%)] ${v}`} />
                ))}
                {/* Màn hình tối */}
                <div
                    className="relative px-7 py-2 sm:px-10 sm:py-2.5"
                    style={{
                        clipPath: VAT(10),
                        background: `linear-gradient(rgb(255 255 255 / 0.05) 1px, transparent 1px) 0 0 / 12px 12px, linear-gradient(90deg, rgb(255 255 255 / 0.05) 1px, transparent 1px) 0 0 / 12px 12px, linear-gradient(180deg, ${nen}, color-mix(in srgb, ${nen} 70%, black))`,
                        boxShadow: `inset 0 0 0 2px ${mau}`,
                    }}
                >
                    {/* 4 góc ngắm */}
                    {['left-2 top-1.5 border-l-2 border-t-2', 'right-2 top-1.5 border-r-2 border-t-2', 'left-2 bottom-1.5 border-b-2 border-l-2', 'right-2 bottom-1.5 border-b-2 border-r-2'].map((v) => (
                        <span key={v} aria-hidden="true" className={`absolute h-2.5 w-2.5 ${v}`} style={{ borderColor: mau }} />
                    ))}
                    <The className="relative whitespace-nowrap text-2xl font-black uppercase italic tracking-tight sm:text-3xl" style={{ color: '#fff', textShadow: `0 0 12px color-mix(in srgb, ${mau} 70%, transparent)` }}>
                        {children}
                    </The>
                </div>
            </div>
        </div>
    );
}

export default TieuDeGiap;
