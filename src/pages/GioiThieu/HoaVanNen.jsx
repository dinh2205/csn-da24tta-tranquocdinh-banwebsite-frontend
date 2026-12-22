export function MangXanh({ className = '', lat = false }) {
    return (
        <svg viewBox="0 0 600 600" className={`pointer-events-none absolute ${lat ? '-scale-x-100' : ''} ${className}`} aria-hidden="true">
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

export function SongDuoi({ mau, className = '' }) {
    return (
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full sm:h-24 ${className}`} aria-hidden="true">
            <path d="M0 72c200-40 400-50 600-20s400 60 560 40 220-40 280-50v78H0Z" fill={mau} fillOpacity="0.35" />
            <path d="M0 90c200-40 400-50 600-20s400 60 560 40 220-40 280-50v60H0Z" fill={mau} />
        </svg>
    );
}
