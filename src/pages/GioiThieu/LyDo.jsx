import { lyDo } from '../../data/gioiThieu';
import Icon from '../../components/chung/Icon';
import nhanVien from '../../assets/gioi-thieu/nhan-vien-may-tinh-bang.webp';
import anhThuHa from '../../assets/gioi-thieu/khach-thu-ha.webp';
import anhMinhKhoa from '../../assets/gioi-thieu/khach-minh-khoa.webp';

// 4 thẻ màu (vàng, navy, xanh dương, cam) theo thứ tự lý do trong data/gioiThieu.js
const MAU_THE = [
    { nen: 'from-[#f59f00] via-[#ffc61a] to-[#ffd84d]', chu: 'text-[#0b1f4d]', phu: 'text-[#0b1f4d]/75', o: 'bg-[#0b1f4d]/10 text-[#0b1f4d]' },
    { nen: 'from-[#0b1f4d] via-[#173a8f] to-[#1e40af]', chu: 'text-white', phu: 'text-blue-100/80', o: 'bg-white/15 text-white' },
    { nen: 'from-[#1d4ed8] via-[#1f7fe6] to-[#22b5f0]', chu: 'text-white', phu: 'text-blue-50/85', o: 'bg-white/20 text-white' },
    { nen: 'from-[#ea580c] via-[#f97316] to-[#ffa23d]', chu: 'text-white', phu: 'text-orange-50/90', o: 'bg-white/20 text-white' },
];

// Icon bay lơ lửng quanh cô gái (vị trí tính theo % khung ảnh), mỗi icon lệch nhịp và nghiêng khác nhau
const ICON_BAY = [
    { ten: 'Mã nguồn', d: 'm8 9-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12', mau: 'text-cyan-300', vt: 'left-[2%] top-[8%]', nghieng: '-8deg', tre: '0s' },
    { ten: 'Phối màu', d: 'M12 3a9 9 0 0 0 0 18c1.1 0 1.7-.9 1.4-1.8-.4-1 .3-2.2 1.4-2.2H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10ZM7.5 11.5h.01M10 7.5h.01M15 7.5h.01', mau: 'text-pink-300', vt: '-left-[3%] top-[38%]', nghieng: '6deg', tre: '-1.2s' },
    { ten: 'Ngôi sao', d: 'm12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z', mau: 'text-amber-300', vt: 'right-[2%] top-[2%]', nghieng: '10deg', tre: '-0.6s' },
    { ten: 'Con trỏ', d: 'm5 3 14 7-6 2-2 6L5 3Z', mau: 'text-sky-300', vt: '-right-[8%] top-[26%]', nghieng: '-6deg', tre: '-1.8s' },
    { ten: 'Giỏ hàng', d: 'M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6.2M9 20h.01M17 20h.01', mau: 'text-emerald-300', vt: '-left-[2%] top-[66%]', nghieng: '-10deg', tre: '-2.4s' },
    { ten: 'Điện thoại', d: 'M8 3h8a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 16 21H8a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 8 3ZM11 18h2', mau: 'text-violet-300', vt: 'right-[4%] top-[80%]', nghieng: '8deg', tre: '-0.9s' },
];

// Bóng xanh dùng chung cho icon và thẻ đánh giá: quầng xanh trời tỏa nhẹ, hợp nền navy
const BONG_XANH = 'shadow-[0_10px_30px_-4px_rgb(56_189_248/0.45)] ring-1 ring-cyan-300/30';

function IconBay() {
    return ICON_BAY.map((ic) => (
        <span
            key={ic.ten}
            className={`troi-noi troi-noi-vua pointer-events-none absolute z-20 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md lg:h-11 lg:w-11 ${BONG_XANH} ${ic.vt} ${ic.mau}`}
            style={{ '--nghieng': ic.nghieng, animationDelay: ic.tre }}
            aria-hidden="true"
        >
            <Icon d={ic.d} className="h-5 w-5" strokeWidth={2} />
        </span>
    ));
}

// Thẻ đánh giá của khách: ảnh đại diện (ảnh Unsplash), 5 sao, 1 câu nhận xét.
// Từ lg: bay 2 bên ảnh (vt). Nhỏ hơn lg: xếp thành hàng ngay dưới ảnh (DanhGiaHang)
const DANH_GIA = [
    { ten: 'Chị Thu Hà', viec: 'Shop thời trang', anh: anhThuHa, loi: 'Demo y như web thật, mua về sửa chữ là dùng được ngay.', vt: 'left-[calc(100%+3rem)] top-[10%] xl:left-[calc(100%+5rem)]', nghieng: '3deg', tre: '-0.4s' },
    { ten: 'Anh Minh Khoa', viec: 'Quán cà phê', anh: anhMinhKhoa, loi: 'Có video hướng dẫn, một buổi tối là đưa web lên mạng.', vt: 'right-[calc(100%+3rem)] top-[52%] xl:right-[calc(100%+5rem)]', nghieng: '-3deg', tre: '-1.6s' },
];

