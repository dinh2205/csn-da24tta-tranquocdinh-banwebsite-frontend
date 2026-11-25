import { useState } from 'react';
import { Link } from 'react-router-dom';
import TheMau from '../../components/sanpham/TheMau';
import { Choi, Hoa } from './GocMeoVideo';
import { useDonHang } from '../../context/DonHangContext';
import { laMoi } from '../../utils/nhanMau';

// 12 mẫu cố định của khối, đúng thứ tự dưới đây (trang 1: 8 mẫu đầu, trang 2: 4 mẫu sau). Muốn đổi chỉ cần sửa id ở đây
// (mẫu nào bị ẩn / xóa thì lấy mẫu "Mới" gần nhất bù vào cho đủ)
const MAU_CO_DINH = [
    'PLBaoNgoc', 'PLHiros', 'GTDaiKim', 'GTVietRoof', 'TTBanTinClb', 'TTClbHocThuat', 'PLPortaFolio', 'TTBaoGiay',
    'BHNestora', 'BHNextech', 'GTVistaLand', 'GTVivago',
];
const MOI_TRANG = 8; // 2 hàng x 4 mẫu

// Con cua nhỏ (SVG) ngồi trên mép nhãn tiêu đề: thân đỏ, bụng vàng, 2 mắt trên cuống, 2 càng giơ lên, chân 2 bên
function ConCua({ className = '' }) {
    return (
        <svg viewBox="0 0 120 80" className={className} aria-hidden="true">
            {/* Chân */}
            <g stroke="#b9302a" strokeWidth="5" strokeLinecap="round" fill="none">
                <path d="M28 52 14 60M27 58 14 70M30 63 20 76" />
                <path d="M92 52 106 60M93 58 106 70M90 63 100 76" />
            </g>
            {/* Càng */}
            <g fill="#e2453c" stroke="#b9302a" strokeWidth="2">
                <path d="M30 44C18 40 10 30 12 18c6 2 10 6 12 10 1-6 5-10 10-12-1 10-2 18-4 28Z" />
                <path d="M90 44c12-4 20-14 18-26-6 2-10 6-12 10-1-6-5-10-10-12 1 10 2 18 4 28Z" />
            </g>
            {/* Cuống mắt + mắt */}
            <g stroke="#b9302a" strokeWidth="4" strokeLinecap="round">
                <path d="M50 34V22M70 34V22" />
            </g>
            <circle cx="50" cy="18" r="8" fill="#fff" stroke="#b9302a" strokeWidth="2" />
            <circle cx="70" cy="18" r="8" fill="#fff" stroke="#b9302a" strokeWidth="2" />
            <circle cx="51.5" cy="19" r="3.5" fill="#1f2937" />
            <circle cx="68.5" cy="19" r="3.5" fill="#1f2937" />
            {/* Thân đỏ + bụng vàng + má hồng + miệng cười */}
            <ellipse cx="60" cy="52" rx="32" ry="22" fill="#e2453c" stroke="#b9302a" strokeWidth="2" />
            <ellipse cx="60" cy="58" rx="20" ry="11" fill="#ffc23d" />
            <circle cx="42" cy="50" r="3.5" fill="#ff8a80" />
            <circle cx="78" cy="50" r="3.5" fill="#ff8a80" />
            <path d="M54 50q6 5 12 0" stroke="#7f1d1d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
    );
}

