// Họa tiết SVG nền dùng chung cho phần đầu trang Giới thiệu (Hình thành, Số liệu, Sứ mệnh).
// Cùng bảng màu: xanh dương #2563EB · xanh nhạt #93C5FD / #BFDBFE / #DBEAFE · navy #0f2b66 (phần "Chúng tôi là ai" bên dưới)
// Tất cả chỉ để trang trí: không bắt chuột, ẩn với trình đọc màn hình

// Mảng hình giọt nước mềm (2 lớp chồng nhau), đặt ở góc. lat: lật ngang để dùng bên trái
export function MangXanh({ className = '', lat = false }) {
    return (
        <svg viewBox="0 0 600 600" className={`pointer-events-none absolute ${lat ? '-scale-x-100' : ''} ${className}`} aria-hidden="true">
            {/* Màu đặc, sáng (không dùng độ mờ) để nền trắng trông sạch, không bị đục */}
            <defs>
                <linearGradient id="mang-ngoai" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#E0F2FE" />
                    <stop offset="1" stopColor="#EEF2FF" />
                </linearGradient>
                <linearGradient id="mang-trong" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#BAE6FD" />
                    <stop offset="1" stopColor="#C7D2FE" />
                </linearGradient>
            </defs>
            <path
                d="M421 61c76 41 141 122 136 210-5 87-80 180-170 228-90 47-195 49-271 4C40 458-7 365 3 280 13 194 80 116 158 71 236 26 345 20 421 61Z"
                fill="url(#mang-ngoai)"
            />
            <path
                d="M402 128c55 34 96 98 90 165-6 66-60 136-128 167-69 31-151 24-205-17S78 330 92 263c14-66 70-121 132-147 61-27 123-22 178 12Z"
                fill="url(#mang-trong)"
                fillOpacity="0.7"
            />
        </svg>
    );
}

// Chùm đường cong mảnh chạy ngang (như sóng), mờ dần 2 đầu
export function DuongSong({ className = '' }) {
    return (
        <svg viewBox="0 0 800 200" preserveAspectRatio="none" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
            <defs>
                <linearGradient id="duong-song-mo" x1="0" x2="1">
                    <stop offset="0" stopColor="#2563EB" stopOpacity="0" />
                    <stop offset="0.5" stopColor="#2563EB" stopOpacity="0.35" />
                    <stop offset="1" stopColor="#2563EB" stopOpacity="0" />
                </linearGradient>
            </defs>
            {[0, 18, 36, 54].map((d) => (
                <path key={d} d={`M0 ${120 - d} C 160 ${40 - d}, 320 ${190 - d}, 480 ${110 - d} S 720 ${50 - d}, 800 ${100 - d}`} fill="none" stroke="url(#duong-song-mo)" strokeWidth="1.5" />
            ))}
        </svg>
    );
}

// Sóng lấp kín mép dưới khung, cùng màu nền phần kế tiếp nên 2 phần nối liền nhau
export function SongDuoi({ mau, className = '' }) {
    return (
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full sm:h-24 ${className}`} aria-hidden="true">
            <path d="M0 72c200-40 400-50 600-20s400 60 560 40 220-40 280-50v78H0Z" fill={mau} fillOpacity="0.35" />
            <path d="M0 90c200-40 400-50 600-20s400 60 560 40 220-40 280-50v60H0Z" fill={mau} />
        </svg>
    );
}
