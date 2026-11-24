import { Link } from 'react-router-dom';
import { kenhNhanh } from '../../data/hoTro';
import { moChat } from '../../utils/phieuHoTro';
import { Choi, Hoa, May } from '../TrangChu/GocMeoVideo';

// TRANG LIÊN HỆ (/lien-he): thông tin liên hệ + các phương thức liên hệ (gọi, Zalo, email, chat trên web, chỉ đường) + bản đồ văn phòng.
// Không có form nhập: bấm ô nào là mở thẳng cách liên hệ đó
const DIA_CHI = '327 Bùi Hữu Nghĩa, Khóm Long Đại, Phường Long Đức, Tỉnh Vĩnh Long';
const MA_VI_TRI = encodeURIComponent(DIA_CHI);
const LINK_CHI_DUONG = `https://www.google.com/maps/dir/?api=1&destination=${MA_VI_TRI}`;

const Icon = ({ d, className = 'h-5 w-5' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d={d} />
    </svg>
);

const ICON_GHIM = 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z';

const THONG_TIN = [
    { tieuDe: 'Địa chỉ', noiDung: DIA_CHI, href: LINK_CHI_DUONG, ngoai: true, icon: ICON_GHIM },
    { tieuDe: 'Hotline / Zalo', noiDung: '0989 264 583', href: 'tel:0989264583', icon: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z' },
    { tieuDe: 'Email', noiDung: 'quocdinhvta@gmail.com', href: 'mailto:quocdinhvta@gmail.com', icon: 'M4 6h16v12H4zM4 7l8 6 8-6' },
    { tieuDe: 'Giờ làm việc', noiDung: '8:00 – 22:00, tất cả các ngày', icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2' },
];

// Mỗi phương thức: tên, mô tả, chữ nút, nơi mở (href hoặc onClick), logo / icon, màu nền ô logo + màu nút
const PHUONG_THUC = [
    { ten: 'Gọi hotline', moTa: '0989 264 583 · 8:00 – 22:00', nut: 'Gọi ngay', href: 'tel:0989264583', logo: kenhNhanh[0]?.logo, nen: '#dcfce7', mau: '#16a34a' },
    { ten: 'Nhắn Zalo', moTa: 'Phản hồi trong vài phút', nut: 'Mở Zalo', href: 'https://zalo.me/0989264583', ngoai: true, logo: kenhNhanh[1]?.logo, nen: '#e0f2fe', mau: '#0068ff' },
    { ten: 'Gửi email', moTa: 'quocdinhvta@gmail.com', nut: 'Viết thư', href: 'mailto:quocdinhvta@gmail.com', logo: kenhNhanh[2]?.logo, nen: '#fee2e2', mau: '#dc2626' },
    { ten: 'Chat trên web', moTa: 'Trò chuyện ngay trong trang', nut: 'Chat ngay', onClick: () => moChat(), icon: 'M8 10h8M8 14h5M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12Z', nen: '#dcfce7', mau: '#15803d' },
    { ten: 'Ghé văn phòng', moTa: DIA_CHI, nut: 'Chỉ đường', href: LINK_CHI_DUONG, ngoai: true, icon: ICON_GHIM, nen: '#fef3c7', mau: '#d97706', rong: true },
];

function LienHe() {
    return (
        <div className="bg-white">
            {/* Đầu trang tông trời xanh + đồi cỏ xanh lá (cùng dải tư vấn / Góc mẹo làm web): mây trắng, hoa, chồi lá,
                nhãn trắng chữ xanh lá + tiêu đề chữ trắng viền xanh lá */}
            <section className="relative overflow-hidden bg-linear-to-b from-[#1d9bf0] via-[#6cc0f7] to-[#cdeeff] px-5 pb-28 pt-12 text-center sm:pb-32 sm:pt-14">
                <May className="left-[4%] top-6 w-32 opacity-90 sm:w-44" />
                <May className="right-[5%] top-10 w-36 opacity-90 sm:w-48" />
                <May className="left-[24%] top-[52%] hidden w-24 opacity-70 lg:block" />
                <span className="troi-noi pointer-events-none absolute left-[14%] top-[34%] hidden text-3xl sm:block" aria-hidden="true">📞</span>
                <span className="troi-noi pointer-events-none absolute right-[16%] top-[42%] hidden text-3xl sm:block" style={{ animationDelay: '-1.5s' }} aria-hidden="true">💬</span>
                <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full sm:h-20" aria-hidden="true">
                    <path d="M0 60C260 20 520 40 760 60s440 10 680-30V120H0Z" fill="#86efac" />
                    <path d="M0 85C300 55 600 90 900 78s360-20 540-10V120H0Z" fill="#4ade80" />
                    <path d="M0 105C320 92 720 112 1040 100s280-6 400-2V120H0Z" fill="#16a34a" />
                </svg>
                <Hoa className="bottom-3 left-[10%] h-5 w-5" />
                <Hoa className="bottom-6 left-[46%] h-4 w-4" mau="#fef9c3" />
                <Hoa className="bottom-4 right-[12%] h-5 w-5" />
                <Choi className="bottom-0 right-[4%] h-16 w-16 sm:h-20 sm:w-20" />
                <div className="relative">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#15803d] ring-2 ring-[#bbf7d0]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" aria-hidden="true" />
                        Luôn sẵn sàng hỗ trợ
                    </span>
                    <h1 className="mt-4 font-sticker text-[clamp(2.75rem,6vw,4.75rem)] font-extrabold leading-tight tracking-tight text-white [-webkit-text-stroke:2px_#15803d] [paint-order:stroke_fill] drop-shadow-[0_4px_0_#15803d]">
                        Liên hệ với chúng tôi
                    </h1>
                    <p className="mx-auto mt-4 max-w-xl rounded-2xl bg-white/80 px-4 py-2.5 font-medium text-[#14532d] ring-1 ring-white backdrop-blur-sm">
                        Cần tư vấn chọn mẫu hay hỗ trợ đơn hàng? Chọn cách liên hệ bạn thấy tiện nhất, chúng tôi phản hồi trong ngày.
                    </p>
                </div>
            </section>

            {/* Nền xanh lá rất nhạt (nối từ đồi cỏ) */}
            <div className="bg-[#f0fdf4]">
                <div className="mx-auto grid max-w-trang gap-6 px-trang pb-16 pt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
                    {/* Thông tin liên hệ: thẻ trắng cùng kiểu thẻ "Chọn cách liên hệ", dải xanh lá mảnh ở mép trên, các dòng ngăn bằng gạch mảnh */}
                    <div className="relative overflow-hidden rounded-3xl bg-white p-5 ring-1 ring-slate-200 sm:p-8">
                        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#22c55e] to-[#15803d]" />
                        <Choi className="-bottom-1 -right-2 h-20 w-20 opacity-40" />
                        <h2 className="relative text-xl font-extrabold text-[#0f1b45]">Thông tin liên hệ</h2>
                        <p className="relative mt-1 text-sm text-slate-500">Gọi, nhắn Zalo hoặc ghé văn phòng, chúng tôi luôn sẵn sàng.</p>
                        <ul className="relative mt-5 divide-y divide-slate-100">
                            {THONG_TIN.map((t) => {
                                const ben = (
                                    <>
                                        <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#dcfce7] text-[#16a34a]">
                                            <Icon d={t.icon} />
                                        </span>
                                        <span className="min-w-0">
                                            <span className="block text-xs font-semibold uppercase tracking-wide text-slate-400">{t.tieuDe}</span>
                                            <span className="block font-semibold text-[#0f1b45]">{t.noiDung}</span>
                                        </span>
                                    </>
                                );
                                return (
                                    <li key={t.tieuDe} className="py-3.5 first:pt-0 last:pb-0">
                                        {t.href ? (
                                            <a href={t.href} target={t.ngoai ? '_blank' : undefined} rel={t.ngoai ? 'noreferrer' : undefined} className="flex items-center gap-4 transition hover:text-[#15803d]">
                                                {ben}
                                            </a>
                                        ) : (
                                            <div className="flex items-center gap-4">{ben}</div>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    {/* Phương thức liên hệ: mỗi ô 1 cách, bấm là mở ngay */}
                    <div className="rounded-3xl bg-white p-5 ring-1 ring-slate-200 sm:p-8">
                        <h2 className="text-xl font-extrabold text-[#0f1b45]">Chọn cách liên hệ</h2>
                        <p className="mt-1 text-sm text-slate-500">Bấm vào cách bạn thấy tiện nhất, đội ngũ phản hồi trong giờ làm việc.</p>
                        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                            {PHUONG_THUC.map((p) => {
                                const ben = (
                                    <>
                                        <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl" style={{ background: p.nen, color: p.mau }}>
                                            {p.logo ? <img src={p.logo} alt="" className="h-7 w-7 object-contain" /> : <Icon d={p.icon} className="h-6 w-6" />}
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block font-bold text-[#0f1b45]">{p.ten}</span>
                                            <span className="block truncate text-sm text-slate-500">{p.moTa}</span>
                                        </span>
                                        <span className="flex-none rounded-full px-3 py-1.5 text-xs font-bold text-white transition group-hover:brightness-110" style={{ background: p.mau }}>
                                            {p.nut}
                                        </span>
                                    </>
                                );
                                const kieu = 'group flex w-full items-center gap-3 rounded-2xl border border-slate-200 p-4 text-left transition hover:-translate-y-0.5 hover:border-transparent hover:ring-2';
                                const vien = { '--tw-ring-color': p.mau };
                                return (
                                    <li key={p.ten} className={p.rong ? 'sm:col-span-2' : ''}>
                                        {p.onClick ? (
                                            <button type="button" onClick={p.onClick} className={kieu} style={vien}>
                                                {ben}
                                            </button>
                                        ) : (
                                            <a href={p.href} target={p.ngoai ? '_blank' : undefined} rel={p.ngoai ? 'noreferrer' : undefined} className={kieu} style={vien}>
                                                {ben}
                                            </a>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                        <p className="mt-5 text-xs text-slate-500">
                            Câu hỏi thường gặp (thanh toán, tải mã nguồn, chỉnh sửa mẫu) xem nhanh ở{' '}
                            <Link to="/ho-tro#cau-hoi" className="font-semibold text-[#15803d] hover:underline">
                                trang Hỗ trợ
                            </Link>
                            .
                        </p>
                    </div>
                </div>

                {/* Bản đồ văn phòng */}
                <div className="mx-auto max-w-trang px-trang pb-16">
                    <div className="overflow-hidden rounded-3xl ring-1 ring-slate-200">
                        <iframe
                            title="Bản đồ văn phòng Website Design"
                            src={`https://maps.google.com/maps?q=${MA_VI_TRI}&t=m&z=17&output=embed`}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="block h-80 w-full border-0"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LienHe;
