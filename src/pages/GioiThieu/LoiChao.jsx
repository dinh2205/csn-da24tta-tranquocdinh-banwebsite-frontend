import { SongDuoi } from './HoaVanNen';
// BANNER LỜI CHÀO (đầu trang Giới thiệu, sát 2 mép, không bo góc): nền xanh dương có lưới ô vuông mờ,
// nét cong trắng 2 bên, chữ viết tay "Gửi lời chào", tiêu đề khối trắng nổi 3D "CHÀO MỪNG BẠN ĐẾN!"

// Bóng chữ khối 3D cho tiêu đề (nhiều lớp đổ xuống dưới)
const BONG_3D = '0 3px 0 #dbe6ff, 0 6px 0 #b9cdf7, 0 9px 0 #93b2ef, 0 12px 0 #6f94e2, 0 22px 30px rgb(2 20 70 / 0.45)';

function LoiChao() {
    return (
        <div id="loi-chao" className="relative flex min-h-[calc(100svh-180px)] flex-col items-center justify-center overflow-hidden bg-linear-to-b from-[#1f6bff] to-[#0b4fd6] px-5 pb-24 pt-12 text-center sm:pb-32">
            {/* Lưới ô vuông mờ + quầng sáng */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.08)_1px,transparent_1px)] bg-[size:44px_44px]" aria-hidden="true" />
            <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-[#7fb0ff]/30 blur-3xl" aria-hidden="true" />
            {/* Nét cong trắng 2 bên */}
            <svg viewBox="0 0 120 300" className="pointer-events-none absolute -left-6 top-1/3 h-72 w-28 text-white/70" fill="none" aria-hidden="true">
                <path d="M10 10c80 40 90 120 30 160S20 280 90 295" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <circle cx="40" cy="170" r="22" stroke="currentColor" strokeWidth="3" />
            </svg>
            <svg viewBox="0 0 120 300" className="pointer-events-none absolute -right-6 top-1/2 h-72 w-28 -scale-x-100 text-white/70" fill="none" aria-hidden="true">
                <path d="M10 10c80 40 90 120 30 160S20 280 90 295" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            {/* Mấy hình nhỏ lơ lửng */}
            <span className="troi-noi pointer-events-none absolute left-[12%] top-[22%] hidden text-3xl sm:block" aria-hidden="true">💻</span>
            <span className="troi-noi pointer-events-none absolute right-[12%] top-[20%] hidden text-3xl sm:block" style={{ animationDelay: '-1.5s' }} aria-hidden="true">🚀</span>
            <span className="troi-noi pointer-events-none absolute left-[22%] top-[52%] hidden text-2xl sm:block" style={{ animationDelay: '-0.8s' }} aria-hidden="true">✨</span>

            <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/85 sm:text-sm">Website Design · Kho mẫu website tiếng Việt</p>
                <p className="mt-3 text-4xl text-white sm:text-5xl" style={{ fontFamily: "'Segoe Script', 'Brush Script MT', cursive" }}>
                    Gửi lời chào
                </p>
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.35em] text-white sm:text-base">Cá nhân · Cửa hàng · Doanh nghiệp</p>
                <h2 className="mt-4 text-5xl font-black uppercase italic leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl" style={{ color: '#fff', textShadow: BONG_3D }}>
                    Chào mừng
                    <br />
                    bạn đến!
                </h2>
            </div>
            {/* Sóng trắng ở mép dưới: nối liền xuống phần "Hình thành và phát triển" (nền trắng) */}
            <SongDuoi mau="#ffffff" />
        </div>
    );
}

export default LoiChao;
