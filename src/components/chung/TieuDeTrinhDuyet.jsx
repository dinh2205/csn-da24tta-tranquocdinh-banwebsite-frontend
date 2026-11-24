// TIÊU ĐỀ KIỂU CỬA SỔ TRÌNH DUYỆT dùng chung cho các khối ở Trang chủ (hợp chủ đề bán mẫu website):
// thanh trên có 3 chấm đỏ / vàng / xanh + ô địa chỉ "websitedesign.vn/<duongDan>", vạch màu dưới thanh, thân tối chứa tiêu đề.
// mau: màu nhấn của khối (vạch dưới thanh, chấm ổ khóa, bóng chữ); nen: màu thân cửa sổ; duongDan: phần sau tên miền.
// phu: dòng chữ nhỏ trên tiêu đề (không bắt buộc); duoi: nội dung dưới tiêu đề (vd link); lon: cỡ to (tiêu đề chính của khối lớn)
// as: thẻ HTML của tiêu đề (mặc định h2). Chữ tiêu đề truyền qua children
function TieuDeTrinhDuyet({ children, mau = '#4fd8ff', nen = '#0b1a3d', duongDan = '', phu, duoi, lon = false, as: The = 'h2', className = '' }) {
    return (
        <div className={`inline-block overflow-hidden rounded-xl text-left shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)] ring-1 ring-white/15 ${className}`}>
            {/* Thanh trình duyệt */}
            <div className="flex items-center gap-3 bg-[#1e293b] px-3 py-2">
                <span className="flex flex-none gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-black/35 px-2.5 py-1 text-[11px] text-white/60" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke={mau} strokeWidth="2.4" strokeLinecap="round" className="h-3 w-3 flex-none">
                        <rect x="5" y="11" width="14" height="9" rx="2" />
                        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                    </svg>
                    <span className="truncate">
                        websitedesign.vn<span className="text-white/90">/{duongDan}</span>
                    </span>
                </span>
            </div>
            {/* Vạch màu nhấn dưới thanh */}
            <div className="h-[3px]" style={{ background: mau, boxShadow: `0 0 10px ${mau}` }} aria-hidden="true" />
            {/* Thân cửa sổ: lưới mờ + tiêu đề */}
            <div
                className={`text-center ${lon ? 'px-8 py-5 sm:px-14 sm:py-6' : 'px-7 py-2.5 sm:px-10 sm:py-3'}`}
                style={{
                    background: `linear-gradient(rgb(255 255 255 / 0.04) 1px, transparent 1px) 0 0 / 14px 14px, linear-gradient(90deg, rgb(255 255 255 / 0.04) 1px, transparent 1px) 0 0 / 14px 14px, linear-gradient(180deg, ${nen}, color-mix(in srgb, ${nen} 70%, black))`,
                }}
            >
                {phu && (
                    <p className="mb-1 text-[11px] font-extrabold uppercase tracking-[0.25em] sm:text-xs" style={{ color: mau }}>
                        {phu}
                    </p>
                )}
                <The
                    className={`whitespace-nowrap font-black uppercase italic tracking-tight ${lon ? 'text-[clamp(22px,2.4vw,40px)] leading-[1.08]' : 'text-2xl sm:text-3xl'}`}
                    style={{ color: '#fff', textShadow: `0 0 14px color-mix(in srgb, ${mau} 60%, transparent)` }}
                >
                    {children}
                </The>
                {duoi && <div className="mt-2">{duoi}</div>}
            </div>
        </div>
    );
}

export default TieuDeTrinhDuyet;
