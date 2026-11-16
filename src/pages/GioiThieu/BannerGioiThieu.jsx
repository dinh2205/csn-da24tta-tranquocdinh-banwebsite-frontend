import { Link } from 'react-router-dom';
import banner from '../../assets/gioi-thieu/banner.webp';

// 1. BANNER
function BannerGioiThieu() {
    return (
        <section
            className="khung-troi relative flex min-h-[520px] items-center overflow-hidden bg-[#005db1] sm:aspect-[2/1] sm:min-h-0"
        >
            {/* Ảnh nền trôi chậm hơn lúc cuộn trang (.anh-troi trong index.css) */}
            <div className="anh-troi absolute inset-0 bg-cover bg-right bg-no-repeat" style={{ backgroundImage: `url(${banner})` }} aria-hidden="true" />
            <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#00306b]/85 from-15% via-[#00306b]/55 via-45% to-transparent to-85%"
                aria-hidden="true"
            />
            {/* Điện thoại: chữ nằm đè lên ngọn hải đăng nên phủ tối thêm cho dễ đọc */}
            <div className="pointer-events-none absolute inset-0 bg-[#00306b]/50 sm:hidden" aria-hidden="true" />
            {/* Đáy banner tan dần vào màu mép trên của khối "Chúng tôi là ai?" (màu đổi dần từ trái sang phải; điện thoại ảnh nền khối đó bị cắt khác nên có dải màu riêng) */}
            <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(to_right,#0790d4,#0895d9_50%,#0a99dd)] sm:bg-[linear-gradient(to_right,#168fcc,#1891d0_12%,#068fd2_32%,#0895d9_50%,#0b9ce0_71%,#0da1e5_87%,#0ea5e9)] [mask-image:linear-gradient(to_bottom,transparent,black)] sm:h-32"
                aria-hidden="true"
            />

            <div className="relative mx-auto w-full max-w-trang px-4 py-8 sm:px-8 lg:px-12">
                <div className="max-w-xl lg:ml-12 xl:ml-24 xl:max-w-2xl">
                    <h1 className="text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl xl:text-5xl">
                        Biến ý tưởng thành <span className="text-cyan-300">website</span> chỉ trong vài phút
                    </h1>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-blue-50/90">
                        Website Design giúp bạn nhanh chóng sở hữu một website chuyên nghiệp mà không cần biết lập trình:
                        chọn mẫu ưng ý, xem demo thật, thanh toán và dùng ngay.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <Link
                            to="/mau-website"
                            className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow-lg shadow-blue-950/20 transition hover:-translate-y-0.5 hover:bg-blue-50"
                        >
                            Khám phá mẫu website
                        </Link>
                       
                    </div>
                </div>
            </div>
        </section>
    );
}

export default BannerGioiThieu;
