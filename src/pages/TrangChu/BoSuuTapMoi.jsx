import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import TheMau from '../../components/sanpham/TheMau';
import { useDonHang } from '../../context/DonHangContext';
import { laMoi } from '../../utils/nhanMau';

// 8 mẫu cố định của khối, đúng thứ tự dưới đây, không đổi khi thêm mẫu mới. Muốn đổi chỉ cần sửa id ở đây
// (mẫu nào bị ẩn / xóa thì lấy mẫu "Mới" gần nhất bù vào cho đủ 8)
const MAU_CO_DINH = ['PLBaoNgoc', 'PLHiros', 'GTDaiKim', 'GTVietRoof', 'TTBanTinClb', 'TTClbHocThuat', 'PLPortaFolio', 'TTBaoGiay'];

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

// BỘ SƯU TẬP MỚI NHẤT: 8 mẫu cố định ở trên, xếp trên 1 băng trượt ngang (máy tính thấy 4 thẻ, máy tính bảng 2, điện thoại 1 thẻ + mép thẻ sau).
// Nền xanh nhạt tràn hết chiều ngang
function BoSuuTapMoi() {
    const { mauCoLuotBan } = useDonHang();
    const bang = useRef(null);
    // Chấm dưới băng: mỗi chấm = 1 đoạn rộng bằng khung nhìn thấy
    const [soCham, setSoCham] = useState(1);
    const [chamHien, setChamHien] = useState(0);
    const capNhatCham = () => {
        const b = bang.current;
        if (!b) return;
        setSoCham(Math.max(1, Math.ceil((b.scrollWidth - 4) / b.clientWidth)));
        // Cuộn sát mép phải thì coi như đang ở chấm cuối
        const cuoi = b.scrollLeft + b.clientWidth >= b.scrollWidth - 4;
        setChamHien(cuoi ? Math.ceil((b.scrollWidth - 4) / b.clientWidth) - 1 : Math.round(b.scrollLeft / b.clientWidth));
    };
    useEffect(() => {
        capNhatCham();
        window.addEventListener('resize', capNhatCham);
        return () => window.removeEventListener('resize', capNhatCham);
    }, []);
    const lot = (huong) => bang.current?.scrollBy({ left: huong * bang.current.clientWidth, behavior: 'smooth' });
    const toiCham = (i) => bang.current?.scrollTo({ left: i * bang.current.clientWidth, behavior: 'smooth' });
    const coDinh = MAU_CO_DINH.map((id) => mauCoLuotBan.find((m) => m.id === id && !m.daAn)).filter(Boolean);
    const mauMoi = [
        ...coDinh,
        ...mauCoLuotBan
            .filter((m) => laMoi(m) && !m.daAn && !MAU_CO_DINH.includes(m.id))
            .sort((a, b) => b.ngayTao.localeCompare(a.ngayTao))
            .slice(0, Math.max(0, 8 - coDinh.length)),
    ];
    if (mauMoi.length === 0) return null;

    return (
        // Nền cả khối: xanh xám có vệt ngang mờ, mép trên bắt đầu đúng màu đáy ảnh "Mẫu nổi bật" (#58707a) rồi sáng dần
        // sang #5b757f, nên 2 khối hòa liền không thấy đường cắt. Nền trầm nên tiêu đề chữ trắng, nút trắng
        <section className="relative z-10 flow-root overflow-x-clip bg-[#5b757f] bg-[repeating-linear-gradient(178deg,rgb(255_255_255/0.03)_0_3px,transparent_3px_11px,rgb(0_0_0/0.035)_11px_14px,transparent_14px_26px),linear-gradient(180deg,#58707a,#5b757f_35%,#58717b)]">
            {/* Nội dung kéo lên trên (-mt) nằm đè lên đáy khối "Mẫu nổi bật"; nền khối giữ nguyên (overflow-x-clip để phần nhô lên không bị cắt) */}
            <div className="relative mx-auto -mt-14 max-w-trang px-trang pb-14 pt-0 sm:-mt-16">
                {/* 1. Hàng tiêu đề: trái là tên khối, phải là "Xem tất cả →" + 2 nút lướt ‹ › (máy tính) */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    {/* Tiêu đề dạng nhãn: khung đỏ (thân cua) chữ trắng, con cua ngồi trên mép trên bên phải nhãn */}
                    <div className="relative mt-12 sm:mt-14">
                        <ConCua className="cua-ngo absolute -top-9 right-3 h-12 w-auto drop-shadow-md sm:-top-11 sm:h-14" />
                        <h2 className="rounded-2xl bg-[#e2453c] px-5 py-2.5 text-2xl font-extrabold tracking-tight text-white shadow-[0_10px_24px_-10px_rgb(120_20_20/0.7)] sm:px-7 sm:py-3 sm:text-3xl">
                            Bộ sưu tập mới nhất
                        </h2>
                    </div>
                    <div className="flex items-center gap-3">
                        {/* Trang Mẫu website mặc định xếp mới nhất trước */}
                        <Link to="/mau-website#khu-loc" className="inline-flex items-center gap-1.5 rounded-xl bg-[#e2453c] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#e2453c]/40 transition hover:bg-[#c9352d] active:scale-95">
                            Xem tất cả
                            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        </Link>
                        {[
                            { huong: -1, nhan: 'Mẫu trước', d: 'm15 18-6-6 6-6' },
                            { huong: 1, nhan: 'Mẫu tiếp', d: 'm9 18 6-6-6-6' },
                        ].map((n) => (
                            <button
                                key={n.huong}
                                type="button"
                                onClick={() => lot(n.huong)}
                                aria-label={n.nhan}
                                className="hidden h-11 w-11 items-center justify-center rounded-full bg-[#ffc23d]/15 text-[#ffc23d] shadow-md transition hover:bg-[#e2453c] hover:text-[#ffd257] sm:flex"
                            >
                                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d={n.d} />
                                </svg>
                            </button>
                        ))}
                    </div>
                </div>

                {/* 2. Băng trượt ngang: thẻ thường (cùng cỡ "Mẫu nổi bật"), kéo / vuốt hoặc bấm ‹ › để lướt, dừng đúng mép thẻ */}
                <ul
                    ref={bang}
                    onScroll={capNhatCham}
                    className="-mx-2 mt-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-2 pb-4 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {mauMoi.map((m) => (
                        <li key={m.id} className="w-[85%] flex-none snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3.75rem)/4)]">
                            <TheMau mau={m} />
                        </li>
                    ))}
                </ul>

                {/* 3. Chấm báo đang ở đoạn nào của băng, bấm để nhảy tới */}
                {soCham > 1 && (
                    <div className="mt-4 flex justify-center gap-2">
                        {Array.from({ length: soCham }, (_, i) => (
                            <button
                                key={i}
                                type="button"
                                onClick={() => toiCham(i)}
                                aria-label={`Đoạn ${i + 1}`}
                                className={`h-2.5 rounded-full transition-all ${i === chamHien ? 'w-8 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/75'}`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

export default BoSuuTapMoi;
