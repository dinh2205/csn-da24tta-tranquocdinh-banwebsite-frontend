import banner from '../../assets/ho-tro/banner.webp';
import Icon from '../../components/chung/Icon';
import nenChuaTimDuoc from '../../assets/ho-tro/nen-chua-tim-duoc.svg';
import { kenhNhanh } from '../../data/hoTro';
import CauHoiThuongGap from './CauHoiThuongGap';
import DichVuHoTro from './DichVuHoTro';
import FormBaoLoi from './FormBaoLoi';

// Trang HỖ TRỢ (/ho-tro): banner, video hướng dẫn + dịch vụ làm thêm, câu hỏi thường gặp, liên hệ (kênh liên hệ + form báo lỗi)
function HoTro() {
    return (
        <div className="bg-slate-50">
            {/* 1. BANNER (chữ có sẵn trong ảnh) */}
            <img src={banner} alt="Hỗ trợ tận tâm, đồng hành cùng bạn" className="block h-auto w-full" />

            <div className="mx-auto max-w-trang px-4 pb-16 sm:px-6">
                {/* 2. VIDEO HƯỚNG DẪN + DỊCH VỤ LÀM THÊM */}
                <DichVuHoTro />

                {/* 3. CÂU HỎI THƯỜNG GẶP */}
                <CauHoiThuongGap />

            </div>

            {/* 4. LIÊN HỆ: tràn hết bề ngang, không bo góc, sát footer (id để link "Liên hệ" ở footer cuộn tới) */}
            <section id="lien-he" className="relative scroll-mt-14 overflow-hidden bg-blue-700">
                <img src={nenChuaTimDuoc} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
                {/* Phủ tối nhẹ phía trái để chữ trắng luôn rõ */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b1f4d]/45 via-[#0b1f4d]/10 to-transparent" aria-hidden="true" />
                <div className="relative mx-auto grid max-w-trang items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12">
                    <div className="text-center lg:text-left">
                        <h2 className="text-2xl font-extrabold text-white drop-shadow-sm sm:text-3xl">
                            Chưa tìm được <span className="text-cyan-300">câu trả lời?</span>
                        </h2>
                        <p className="mt-3 leading-relaxed text-blue-50/90">Gặp khó khăn khi dùng thử hoặc phát hiện lỗi sản phẩm, bạn hãy điền vào khung liên hệ, hoặc liên hệ trực tiếp với đội ngũ hỗ trợ.</p>
                        <div className="mt-6 grid gap-3 text-left">
                            {kenhNhanh.map((k) => (
                                <a
                                    key={k.ten}
                                    href={k.href}
                                    target={k.ngoai ? '_blank' : undefined}
                                    rel={k.ngoai ? 'noreferrer' : undefined}
                                    className="group flex items-center gap-4 rounded-2xl bg-white p-4 shadow-lg shadow-blue-950/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-950/35"
                                >
                                    {/* Có logo thì hiện logo, không thì ô icon màu */}
                                    {k.logo ? (
                                        <span className="flex h-12 w-12 flex-none items-center justify-center overflow-hidden rounded-xl bg-white shadow-md ring-1 ring-slate-100">
                                            <img src={k.logo} alt="" className={`h-full w-full object-contain ${k.logoDay ? '' : 'p-1'}`} />
                                        </span>
                                    ) : (
                                        <span className={`flex h-12 w-12 flex-none items-center justify-center rounded-xl text-white shadow-md ${k.mau}`}>
                                            <Icon d={k.icon} className="h-6 w-6" strokeWidth={1.8} />
                                        </span>
                                    )}
                                    <span className="min-w-0">
                                        <span className="block truncate font-bold text-slate-900 group-hover:text-blue-700">{k.ten}</span>
                                        <span className="block text-sm text-slate-500">{k.moTa}</span>
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>
                    <FormBaoLoi />
                </div>
            </section>
        </div>
    );
}

export default HoTro;
