import { Link } from 'react-router-dom';
import laptop from '../../assets/gioi-thieu/thiet-bi-laptop.webp';
import mayTinhBang from '../../assets/gioi-thieu/thiet-bi-may-tinh-bang.webp';
import dienThoai from '../../assets/gioi-thieu/thiet-bi-dien-thoai.webp';

// 3 thiết bị xếp chồng: laptop to phía sau, máy tính bảng trước bên trái, điện thoại trước bên phải.
// viTri: chỗ đặt (theo % khung), tre: lệch nhịp lơ lửng để 3 máy không nhấp nhô cùng lúc, nghieng: hơi xoay
const thietBi = [
    { anh: laptop, ten: 'Mẫu website trên máy tính', rong: 1200, cao: 850, viTri: 'left-[9%] top-0 w-[80%] z-0', tre: '0s', nghieng: '0deg' },
    { anh: mayTinhBang, ten: 'Mẫu website trên máy tính bảng', rong: 760, cao: 971, viTri: 'left-0 bottom-0 w-[36%] z-10', tre: '-1s', nghieng: '-3deg' },
    { anh: dienThoai, ten: 'Mẫu website trên điện thoại', rong: 560, cao: 1032, viTri: 'right-[2%] bottom-[3%] w-[22%] z-20', tre: '-2s', nghieng: '4deg' },
];

// 1. ĐẦU TRANG GIỚI THIỆU: trái là tiêu đề + giới thiệu ngắn + nút; phải là 3 thiết bị bay lơ lửng (.troi-noi trong index.css).
// Nền navy giống khối "Chúng tôi là ai?": lưới chấm mờ dần, 2 quầng sáng hai bên, vầng sáng sau cụm thiết bị
function DauTrang() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-[#0f2b66] via-[#0a1d47] to-[#02123a]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#3f62b8_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" aria-hidden="true" />
            <div className="pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-24 top-40 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" aria-hidden="true" />
            {/* Vầng sáng xanh sau cụm thiết bị cho máy nổi trên nền tối (giống vầng sáng sau nhân vật ở khối Chúng tôi là ai) */}
            <div className="pointer-events-none absolute right-0 top-1/2 h-[34rem] w-[min(56rem,100%)] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgb(56_189_248/0.35),rgb(37_99_235/0.15)_45%,transparent_70%)] max-lg:top-auto max-lg:bottom-0 max-lg:translate-y-0" aria-hidden="true" />
            <div className="relative mx-auto grid max-w-trang items-center gap-10 px-trang py-12 sm:py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-6 lg:py-20">
                <div className="max-w-xl">
                    {/* Tiêu đề in hoa 3 dòng; dòng giữa "THÀNH WEBSITE" to nhất, chữ WEBSITE chuyển màu xanh ngọc */}
                    <h1 className="space-y-1 font-black uppercase tracking-[0.02em] text-white sm:space-y-2">
                        <span className="block text-3xl leading-[1.4] sm:text-4xl sm:leading-[1.4] xl:text-5xl xl:leading-[1.4]">Biến ý tưởng</span>{' '}
                        <span className="block text-4xl leading-[1.4] sm:text-5xl sm:leading-[1.4] xl:text-6xl xl:leading-[1.4]">
                            thành{' '}
                            <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">website</span>
                        </span>{' '}
                        <span className="block text-[1.7rem] leading-[1.4] sm:whitespace-nowrap sm:text-4xl sm:leading-[1.4] lg:text-[2.1rem] xl:text-[2.6rem] xl:leading-[1.4]">nhanh chóng, dễ dàng</span>
                    </h1>

                    {/* Gạch nhấn + đoạn giới thiệu */}
                    <div className="mt-6 flex gap-4">
                        <span className="w-1 flex-none rounded-full bg-gradient-to-b from-cyan-300 to-blue-500" aria-hidden="true" />
                        <p className="text-base leading-relaxed text-blue-100/85 sm:text-lg">
                            Sở hữu website chuyên nghiệp mà không cần biết lập trình: chọn mẫu ưng ý, xem demo thật, thanh toán và dùng ngay.
                        </p>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                        <Link
                            to="/mau-website"
                            className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 text-sm font-bold text-[#031a5f] shadow-lg shadow-cyan-500/25 transition hover:-translate-y-0.5 hover:bg-cyan-300"
                        >
                            Khám phá mẫu website
                            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        </Link>
                        {/* 3 điểm mạnh ngắn */}
                        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-blue-100/80">
                            {['Không cần code', 'Demo thật', 'Nhận mã nguồn ngay'].map((d) => (
                                <li key={d} className="flex items-center gap-1.5">
                                    <svg viewBox="0 0 24 24" className="h-4 w-4 text-cyan-300" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M5 12l5 5L20 7" />
                                    </svg>
                                    {d}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Cụm 3 thiết bị: khung giữ tỉ lệ để các máy đặt theo % không bị lệch khi đổi cỡ màn hình */}
                <div className="relative mx-auto aspect-[10/8] w-full max-w-2xl lg:max-w-none">
                    {thietBi.map((t) => (
                        <div key={t.ten} className={`troi-noi troi-noi-vua absolute ${t.viTri}`} style={{ animationDelay: t.tre, '--nghieng': t.nghieng }}>
                            <img
                                src={t.anh}
                                alt={t.ten}
                                width={t.rong}
                                height={t.cao}
                                className="relative block h-auto w-full drop-shadow-[0_28px_32px_rgba(2,14,40,0.55)]"
                                draggable="false"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default DauTrang;
