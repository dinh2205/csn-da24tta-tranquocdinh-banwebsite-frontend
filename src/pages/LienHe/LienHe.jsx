import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { kenhNhanh } from '../../data/hoTro';
import { themPhieu } from '../../utils/phieuHoTro';
import { Choi, Hoa, May } from '../TrangChu/GocMeoVideo';

// TRANG LIÊN HỆ (/lien-he): thông tin liên hệ + form gửi lời nhắn (không cần đăng nhập) + bản đồ văn phòng.
// Lời nhắn lưu thành 1 phiếu hỗ trợ (loai "Liên hệ") → hiện ở Quản trị → Tin nhắn hỗ trợ để đội ngũ gọi / email lại
const DIA_CHI = '327 Bùi Hữu Nghĩa, Khóm Long Đại, Phường Long Đức, Tỉnh Vĩnh Long';
const MA_VI_TRI = encodeURIComponent(DIA_CHI);

const Icon = ({ d, className = 'h-5 w-5' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d={d} />
    </svg>
);

const THONG_TIN = [
    { tieuDe: 'Địa chỉ', noiDung: DIA_CHI, href: `https://www.google.com/maps/dir/?api=1&destination=${MA_VI_TRI}`, ngoai: true, icon: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z' },
    { tieuDe: 'Hotline / Zalo', noiDung: '0989 264 583', href: 'tel:0989264583', icon: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z' },
    { tieuDe: 'Email', noiDung: 'quocdinhvta@gmail.com', href: 'mailto:quocdinhvta@gmail.com', icon: 'M4 6h16v12H4zM4 7l8 6 8-6' },
    { tieuDe: 'Giờ làm việc', noiDung: '8:00 – 22:00, tất cả các ngày', icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2' },
];

const CHU_DE = ['Tư vấn chọn mẫu', 'Hỏi về thanh toán, đơn hàng', 'Đặt dịch vụ chỉnh sửa', 'Hợp tác', 'Khác'];

function LienHe() {
    const { user } = useTaiKhoan();
    const [hoTen, setHoTen] = useState(user?.hoTen ?? '');
    const [lienLac, setLienLac] = useState(user?.email ?? '');
    const [chuDe, setChuDe] = useState(CHU_DE[0]);
    const [noiDung, setNoiDung] = useState('');
    const [loi, setLoi] = useState('');
    const [daGui, setDaGui] = useState(null);

    const gui = (e) => {
        e.preventDefault();
        const lh = lienLac.trim();
        const laEmail = /^\S+@\S+\.\S+$/.test(lh);
        const laSdt = /^0\d{9}$/.test(lh.replace(/[\s.]/g, ''));
        if (!hoTen.trim()) return setLoi('Vui lòng nhập họ tên');
        if (!laEmail && !laSdt) return setLoi('Nhập email hoặc số điện thoại (10 số) để đội ngũ liên hệ lại');
        if (noiDung.trim().length < 5) return setLoi('Nội dung quá ngắn, bạn mô tả thêm giúp nhé');
        const ma = themPhieu({
            loai: 'Liên hệ',
            hoTen: hoTen.trim(),
            ...(laEmail ? { email: lh } : { sdt: lh.replace(/[\s.]/g, '') }),
            ...(user && { emailTaiKhoan: user.email, maKhach: user.email }),
            moTa: `[${chuDe}] ${noiDung.trim()}`,
        });
        if (!ma) return setLoi('Chưa gửi được, bạn thử lại hoặc gọi hotline nhé');
        setLoi('');
        setDaGui(ma);
        setNoiDung('');
    };

    const o = 'mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#22c55e] focus:ring-4 focus:ring-[#dcfce7]';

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
                        Cần tư vấn chọn mẫu hay hỗ trợ đơn hàng? Để lại lời nhắn, chúng tôi phản hồi trong ngày.
                    </p>
                </div>
            </section>

            {/* Nền xanh lá rất nhạt (nối từ đồi cỏ) cho form trắng nổi lên */}
            <div className="bg-[#f0fdf4]">
            <div className="mx-auto grid max-w-trang gap-6 px-trang pb-16 pt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
                {/* Thông tin liên hệ: khối xanh lá đậm dần, chồi lá góc dưới */}
                <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#22c55e] to-[#15803d] p-6 text-white sm:p-8">
                    <Choi className="-bottom-1 -right-2 h-24 w-24 opacity-60" />
                    <h2 className="relative text-xl font-extrabold">Thông tin liên hệ</h2>
                    <p className="relative mt-1 text-sm text-green-50/90">Gọi, nhắn Zalo hoặc ghé văn phòng, chúng tôi luôn sẵn sàng.</p>
                    <ul className="relative mt-6 space-y-5">
                        {THONG_TIN.map((t) => {
                            const ben = (
                                <>
                                    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-white text-[#16a34a]">
                                        <Icon d={t.icon} />
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block text-xs font-semibold uppercase tracking-wide text-blue-200/70">{t.tieuDe}</span>
                                        <span className="block font-semibold text-white">{t.noiDung}</span>
                                    </span>
                                </>
                            );
                            return (
                                <li key={t.tieuDe}>
                                    {t.href ? (
                                        <a href={t.href} target={t.ngoai ? '_blank' : undefined} rel={t.ngoai ? 'noreferrer' : undefined} className="flex items-center gap-4 transition hover:opacity-85">
                                            {ben}
                                        </a>
                                    ) : (
                                        <div className="flex items-center gap-4">{ben}</div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                    {/* Kênh nhanh: gọi, Zalo, email */}
                    <div className="relative mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                        {kenhNhanh.map((k) => (
                            <a key={k.ten} href={k.href} target={k.ngoai ? '_blank' : undefined} rel={k.ngoai ? 'noreferrer' : undefined} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/20">
                                <img src={k.logo} alt="" className="h-5 w-5 rounded object-contain" />
                                {k.ten.split(' ')[0]}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Form gửi lời nhắn */}
                <div className="rounded-3xl bg-white p-5 ring-1 ring-slate-200 sm:p-8">
                    <h2 className="text-xl font-extrabold text-[#0f1b45]">Gửi lời nhắn cho chúng tôi</h2>
                    {daGui ? (
                        <div className="mt-5 rounded-2xl bg-emerald-50 p-5 text-emerald-800 ring-1 ring-emerald-200">
                            <p className="font-bold">Đã gửi lời nhắn (mã {daGui})</p>
                            <p className="mt-1 text-sm">Đội ngũ sẽ liên hệ lại qua thông tin bạn để lại trong giờ làm việc. Cần gấp, bạn gọi hotline 0989 264 583 nhé.</p>
                            <button type="button" onClick={() => setDaGui(null)} className="mt-3 text-sm font-semibold text-[#15803d] hover:underline">
                                Gửi lời nhắn khác
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={gui} className="mt-5 grid gap-4 sm:grid-cols-2" noValidate>
                            <label className="block text-sm font-medium text-slate-700">
                                Họ tên
                                <input value={hoTen} onChange={(e) => setHoTen(e.target.value)} maxLength={80} className={o} placeholder="Nguyễn Văn A" />
                            </label>
                            <label className="block text-sm font-medium text-slate-700">
                                Email hoặc số điện thoại
                                <input value={lienLac} onChange={(e) => setLienLac(e.target.value)} maxLength={120} className={o} placeholder="email@gmail.com / 09..." />
                            </label>
                            <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
                                Bạn cần hỗ trợ về
                                <select value={chuDe} onChange={(e) => setChuDe(e.target.value)} className={o}>
                                    {CHU_DE.map((c) => (
                                        <option key={c}>{c}</option>
                                    ))}
                                </select>
                            </label>
                            <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
                                Nội dung
                                <textarea value={noiDung} onChange={(e) => setNoiDung(e.target.value)} rows={5} maxLength={1000} className={`${o} resize-none`} placeholder="Mô tả ngắn nhu cầu của bạn: lĩnh vực, ngân sách, mẫu đang quan tâm..." />
                            </label>
                            {loi && <p className="text-sm font-medium text-red-600 sm:col-span-2">{loi}</p>}
                            <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
                                <p className="text-xs text-slate-500">
                                    Hoặc trò chuyện trực tiếp ở nút chat góc dưới, xem thêm <Link to="/ho-tro#cau-hoi" className="font-semibold text-[#15803d] hover:underline">câu hỏi thường gặp</Link>.
                                </p>
                                <button type="submit" className="rounded-xl bg-[#16a34a] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#15803d] active:scale-95">
                                    Gửi lời nhắn
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>

            </div>

            {/* Bản đồ văn phòng */}
            <div className="bg-[#f0fdf4]">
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
