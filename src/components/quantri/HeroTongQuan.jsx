import { Link } from 'react-router-dom';
import anhTrangChu from '../../assets/quan-tri-trang-chu.webp';

// KHỐI GIỚI THIỆU ĐẦU TRANG TỔNG QUAN (lấy cảm hứng trang "Trò chơi của tôi" của Legion Zone):
// nền tối có hình khối chữ nhật vát góc mờ phía sau; trái là 4 tính năng (icon nét mảnh, tên đậm nghiêng,
// 1 dòng mô tả) + nút xanh có nhãn đỏ; phải là ảnh trang chủ cửa hàng đặt nghiêng phối cảnh 3D, nổi lên trong bóng tối.
// Màu viết thẳng để không bị lớp giao diện tối đổi màu.

const TINH_NANG = [
    { ten: 'Theo dõi doanh thu', moTa: 'Doanh thu, đơn hàng mỗi ngày, xem nhanh tình hình bán', icon: 'M3 17l6-6 4 4 8-8M15 7h6v6', to: '/admin/don-hang' },
    { ten: 'Quản lý mẫu website', moTa: 'Thêm, sửa, ẩn mẫu và cập nhật giá chỉ trong vài bước', icon: 'M4 4h16v16H4zM4 9h16M9 9v11', to: '/admin/mau-website' },
    { ten: 'Khuyến mãi', moTa: 'Tạo mã giảm giá, chạy Flash sale, Black Friday', icon: 'M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8ZM7.5 7.5h.01', to: '/admin/khuyen-mai' },
    { ten: 'Hỗ trợ khách hàng', moTa: 'Trả lời tin nhắn, xử lý yêu cầu dịch vụ của khách', icon: 'M8 10h8M8 14h5M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12Z', to: '/admin/phieu-ho-tro' },
];

