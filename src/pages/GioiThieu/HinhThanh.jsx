import { Link } from 'react-router-dom';
import nhanVien from '../../assets/gioi-thieu/nhan-vien-may-tinh-bang.webp';
import mauWeb from '../../data/mauWeb';
import { moChat } from '../../utils/phieuHoTro';
import { MangXanh } from './HoaVanNen';

// 1. HÌNH THÀNH VÀ PHÁT TRIỂN (đầu trang Giới thiệu)
// Bảng 3 tông màu của trang: xanh dương #2563EB (chính) · xanh nhạt #93C5FD / #F0F9FF (nhấn, nền) · xanh than #1E293B (chữ)
// Trái: tiêu đề, gạch nhấn, 4 đoạn giới thiệu, nút "Liên hệ tư vấn" (mở khung chat hỗ trợ).
// Phải: ảnh nhân viên áo TVU cầm máy tính bảng (đã tách nền) đứng nổi trên vòng tròn xanh, chân ảnh mờ dần;
// lưới chấm, 2 thẻ nổi (số mẫu, demo trên mọi thiết bị)
function HinhThanh() {
    const soMau = mauWeb.length;
    return (
        <section className="relative overflow-hidden bg-white">
            {/* Trang trí SVG (HoaVanNen.jsx): mảng giọt nước xanh góc phải trên */}
            <MangXanh className="-right-40 top-6 h-[40rem] w-[40rem]" />
            {/* Lưới chấm rất nhạt nửa trái, mờ dần sang phải để nền không bị trơn */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-2/3 bg-[radial-gradient(#2563EB_1px,transparent_1px)] bg-[length:22px_22px] opacity-[0.09] [mask-image:linear-gradient(to_right,black,transparent)]" aria-hidden="true" />

            <div className="relative mx-auto grid max-w-trang items-center gap-12 px-trang py-14 sm:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
                <div data-hien="trai">
                    <p className="text-center text-sm font-bold uppercase tracking-[0.2em] text-[#2563EB]">Về Website Design</p>
                    <h1 className="text-center mt-3 text-3xl font-black uppercase leading-tight tracking-tight text-[#2563EB] sm:text-4xl xl:text-[2.75rem]">
                        Hình thành và phát triển
                    </h1>

                    {/* Đoạn mở đầu: chữ lớn hơn, đọc lướt là hiểu */}
                    <p className="mt-7 text-lg leading-[1.75] text-[#1E293B]/85 sm:text-xl">
                        <b className="font-bold text-[#2563EB]">Website Design</b> được tạo nên từ một niềm tin: ai cũng xứng đáng có một website thật đẹp. Dù bạn là cá nhân,
                        cửa hàng nhỏ hay doanh nghiệp Việt, chỉ cần chọn mẫu ưng ý là đã có ngay một trang web chuyên nghiệp, chạy mượt, tiết kiệm cả thời gian lẫn chi phí.
                    </p>

                    {/* Dòng thời gian 3 mốc: thẻ trắng nối bằng đường dọc */}
                    <ol className="relative mt-8 space-y-4 before:absolute before:bottom-6 before:left-[1.375rem] before:top-6 before:w-0.5 before:bg-[#93C5FD] before:content-['']">
                        {[
                            {
                                moc: 'Khởi đầu',
                                bieuTuong: 'M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8',
                                noiDung: 'Một nhóm bạn trẻ mê thiết kế và lập trình web, làm những mẫu đầu tiên cho bạn bè, người quen và học từ từng góp ý nhỏ.',
                            },
                            {
                                moc: 'Hôm nay',
                                bieuTuong: 'M4 4h16v16H4zM4 9h16M9 9v11',
                                noiDung: (
                                    <>
                                        Kho giao diện có <b className="font-bold text-[#1E293B]">hơn {soMau} mẫu</b> cho bán hàng, y tế, du lịch, giáo dục, portfolio… mẫu nào cũng có demo thật và
                                        nhận mã nguồn ngay sau khi thanh toán.
                                    </>
                                ),
                            },
                            {
                                moc: 'Đồng hành',
                                bieuTuong: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z',
                                noiDung: 'Nhận chỉnh sửa, thiết kế theo yêu cầu và hỗ trợ đưa website lên mạng, để mỗi website mang đúng dấu ấn của bạn.',
                            },
                        ].map((m) => (
                            <li key={m.moc} className="relative flex gap-4">
                                <span className="relative z-10 flex h-11 w-11 flex-none items-center justify-center rounded-full bg-[#2563EB] text-white ring-4 ring-[#F0F9FF]">
                                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d={m.bieuTuong} />
                                    </svg>
                                </span>
                                <div className="flex-1 rounded-2xl border border-[#93C5FD]/40 bg-white px-5 py-3.5 shadow-[0_10px_30px_-20px_rgb(30_41_59/0.35)]">
                                    <p className="text-sm font-extrabold uppercase tracking-wider text-[#2563EB]">{m.moc}</p>
                                    <p className="mt-1 text-[15px] leading-relaxed text-[#1E293B]/75">{m.noiDung}</p>
                                </div>
                            </li>
                        ))}
                    </ol>

                    <div className="mt-9 flex flex-wrap items-center gap-3">
                        <button
                            type="button"
                            onClick={moChat}
                            className="inline-flex items-center gap-3 rounded-xl bg-[#2563EB] px-7 py-4 text-base font-bold text-white shadow-[0_14px_30px_-12px_rgb(37_99_235/0.8)] transition hover:-translate-y-0.5 hover:bg-[#1d4fd8] active:scale-95"
                        >
                            {/* Icon bong bóng chat (nút mở khung tin nhắn hỗ trợ) */}
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                                <path d="M12 3C6.5 3 2 6.9 2 11.7c0 2.6 1.3 4.9 3.4 6.5-.1 1.1-.6 2.3-1.6 3.3a.4.4 0 0 0 .3.7c2 0 3.7-.8 4.8-1.6 1 .3 2 .4 3.1.4 5.5 0 10-3.9 10-8.7S17.5 3 12 3Zm-4.5 10a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Zm4.5 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Zm4.5 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Z" />
                            </svg>
                            Nhắn tin tư vấn
                        </button>
                        <Link
                            to="/mau-website"
                            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#2563EB] bg-white px-6 py-[0.875rem] text-base font-bold text-[#2563EB] transition hover:-translate-y-0.5 hover:bg-[#2563EB] hover:text-white active:scale-95"
                        >
                            Xem kho mẫu
                            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M4 10h12M11 5l5 5-5 5" />
                            </svg>
                        </Link>
                    </div>
                </div>

                {/* Ảnh dạng giọt nước + trang trí */}
                <div data-hien="phai" style={{ '--tre': '150ms' }} className="relative mx-auto w-full max-w-[34rem]">
                    <div className="pointer-events-none absolute -right-4 bottom-6 grid grid-cols-6 gap-3 opacity-70 max-sm:hidden" aria-hidden="true">
                        {Array.from({ length: 36 }, (_, i) => (
                            <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#2563EB]/40" />
                        ))}
                    </div>
                    <div className="pointer-events-none absolute -left-6 top-10 h-24 w-24 rounded-full bg-[#93C5FD]/60 blur-sm" aria-hidden="true" />
                    {/* Vòng tròn xanh phía sau người + viền nét đứt bao ngoài */}
                    <div className="relative aspect-[10/11]">
                        <div className="pointer-events-none absolute inset-x-[4%] bottom-[2%] aspect-square rounded-full bg-linear-to-br from-[#93C5FD] via-[#3B82F6] to-[#2563EB] shadow-[0_30px_60px_-28px_rgb(37_99_235/0.7)]" aria-hidden="true" />
                        <div className="pointer-events-none absolute -inset-x-[1%] bottom-[-3%] aspect-square rounded-full border-2 border-dashed border-[#93C5FD]" aria-hidden="true" />
                        <img
                            src={nhanVien}
                            alt="Nhân viên Website Design đang xem mẫu website trên máy tính bảng"
                            className="absolute bottom-[2%] left-1/2 h-[104%] w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-[0_20px_30px_rgb(30_41_59/0.3)] [mask-image:linear-gradient(to_bottom,black_82%,transparent_99%)]"
                            draggable="false"
                        />
                    </div>
                    {/* Thẻ nổi: demo trên mọi thiết bị */}
                    <div className="troi-noi absolute right-0 top-[18%] flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-[0_18px_40px_-18px_rgb(30_41_59/0.45)] max-sm:hidden" style={{ '--nghieng': '3deg', animationDelay: '-1.2s' }}>
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0F9FF] text-[#2563EB]">
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM11 18h2" />
                            </svg>
                        </span>
                        <span className="text-sm font-bold leading-tight text-[#1E293B]">
                            Demo thật
                            <span className="block text-xs font-semibold text-[#1E293B]/60">Trên mọi thiết bị</span>
                        </span>
                    </div>
                    {/* Thẻ nổi: số mẫu */}
                    <div className="troi-noi absolute bottom-[6%] left-0 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-18px_rgb(30_41_59/0.45)] sm:left-0" style={{ '--nghieng': '-2deg' }}>
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M4 4h16v16H4zM4 9h16M9 9v11" />
                            </svg>
                        </span>
                        <span>
                            <span className="block text-xl font-black leading-none text-[#1E293B]">{soMau}+</span>
                            <span className="text-xs font-semibold text-[#1E293B]/60">mẫu website có demo thật</span>
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HinhThanh;
