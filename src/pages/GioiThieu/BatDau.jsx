import { Link } from 'react-router-dom';

// 7. SẴN SÀNG BẮT ĐẦU: cùng kiểu nền banner "Chào mừng bạn đến!" đầu trang (LoiChao.jsx):
// xanh dương chuyển màu, lưới ô vuông mờ, quầng sáng, nét cong trắng 2 bên, vài hình nhỏ lơ lửng
function BatDau() {
    return (
        <section className="relative overflow-hidden bg-linear-to-b from-[#1f6bff] to-[#0b4fd6]">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.08)_1px,transparent_1px)] bg-[size:44px_44px]" aria-hidden="true" />
            <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-[#7fb0ff]/30 blur-3xl" aria-hidden="true" />
            <svg viewBox="0 0 120 300" className="pointer-events-none absolute -left-6 top-0 h-full w-28 text-white/70" fill="none" aria-hidden="true">
                <path d="M10 10c80 40 90 120 30 160S20 280 90 295" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <circle cx="40" cy="170" r="22" stroke="currentColor" strokeWidth="3" />
            </svg>
            <svg viewBox="0 0 120 300" className="pointer-events-none absolute -right-6 top-0 h-full w-28 -scale-x-100 text-white/70" fill="none" aria-hidden="true">
                <path d="M10 10c80 40 90 120 30 160S20 280 90 295" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <span className="troi-noi pointer-events-none absolute left-[12%] top-[24%] hidden text-3xl sm:block" aria-hidden="true">💻</span>
            <span className="troi-noi pointer-events-none absolute right-[12%] top-[22%] hidden text-3xl sm:block" style={{ animationDelay: '-1.5s' }} aria-hidden="true">🚀</span>
            <span className="troi-noi pointer-events-none absolute bottom-[22%] left-[22%] hidden text-2xl sm:block" style={{ animationDelay: '-0.8s' }} aria-hidden="true">✨</span>

            <div data-hien="to" className="relative mx-auto flex max-w-trang flex-col items-center gap-5 px-4 py-16 text-center sm:px-6 sm:py-20">
                <h2 className="text-3xl font-black uppercase italic tracking-tight sm:text-4xl" style={{ color: '#fff', textShadow: '0 3px 0 #b9cdf7, 0 6px 0 #6f94e2, 0 14px 22px rgb(2 20 70 / 0.4)' }}>
                    Sẵn sàng bắt đầu?
                </h2>
                <p className="max-w-xl text-blue-100">
                    Duyệt qua hàng chục mẫu website đẹp, chọn mẫu phù hợp và đưa website của bạn vào hoạt động ngay hôm nay.
                </p>
                <Link
                    to="/mau-website"
                    className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#0b4fd6] shadow-lg shadow-blue-950/30 transition hover:bg-blue-50 active:scale-95"
                >
                    Xem tất cả mẫu website
                </Link>
            </div>
        </section>
    );
}

export default BatDau;