// tongLuotBan: tổng lượt bán mọi mẫu (thẻ nổi trên ảnh; số mẫu đang bán đã có ở thẻ KPI bên dưới nên không lặp lại)
// soDonWeb: số đơn ghi nhận trên web (phần còn lại của lượt bán là lượt bán có sẵn trước khi có web)
function HeroTongQuan({ soDonCho = 0, tongLuotBan = 0, soDonWeb = 0 }) {
    // Ảnh chụp trang chủ cửa hàng Website Design (đặt nghiêng bên phải)
    const anh = anhTrangChu;
    return (
        <section className="hero-tq relative isolate -ml-4 -mt-4 overflow-hidden rounded-br-xl bg-[#0f1b45] pb-10 pl-10 pr-6 pt-14 sm:-ml-6 sm:-mt-6 sm:pl-16 sm:pr-10 lg:pb-14 lg:pt-20">
            {/* Hình khung cửa vát góc mờ phía sau (như logo chìm của Legion Zone): 2 trụ nối nhau bằng thanh ngang phía trên, giữa là tam giác */}
            <svg viewBox="60 20 480 420" preserveAspectRatio="xMinYMin meet" className="pointer-events-none absolute left-0 top-0 -z-10 h-[92%] w-auto opacity-[0.07]" fill="none" aria-hidden="true">
                <path fillRule="evenodd" d="M120 20h360l60 120v300H420V150l-30-50H210l-30 50v290H60V140Z" fill="#94a3b8" />
                <path d="M250 120h100l-50 90Z" fill="#94a3b8" />
            </svg>
            <div className="pointer-events-none absolute -right-20 top-1/2 -z-10 h-80 w-[36rem] -translate-y-1/2 rounded-full bg-[#2563eb]/20 blur-3xl" aria-hidden="true" />

            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.3fr)]">
                {/* TRÁI: logo + tính năng + nút */}
                <div>
                    {/* Tên thương hiệu bằng chữ, cùng màu logo: WEBSITE xanh dương sáng, DESIGN vàng cam */}
                    <p className="text-3xl font-black uppercase italic tracking-tight sm:text-4xl">
                        <span style={{ color: '#38b6ff' }}>Website</span> <span style={{ color: '#f7b733' }}>Design</span>
                    </p>
                    <ul className="mt-8 space-y-6">
                        {TINH_NANG.map((t) => (
                            <li key={t.ten}>
                                <Link to={t.to} className="group block">
                                    <span className="flex items-center gap-3">
                                        <svg viewBox="0 0 24 24" className="h-6 w-6 flex-none transition group-hover:scale-110" fill="none" stroke="#e2e8f0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <path d={t.icon} />
                                        </svg>
                                        <span className="hero-ten text-xl font-black italic tracking-tight transition group-hover:text-[#22d3ee]" style={{ color: '#f1f5f9' }}>
                                            {t.ten}
                                        </span>
                                    </span>
                                    <span className="hero-mota mt-1 block pl-9 text-sm" style={{ color: '#94a3b8' }}>{t.moTa}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <Link to="/admin/don-hang" className="relative mt-10 inline-flex items-center justify-center bg-[#2f6bff] px-10 py-3.5 text-base font-extrabold transition hover:bg-[#1f5bf0]" style={{ color: '#fff' }}>
                        Xem đơn hàng ngay
                        {soDonCho > 0 && (
                            <span className="absolute -right-6 -top-3 whitespace-nowrap rounded-md bg-[#ef4444] px-2 py-0.5 text-[11px] font-extrabold" style={{ color: '#fff' }}>
                                {soDonCho} đơn chờ xác nhận
                            </span>
                        )}
                    </Link>
                </div>

                {/* PHẢI: ảnh trang chủ cửa hàng nghiêng phối cảnh 3D */}
                <div className="relative hidden h-[30rem] lg:block" style={{ perspective: '1400px' }} aria-hidden="true">
                    {/* Quầng sáng xanh phía sau ảnh: làm ảnh nổi lên khỏi nền tối */}
                    <div className="pointer-events-none absolute left-[10%] top-1/2 h-[70%] w-[90%] -translate-y-1/2 rounded-full bg-[#2563eb]/35 blur-[80px]" />
                    {/* Bóng đổ mềm dưới tấm ảnh (như tấm màn hình Legion lơ lửng): vệt tối mờ, lệch xuống dưới */}
                    <div className="pointer-events-none absolute -right-16 bottom-0 left-4 h-16 translate-y-6 rounded-[50%] bg-black/60 blur-2xl" />
                    <div
                        className="absolute inset-y-6 -right-16 left-0 overflow-hidden rounded-md ring-1 ring-white/15"
                        style={{
                            transform: 'rotateY(-24deg) rotateX(10deg) rotateZ(-3deg)',
                            transformOrigin: 'left center',
                            // Không làm mờ mép: ảnh rõ trọn, nổi lên nhờ bóng đổ sâu + viền sáng mảnh
                            boxShadow: '0 40px 70px -20px rgb(0 0 0 / 0.85), 0 18px 30px -12px rgb(0 0 0 / 0.6), 0 0 0 1px rgb(96 165 250 / 0.12)',
                        }}
                    >
                        {anh && <img src={anh} alt="" className="h-full w-full object-cover object-top" />}
                        {/* Thẻ nổi nhỏ trên ảnh (như các ô "Over Drive / Bộ nhớ" của Legion) */}
                        <span className="absolute left-6 top-6 rounded-lg bg-[#0b1426]/90 px-4 py-3 shadow-lg shadow-black/40">
                            <span className="block text-2xl font-black italic" style={{ color: '#fff' }}>{tongLuotBan.toLocaleString('vi-VN')}</span>
                            <span className="block text-xs font-bold" style={{ color: '#93c5fd' }}>Lượt bán từ trước tới giờ</span>
                            <span className="block text-[11px]" style={{ color: '#cbd5e1' }} title="Gồm lượt bán có sẵn (trước khi có web, không có đơn chi tiết) và đơn ghi nhận trên web">
                                trong đó {soDonWeb.toLocaleString('vi-VN')} đơn ghi nhận trên web
                            </span>
                        </span>
                        <span className="absolute bottom-[34%] right-[36%] flex items-center gap-2 rounded-lg bg-[#0b1426]/90 px-3 py-2">
                            <span className="h-4 w-8 rounded-full bg-[#3b82f6] p-0.5"><span className="ml-auto block h-3 w-3 rounded-full bg-white" /></span>
                            <span className="text-xs font-bold" style={{ color: '#e2e8f0' }}>Đang bán</span>
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeroTongQuan;
