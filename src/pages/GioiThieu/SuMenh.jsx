import { Link } from 'react-router-dom';
import laptop from '../../assets/gioi-thieu/thiet-bi-laptop.webp';
import mayTinhBang from '../../assets/gioi-thieu/thiet-bi-may-tinh-bang.webp';
import dienThoai from '../../assets/gioi-thieu/thiet-bi-dien-thoai.webp';
import { DuongSong, MangXanh, SongDuoi } from './HoaVanNen';

// 3. SỨ MỆNH & ƯỚC MƠ: tiêu đề giữa + gạch nhấn; máy tính: trái là cụm 3 thiết bị, phải là câu dẫn xanh dương, 4 đoạn, 3 tiêu chí (điện thoại: chữ trước) bay lơ lửng
// (.troi-noi trong index.css) trên vòng tròn xanh nhạt. Cùng bảng 3 tông màu với HinhThanh.jsx
const thietBi = [
    { anh: laptop, ten: 'Mẫu website trên máy tính', rong: 1200, cao: 850, viTri: 'left-[9%] top-[6%] w-[80%] z-0', tre: '0s', nghieng: '0deg' },
    { anh: mayTinhBang, ten: 'Mẫu website trên máy tính bảng', rong: 760, cao: 971, viTri: 'left-0 bottom-[2%] w-[36%] z-10', tre: '-1s', nghieng: '-3deg' },
    { anh: dienThoai, ten: 'Mẫu website trên điện thoại', rong: 560, cao: 1032, viTri: 'right-[2%] bottom-[4%] w-[22%] z-20', tre: '-2s', nghieng: '4deg' },
];

const tieuChi = [
    { ten: 'Đẹp', moTa: 'Giao diện hiện đại', icon: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7L12 3Z' },
    { ten: 'Nhanh', moTa: 'Tải trang mượt', icon: 'M13 2 4 14h7l-1 8 9-12h-7l1-8Z' },
    { ten: 'Dễ dùng', moTa: 'Không cần code', icon: 'M5 12l5 5L20 7' },
];

function SuMenh() {
    // -mb-0.5: phần "Chúng tôi là ai" đè lên 2px mép dưới, che lằn trắng mảnh do làm tròn điểm ảnh ở chỗ nối sóng
    return (
        <section className="relative -mb-0.5 overflow-hidden bg-white">
            {/* Trang trí SVG (HoaVanNen.jsx): mảng giọt nước sau cụm thiết bị (trái), chùm sóng mảnh bên phải,
                sóng navy ở mép dưới nối liền xuống phần "Chúng tôi là ai" */}
            <MangXanh lat className="-left-48 top-24 h-[44rem] w-[44rem]" />
            <DuongSong className="-right-24 top-10 h-40 w-[56rem] max-w-none" />
            <SongDuoi mau="#0f2b66" />
            <div className="relative mx-auto max-w-trang px-trang pb-28 pt-16 sm:pb-36 sm:pt-20">
                <div data-hien className="text-center">
                    <h2 className="text-3xl font-black uppercase tracking-tight text-[#1E293B] sm:text-4xl">
                        Sứ mệnh <span className="text-[#2563EB]">&amp;</span> ước mơ
                    </h2>
                    <span className="mx-auto mt-5 block h-1.5 w-24 rounded-full bg-linear-to-r from-[#2563EB] to-[#93C5FD]" aria-hidden="true" />
                </div>

                <div className="mt-12 grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
                    <div data-hien="phai" className="lg:order-2">
                        <p className="text-xl font-extrabold leading-snug text-[#2563EB] sm:text-2xl">
                            Ngay từ ngày đầu,
                            <br />
                            Website Design đã chọn cho mình một sứ mệnh
                        </p>
                        <div className="mt-6 space-y-5 text-base leading-[1.8] text-[#1E293B]/80 sm:text-[17px]">
                            <p>
                                Giúp bất kỳ ai cũng có thể sở hữu một website chuyên nghiệp: chọn mẫu ưng ý, xem demo thật, thanh toán và dùng ngay, không cần biết lập trình.
                            </p>
                            <p>
                                Chúng tôi liên tục bổ sung những mẫu giao diện mới theo xu hướng thiết kế hiện đại, tối ưu tốc độ tải trang và hiển thị chuẩn trên máy tính, máy tính bảng lẫn
                                điện thoại.
                            </p>
                            <p>
                                Với tiêu chí <b className="font-bold text-[#1E293B]">“đẹp – nhanh – dễ dùng”</b>, Website Design mong muốn đồng hành cùng các shop online, phòng khám, công ty
                                du lịch, trung tâm giáo dục… trên hành trình đưa công việc kinh doanh lên môi trường số.
                            </p>
                            <p>
                                Ước mơ lớn nhất của chúng tôi là trở thành kho giao diện website tiếng Việt được nhiều người tin dùng, nơi mỗi khách hàng đều tìm thấy một khởi đầu phù hợp
                                cho thương hiệu của mình.
                            </p>
                        </div>

                        <ul className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
                            {tieuChi.map((t, i) => (
                                <li key={t.ten} data-hien style={{ '--tre': `${i * 100}ms` }} className="p-2 text-center">
                                    <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB] text-white sm:h-11 sm:w-11">
                                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <path d={t.icon} />
                                        </svg>
                                    </span>
                                    <span className="mt-2 block font-extrabold text-[#1E293B]">{t.ten}</span>
                                    <span className="block text-xs text-[#1E293B]/60 sm:text-sm">{t.moTa}</span>
                                </li>
                            ))}
                        </ul>

                        <Link
                            to="/mau-website"
                            className="mx-auto mt-8 flex w-fit items-center rounded-xl bg-[#2563EB] px-7 py-4 text-base font-bold text-white shadow-[0_14px_30px_-12px_rgb(37_99_235/0.8)] transition hover:-translate-y-0.5 hover:bg-[#1d4fd8] active:scale-95"
                        >
                            Khám phá kho mẫu website
                        </Link>
                    </div>

                    {/* Cụm 3 thiết bị trên vòng tròn xanh nhạt */}
                    <div data-hien="trai" style={{ '--tre': '150ms' }} className="relative mx-auto aspect-[10/8] w-full max-w-2xl lg:order-1">
                        <div className="pointer-events-none absolute inset-[6%] rounded-full bg-linear-to-br from-[#93C5FD] via-[#3B82F6] to-[#2563EB] shadow-[0_30px_60px_-28px_rgb(37_99_235/0.6)]" aria-hidden="true" />
                        <div className="pointer-events-none absolute inset-[2%] rounded-full border-2 border-dashed border-[#2563EB]/50" aria-hidden="true" />
                        <span className="pointer-events-none absolute right-[8%] top-[4%] h-6 w-6 rounded-full bg-[#2563EB]" aria-hidden="true" />
                        <span className="pointer-events-none absolute bottom-[10%] left-[44%] h-4 w-4 rounded-full bg-white shadow" aria-hidden="true" />
                        {thietBi.map((t) => (
                            <div key={t.ten} className={`troi-noi troi-noi-vua absolute ${t.viTri}`} style={{ animationDelay: t.tre, '--nghieng': t.nghieng }}>
                                <img
                                    src={t.anh}
                                    alt={t.ten}
                                    width={t.rong}
                                    height={t.cao}
                                    className="relative block h-auto w-full drop-shadow-[0_24px_28px_rgba(30,41,59,0.28)]"
                                    draggable="false"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default SuMenh;
