import nen from '../../assets/nen-tu-van.svg';

// 5. DẢI TƯ VẤN: dải mỏng tràn hết bề ngang màn hình, chỉ có chữ (không nút).
// Khách muốn chat thì bấm nút chat tròn ở góc dưới phải (components/chung/KhungChat.jsx)
function DaiTuVan() {
    return (
        <section className="relative overflow-hidden bg-blue-700">
            <img src={nen} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
            {/* Phủ tối nhẹ phía trái để chữ trắng luôn rõ */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b1f4d]/45 via-[#0b1f4d]/10 to-transparent" aria-hidden="true" />

            <div className="relative mx-auto max-w-trang px-trang py-10 lg:py-12">
                <div className="max-w-3xl">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cyan-100 ring-1 ring-white/25">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" aria-hidden="true" />
                        Tư vấn miễn phí
                    </span>
                    <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-3xl">
                        Chưa chọn được mẫu ưng ý? Để chúng tôi tư vấn!
                    </h2>
                    <p className="mt-3 text-blue-50/90 sm:text-lg">
                        Nhắn cho đội ngũ lĩnh vực và ngân sách của bạn ngay trong khung chat ở góc dưới màn hình, chúng tôi sẽ gợi ý mẫu phù hợp và hướng dẫn cài đặt miễn phí.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default DaiTuVan;
