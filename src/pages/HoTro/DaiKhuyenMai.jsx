import { Link } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { laFlashSale, phanTramGiam } from '../../utils/nhanMau';
import { DemNguocTrongNgay } from '../TrangChu/FlashSale';

// DẢI FLASH SALE (trang Hỗ trợ, giữa Dịch vụ làm thêm và Góc mẹo hay): cùng màu và nội dung với khối Flash Sale 24h ở trang chủ
// (xanh đậm + mảng vàng chéo, nhãn cam, mức giảm cao nhất, đồng hồ đếm tới hết ngày), tràn sát 2 mép màn hình, không bo góc.
// Không có mẫu Flash Sale thì ẩn
function DaiKhuyenMai() {
    const { mauCoLuotBan } = useDonHang();
    const mauSale = mauCoLuotBan.filter((m) => !m.daAn && laFlashSale(m));
    if (mauSale.length === 0) return null;
    const giamNhieuNhat = Math.max(...mauSale.map(phanTramGiam));

    return (
        // Kéo tràn ra hết bề ngang dù đang nằm trong khung nội dung có lề
        <section aria-label="Flash sale 24h" className="relative left-1/2 mt-16 w-screen sm:mt-20 -translate-x-1/2 overflow-hidden bg-gradient-to-br from-[#2440aa] to-[#1f277d]">
            {/* Mảng vàng chéo góc phải như khối Flash Sale trang chủ (màn nhỏ ẩn cho dễ đọc) */}
            <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-br from-[#fbd43b] to-[#f9ce16] [clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)] lg:block" aria-hidden="true" />

            <div className="relative mx-auto flex max-w-trang flex-wrap items-center gap-x-8 gap-y-4 px-4 py-8 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    <p className="w-fit rounded-xl bg-gradient-to-b from-[#faaa04] to-orange-500 px-4 py-1 text-2xl font-black uppercase italic tracking-tight text-white shadow-md shadow-black/30 sm:text-3xl">
                        Flash sale 24h
                    </p>
                    <p className="flex items-center gap-2 whitespace-nowrap text-white">
                        <span className="text-sm font-extrabold uppercase leading-tight sm:text-base">Giảm<br />đến</span>
                        <span className="text-5xl font-black italic leading-none tracking-tight text-[#fbd43b] drop-shadow-[0_3px_0_rgba(0,0,0,0.3)] sm:text-6xl">
                            {giamNhieuNhat}<span className="text-3xl sm:text-4xl">%</span>
                        </span>
                    </p>
                </div>
                <DemNguocTrongNgay />
                <Link
                    to="/mau-website?uudai=flashSale"
                    className="inline-flex items-center gap-1 justify-self-end rounded-lg bg-[#fbd43b] px-5 py-2.5 text-sm font-bold text-[#1f277d] shadow-sm transition hover:bg-amber-300 sm:ml-auto lg:bg-[#1f277d] lg:text-white lg:hover:bg-[#2440aa]"
                >
                    Xem tất cả
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 6l6 6-6 6" />
                    </svg>
                </Link>
            </div>
        </section>
    );
}

export default DaiKhuyenMai;
