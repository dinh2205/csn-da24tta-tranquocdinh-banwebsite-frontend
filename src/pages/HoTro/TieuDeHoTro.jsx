// Tiêu đề chung các phần trang Hỗ trợ, kiểu thanh ngang căn trái:
//  trái: ô vuông xanh có icon + nhãn nhỏ dạng viên + tên phần (phần nhanManh chữ xanh) + 1 câu mô tả
//  dưới cùng là đường kẻ mảnh
// icon: đường vẽ SVG 24x24 (nét) · icon đặc thì truyền iconDac · giua: cả cụm nằm giữa (icon trên, chữ căn giữa)
function TieuDeHoTro({ nhan, truoc, nhanManh, moTa, icon, iconDac, giua }) {
    return (
        <div className={`flex gap-6 border-b border-slate-200 pb-6 ${giua ? 'justify-center text-center' : 'items-end justify-between'}`}>
            <div className={giua ? 'flex flex-col items-center gap-3' : 'flex items-start gap-4'}>
                <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-[#1863ff] text-white shadow-lg shadow-blue-600/30 sm:h-14 sm:w-14" aria-hidden="true">
                    {iconDac ? (
                        <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-current sm:h-7 sm:w-7">
                            <path d={iconDac} />
                        </svg>
                    ) : (
                        <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d={icon} />
                        </svg>
                    )}
                </span>
                <div>
                    <span className="inline-block rounded-full bg-[#1863ff]/10 px-3 py-1 text-xs font-bold text-[#1863ff]">{nhan}</span>
                    <h2 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-[#0b1f4d] sm:text-3xl">
                        {truoc} {nhanManh && <span className="text-[#1863ff]">{nhanManh}</span>}
                    </h2>
                    {moTa && <p className="mt-1.5 text-sm text-slate-500 sm:text-base">{moTa}</p>}
                </div>
            </div>
        </div>
    );
}

export default TieuDeHoTro;
