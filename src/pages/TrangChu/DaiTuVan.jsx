import { Choi, Hoa, May } from './GocMeoVideo';
import nhanVien from '../../assets/nhan-vien-tu-van.webp';
import { IconChatLa } from '../../components/chung/KhungChat';
import { moChat } from '../../utils/phieuHoTro';

// 5. DẢI TƯ VẤN: dải tràn hết bề ngang màn hình, cùng phong cách "Góc mẹo làm web" (trời xanh, mây trắng, đồi cỏ, hoa lá vẽ SVG),
// tiêu đề chữ trắng viền xanh lá. Chỉ có chữ, khách muốn chat thì bấm nút chat tròn góc dưới phải (components/chung/KhungChat.jsx)
function DaiTuVan() {
    return (
        <section className="relative overflow-hidden bg-linear-to-b from-[#1d9bf0] via-[#6cc0f7] to-[#cdeeff]">
            {/* Mây */}
            <May className="right-[4%] top-4 w-36 opacity-90 sm:w-48" />
            <May className="right-[38%] top-[30%] hidden w-28 opacity-70 lg:block" />
            <May className="-left-6 top-[55%] w-28 opacity-60 sm:w-36" />
            {/* 2 nhân viên tư vấn (ảnh đã tách nền, cắt ngang gối) đứng sau đồi cỏ bên phải; đồi vẽ sau nên phủ lên chỗ cắt. Ẩn trên màn hẹp */}
            <img
                src={nhanVien}
                alt="Nhân viên tư vấn Website Design"
                loading="lazy"
                className="nv-nhun pointer-events-none absolute bottom-4 right-[6%] hidden h-[80%] max-h-[30rem] w-auto object-contain object-bottom md:block lg:right-[9%]"
            />
            {/* Bong bóng chat cạnh 2 nhân viên: lời chào + nút "Chat ngay" mở khung chat (moChat). Lơ lửng nhẹ, lệch nhịp với ảnh */}
            <div className="bong-noi absolute right-[calc(6%+22rem)] top-[26%] z-10 hidden xl:block">
                <div className="relative rounded-2xl rounded-br-sm bg-white px-4 py-3 ring-2 ring-[#bbf7d0]">
                    <p className="whitespace-nowrap text-sm font-bold text-[#14532d]">Hỏi tụi mình nhé! 👋</p>
                    <p className="whitespace-nowrap text-xs text-slate-500">Trả lời trong vài phút · 8h – 22h</p>
                    <button
                        type="button"
                        onClick={() => moChat()}
                        className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#16a34a] py-1.5 pl-1.5 pr-4 text-sm font-bold text-white transition hover:bg-[#15803d] active:scale-95"
                    >
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
                            <IconChatLa className="h-5 w-5" />
                        </span>
                        Chat ngay
                    </button>
                    {/* Đuôi bong bóng chỉ về phía 2 nhân viên */}
                    <span aria-hidden="true" className="absolute -right-2 bottom-3 h-4 w-4 rotate-45 bg-white ring-2 ring-[#bbf7d0] [clip-path:polygon(0_0,100%_0,100%_100%)]" />
                </div>
            </div>
            {/* Đồi cỏ thấp ở đáy */}
            <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full sm:h-20" aria-hidden="true">
                <path d="M0 60C260 20 520 40 760 60s440 10 680-30V120H0Z" fill="#86efac" />
                <path d="M0 85C300 55 600 90 900 78s360-20 540-10V120H0Z" fill="#4ade80" />
                <path d="M0 105C320 92 720 112 1040 100s280-6 400-2V120H0Z" fill="#16a34a" />
            </svg>
            <Hoa className="bottom-3 left-[10%] h-5 w-5" />
            <Hoa className="bottom-6 left-[46%] h-4 w-4" mau="#fef9c3" />
            <Hoa className="bottom-4 right-[12%] h-5 w-5" />
            <Choi className="bottom-0 right-[2%] h-16 w-16 sm:h-20 sm:w-20" />

            <div className="relative mx-auto max-w-trang px-trang pb-20 pt-16 sm:pb-24 sm:pt-20">
                <div className="max-w-3xl xl:max-w-[42%]">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#15803d] ring-2 ring-[#bbf7d0]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" aria-hidden="true" />
                        Tư vấn miễn phí
                    </span>
                    <h2 className="mt-3 font-sticker text-[clamp(1.75rem,3.4vw,2.75rem)] font-extrabold leading-tight tracking-tight text-white [-webkit-text-stroke:1.5px_#15803d] [paint-order:stroke_fill] drop-shadow-[0_3px_0_#15803d]">
                        Chưa chọn được mẫu ưng ý? Để chúng tôi tư vấn!
                    </h2>
                    <p className="mt-3 max-w-2xl rounded-2xl bg-white/80 px-4 py-3 font-medium text-[#14532d] ring-1 ring-white backdrop-blur-sm sm:text-lg">
                        Nhắn cho đội ngũ lĩnh vực và ngân sách của bạn ngay trong khung chat ở góc dưới màn hình, chúng tôi sẽ gợi ý mẫu phù hợp và hướng dẫn cài đặt miễn phí.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default DaiTuVan;