function RuotDanhGia({ d }) {
    return (
        <>
            <div className="flex items-center gap-2.5">
                <img src={d.anh} alt="" width="64" height="64" loading="lazy" className="h-9 w-9 flex-none rounded-full object-cover ring-2 ring-cyan-300/50" />
                <figcaption className="min-w-0 leading-tight">
                    <span className="block text-sm font-bold text-white">{d.ten}</span>
                    <span className="block text-xs text-blue-100/70">{d.viec}</span>
                </figcaption>
                <span className="ml-auto flex-none text-xs tracking-tight text-amber-300" aria-label="5 sao">
                    ★★★★★
                </span>
            </div>
            <blockquote className="mt-2 text-[13px] leading-snug text-blue-50/90">“{d.loi}”</blockquote>
        </>
    );
}

function DanhGiaBay() {
    return DANH_GIA.map((d) => (
        <figure
            key={d.ten}
            className={`troi-noi troi-noi-vua pointer-events-none absolute z-20 hidden w-64 rounded-2xl bg-[#0b1f4d]/70 p-3.5 text-left backdrop-blur-md lg:block ${BONG_XANH} ${d.vt}`}
            style={{ '--nghieng': d.nghieng, animationDelay: d.tre }}
        >
            <RuotDanhGia d={d} />
        </figure>
    ));
}

function DanhGiaHang() {
    return (
        <div className="relative z-10 -mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:hidden">
            {DANH_GIA.map((d) => (
                <figure key={d.ten} className={`rounded-2xl bg-[#0b1f4d]/70 p-4 backdrop-blur-md ${BONG_XANH}`}>
                    <RuotDanhGia d={d} />
                </figure>
            ))}
        </div>
    );
}

function NoiDung({ l, m }) {
    return (
        <div className="flex items-center gap-4">
            <span className={`flex h-12 w-12 flex-none items-center justify-center rounded-2xl ${m.o}`}>
                <Icon d={l.icon} className="h-6 w-6" strokeWidth={2} />
            </span>
            <div className="min-w-0">
                <h3 className={`text-lg font-extrabold leading-snug ${m.chu}`}>{l.tieuDe}</h3>
                <p className={`mt-0.5 text-sm leading-relaxed ${m.phu}`}>{l.moTa}</p>
            </div>
        </div>
    );
}

// VÌ SAO CHỌN WEBSITE DESIGN: nhân viên cầm máy tính bảng ở giữa, icon bay quanh, 2 thẻ đánh giá của khách,
// bên dưới 4 thẻ màu (mỗi thẻ 1 lý do, 2 cột). Không tự có nền, nằm trong khung navy chung ở GioiThieu.jsx
function LyDo() {
    return (
        <section id="ly-do" className="relative scroll-mt-menu overflow-x-clip">
            <div className="relative mx-auto max-w-trang px-4 pt-6 sm:px-6 sm:pt-10">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                        Vì sao chọn <span className="text-cyan-300">Website Design?</span>
                    </h2>
                    <p className="mx-auto mt-3 max-w-2xl text-balance text-blue-100/75">Mua mẫu website đơn giản, rõ ràng và đáng tin cậy.</p>
                </div>

                <div className="mt-8">
                    {/* Ảnh nhân viên ở giữa: icon bay quanh, máy tính có thêm 2 thẻ đánh giá 2 bên */}
                    <div className="relative mx-auto w-fit">
                        <img
                            src={nhanVien}
                            alt="Nhân viên Website Design dùng máy tính bảng"
                            width="800"
                            height="1013"
                            loading="lazy"
                            className="relative mx-auto w-56 [mask-image:linear-gradient(to_bottom,black_75%,transparent)] sm:w-64 lg:w-72"
                        />
                        <IconBay />
                        <DanhGiaBay />
                    </div>
                    <DanhGiaHang />

                    {/* 4 thẻ màu: điện thoại 1 cột, từ sm 2 cột */}
                    <div className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:-mt-6">
                        {lyDo.map((l, i) => (
                            <div key={l.tieuDe} className={`relative overflow-hidden rounded-2xl bg-gradient-to-r p-5 shadow-lg shadow-black/30 ${MAU_THE[i].nen}`}>
                                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,transparent_45%,rgb(255_255_255/0.2)_60%,transparent_75%)]" />
                                <div className="relative">
                                    <NoiDung l={l} m={MAU_THE[i]} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default LyDo;