// BỘ SƯU TẬP MỚI NHẤT: 8 mẫu cố định ở trên, nằm trong khung hồng đỏ nhạt, 2 hàng x 4 mẫu (máy tính).
// Nền xanh nhạt tràn hết chiều ngang
function BoSuuTapMoi() {
    const { mauCoLuotBan } = useDonHang();
    const coDinh = MAU_CO_DINH.map((id) => mauCoLuotBan.find((m) => m.id === id && !m.daAn)).filter(Boolean);
    const mauMoi = [
        ...coDinh,
        ...mauCoLuotBan
            .filter((m) => laMoi(m) && !m.daAn && !MAU_CO_DINH.includes(m.id))
            .sort((a, b) => b.ngayTao.localeCompare(a.ngayTao))
            .slice(0, Math.max(0, MAU_CO_DINH.length - coDinh.length)),
    ];
    const [trang, setTrang] = useState(0);
    const soTrang = Math.max(1, Math.ceil(mauMoi.length / MOI_TRANG));
    const trangHien = Math.min(trang, soTrang - 1);
    const doiTrang = (huong) => setTrang((trangHien + huong + soTrang) % soTrang);
    if (mauMoi.length === 0) return null;

    return (
        // Nền đồi cỏ xanh lá (nối tiếp nền trời của "Mẫu nổi bật" bên trên): cỏ nhạt chuyển xanh lá đậm dần, hoa trắng + chồi lá trang trí
        <section className="relative z-10 flow-root overflow-x-clip bg-linear-to-b from-[#86efac] via-[#4ade80] to-[#22c55e]">
            <Hoa className="left-[4%] top-[30%] h-6 w-6" />
            <Hoa className="right-[3%] top-[45%] h-5 w-5" mau="#fef9c3" />
            <Hoa className="bottom-10 left-[2%] h-5 w-5" mau="#fef9c3" />
            <Hoa className="bottom-16 right-[5%] h-6 w-6" />
            <Choi className="bottom-0 left-[3%] hidden h-20 w-20 lg:block" />
            <Choi className="bottom-0 right-[2%] hidden h-24 w-24 -scale-x-100 lg:block" />
            {/* Nội dung kéo lên trên (-mt) nằm đè lên đáy khối "Mẫu nổi bật"; nền khối giữ nguyên (overflow-x-clip để phần nhô lên không bị cắt) */}
            <div className="relative mx-auto max-w-trang px-trang pb-20 pt-0">
                {/* 1. Tiêu đề dạng nhãn: khung đỏ (thân cua) chữ trắng, con cua ngồi trên mép trên bên phải nhãn */}
                <div className="relative mt-10 w-fit sm:mt-12">
                    {/* Đã bỏ con cua (hàm ConCua vẫn giữ ở trên nếu muốn gắn lại) */}
                    <h2 className="rounded-2xl bg-white px-5 py-2.5 text-2xl font-extrabold tracking-tight text-[#15803d] ring-4 ring-[#bbf7d0] sm:px-7 sm:py-3 sm:text-3xl">Bộ sưu tập mới nhất</h2>
                </div>

                {/* 2. Khung hồng đỏ nhạt (theo tông nhãn tiêu đề): hàng điều khiển (chấm trang | Xem tất cả + ‹ ›) và 2 hàng mẫu
                    (máy tính 2 hàng x 4, máy tính bảng 2 cột, điện thoại 1 cột) */}
                <div className="mt-5 rounded-3xl bg-white/85 p-4 ring-4 ring-white/70 backdrop-blur-sm sm:p-6 lg:p-7">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    {/* Chấm trang: bấm để nhảy tới */}
                    <div className="flex items-center gap-2">
                        {soTrang > 1 &&
                            Array.from({ length: soTrang }, (_, i) => (
                                <button
                                    key={i}
                                    type="button"
                                    onClick={() => setTrang(i)}
                                    aria-label={`Trang ${i + 1}`}
                                    aria-current={i === trangHien}
                                    className={`h-2.5 rounded-full transition-all ${i === trangHien ? 'w-8 bg-[#16a34a]' : 'w-2.5 bg-[#16a34a]/30 hover:bg-[#16a34a]/60'}`}
                                />
                            ))}
                    </div>
                    <div className="flex items-center gap-2.5">
                        {/* Trang Mẫu website mặc định xếp mới nhất trước */}
                        <Link to="/mau-website#khu-loc" className="inline-flex items-center gap-1.5 rounded-xl bg-[#16a34a] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#15803d] active:scale-95">
                            Xem tất cả
                            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        </Link>
                        {/* ‹ › chuyển trang (vòng lại trang đầu) */}
                        {soTrang > 1 &&
                            [
                                { huong: -1, nhan: 'Trang trước', d: 'm15 18-6-6 6-6' },
                                { huong: 1, nhan: 'Trang sau', d: 'm9 18 6-6-6-6' },
                            ].map((n) => (
                                <button
                                    key={n.huong}
                                    type="button"
                                    onClick={() => doiTrang(n.huong)}
                                    aria-label={n.nhan}
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#16a34a] ring-1 ring-[#bbf7d0] transition hover:bg-[#16a34a] hover:text-white active:scale-90"
                                >
                                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d={n.d} />
                                    </svg>
                                </button>
                            ))}
                    </div>
                </div>

                <ul key={trangHien} className="hien-trang-bst grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                    {mauMoi.slice(trangHien * MOI_TRANG, (trangHien + 1) * MOI_TRANG).map((m) => (
                        <li key={m.id}>
                            <TheMau mau={m} />
                        </li>
                    ))}
                </ul>
                </div>
            </div>
            {/* Mép đồi cỏ lượn sóng thò xuống nền trời của dải tư vấn bên dưới: 2 lớp (xanh đậm phía sau, cùng màu đáy phía trước) để 2 phần nối mềm, không bị cắt ngang */}
            <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-[calc(100%-1px)] h-8 w-full sm:h-12" aria-hidden="true">
                <path d="M0 0H1440V30C1320 54 1200 22 1080 38C960 54 840 26 720 42C600 58 480 24 360 40C240 56 120 28 0 44Z" fill="#16a34a" />
                <path d="M0 0H1440V18C1300 42 1180 10 1040 26C900 42 780 12 640 28C500 44 380 14 240 30C140 40 60 22 0 30Z" fill="#22c55e" />
            </svg>
        </section>
    );
}

export default BoSuuTapMoi;
