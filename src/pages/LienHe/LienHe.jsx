import { useState } from 'react';
import { useDonHang } from '../../context/DonHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import mauWeb, { timMau } from '../../data/mau/mauWeb';
import { boDau } from '../../utils/chuyenDoi';
import { kenhNhanh } from '../../data/noidung/hoTro';
import { moChat } from '../../utils/hotro/phieuHoTro';
import { kiemTraSpam, themLienHe } from '../../utils/hotro/lienHe';
import { Choi, Hoa, May } from '../TrangChu/GocMeoVideo';
import anhHoTroDoc from '../../assets/lien-he/ho-tro-doc.avif';
import anhHoTroNgang from '../../assets/lien-he/ho-tro-ngang.avif';

const DIA_CHI = '327 Bùi Hữu Nghĩa, Khóm Long Đại, Phường Long Đức, Tỉnh Vĩnh Long';
const TOA_DO = '';
const VI_TRI_MAPS = '327 Bùi Hữu Nghĩa, Long Đức, Vĩnh Long';
const MA_VI_TRI = encodeURIComponent(TOA_DO || VI_TRI_MAPS);
const LINK_CHI_DUONG = `https://www.google.com/maps/dir/?api=1&destination=${MA_VI_TRI}`;

const Icon = ({ d, className = 'h-5 w-5' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d={d} />
    </svg>
);

const ICON_GHIM = 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z';

const PHUONG_THUC = [
    { ten: 'Gọi hotline', moTa: '0989 264 583', nut: 'Gọi ngay', href: 'tel:0989264583', logo: kenhNhanh[0]?.logo, nen: '#dcfce7', mau: '#16a34a' },
    { ten: 'Nhắn Zalo', moTa: 'Phản hồi trong vài phút', nut: 'Mở Zalo', href: 'https://zalo.me/0989264583', ngoai: true, logo: kenhNhanh[1]?.logo, nen: '#e0f2fe', mau: '#0068ff' },
    { ten: 'Gửi email', moTa: 'quocdinhvta@gmail.com', nut: 'Viết thư', khungEmail: true, logo: kenhNhanh[2]?.logo, nen: '#fee2e2', mau: '#dc2626' },
    { ten: 'Chat trên web', moTa: 'Trò chuyện ngay trong trang', nut: 'Chat ngay', onClick: () => moChat(), icon: 'M8 10h8M8 14h5M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12Z', nen: '#dbeafe', mau: '#0b5ce0' },
    { ten: 'Ghé văn phòng', moTa: DIA_CHI, nut: 'Chỉ đường', href: LINK_CHI_DUONG, ngoai: true, icon: ICON_GHIM, nen: '#fef3c7', mau: '#d97706', rong: true },
];

const DICH_VU = ['Tư vấn chọn mẫu', 'Mua mẫu website', 'Chỉnh sửa / tùy biến theo yêu cầu', 'Cài đặt & đưa website lên mạng', 'Hỗ trợ sau mua (lỗi, tải mã nguồn)', 'Thanh toán, đơn hàng', 'Hợp tác', 'Khác'];
const O_NHAP = 'mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm font-normal outline-none transition placeholder:text-slate-400 focus:border-[#1572ff] focus:ring-4 focus:ring-[#dbeafe]';
const SO_TU_TOI_THIEU = 20;
const demTu = (s) => s.trim().split(/\s+/).filter(Boolean).length;
const vienO = (loi) => (loi ? 'border-red-400' : 'border-slate-300');

function OTimMau({ chon, onChon, mauDaMua }) {
    const [tu, setTu] = useState('');
    const [mo, setMo] = useState(false);
    const k = boDau(tu.trim());
    const ds = k ? mauWeb.filter((m) => !m.daAn && boDau(`${m.ten} ${m.moTa ?? ''}`).includes(k)).slice(0, 6) : mauDaMua.slice(0, 6);
    if (chon)
        return (
            <div className="mt-1.5 flex items-center gap-3 rounded-xl border border-[#93c5fd] bg-[#eff6ff] p-2 pr-3">
                <img src={chon.anh?.[0]} alt="" className="h-11 w-16 flex-none rounded-lg object-cover object-top" />
                <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold text-[#0f1b45]">{chon.ten}</span>
                    <span className="block text-xs text-slate-500">{chon.gia.toLocaleString('vi-VN')} đ</span>
                </span>
                <button type="button" onClick={() => onChon(null)} aria-label="Bỏ mẫu đã chọn" className="rounded-full p-1.5 text-slate-400 transition hover:bg-white hover:text-red-500">
                    <Icon d="M6 6l12 12M18 6 6 18" className="h-4 w-4" />
                </button>
            </div>
        );
    return (
        <div className="relative">
            <span className="pointer-events-none absolute left-3.5 top-[1.05rem] text-slate-400">
                <Icon d="M21 21l-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z" className="h-4 w-4" />
            </span>
            <input
                value={tu}
                onChange={(e) => {
                    setTu(e.target.value);
                    setMo(true);
                }}
                onFocus={() => setMo(true)}
                onBlur={() => setTimeout(() => setMo(false), 150)}
                placeholder="Tìm tên mẫu hoặc lĩnh vực"
                aria-label="Tìm mẫu website muốn hỏi"
                className={`${O_NHAP} ${vienO()} pl-10`}
            />
            {mo && (ds.length > 0 || k) && (
                <ul className="absolute inset-x-0 top-full z-20 mt-1 max-h-72 overflow-y-auto rounded-xl bg-white p-1.5 shadow-xl ring-1 ring-slate-200">
                    {!k && <li className="px-2 pb-1 pt-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">Mẫu bạn đã mua</li>}
                    {ds.map((m) => (
                        <li key={m.id}>
                            <button
                                type="button"
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => {
                                    onChon(m);
                                    setTu('');
                                    setMo(false);
                                }}
                                className="flex w-full items-center gap-3 rounded-lg p-1.5 text-left transition hover:bg-[#eff6ff]"
                            >
                                <img src={m.anh?.[0]} alt="" loading="lazy" className="h-10 w-14 flex-none rounded-md object-cover object-top" />
                                <span className="min-w-0 flex-1">
                                    <span className="block truncate text-sm font-semibold text-[#0f1b45]">{m.ten}</span>
                                    <span className="block text-xs text-slate-500">{m.gia.toLocaleString('vi-VN')} đ</span>
                                </span>
                            </button>
                        </li>
                    ))}
                    {k && ds.length === 0 && <li className="px-2 py-3 text-center text-sm text-slate-400">Không tìm thấy mẫu phù hợp</li>}
                </ul>
            )}
        </div>
    );
}

function KhungLoiNhan() {
    const { user } = useTaiKhoan();
    const [hoTen, setHoTen] = useState(user?.hoTen ?? '');
    const [sdt, setSdt] = useState(user?.sdt ?? '');
    const [email, setEmail] = useState(user?.email ?? '');
    const [dichVu, setDichVu] = useState(DICH_VU[0]);
    const [mauChon, setMauChon] = useState(null);
    const [ghiChu, setGhiChu] = useState('');
    const [loi, setLoi] = useState({});
    const [daGui, setDaGui] = useState(null);
    const [bay, setBay] = useState('');
    const { donCuaToi } = useDonHang();
    const mauDaMua = [...new Set(donCuaToi.flatMap((d) => d.items.map((it) => it.id)))].map(timMau).filter(Boolean);
    const doi = (setter, truong) => (e) => {
        setter(e.target.value);
        setLoi({ ...loi, [truong]: '' });
        setDaGui(null);
    };

    const gui = (e) => {
        e.preventDefault();
        const so = sdt.replace(/[\s.]/g, '');
        const l = {};
        if (!hoTen.trim()) l.hoTen = 'Vui lòng nhập họ tên';
        if (!/^0\d{9}$/.test(so)) l.sdt = 'Số điện thoại gồm 10 số, bắt đầu bằng 0';
        if (email.trim() && !/^\S+@\S+\.\S+$/.test(email.trim())) l.email = 'Email chưa đúng định dạng';
        const soTu = demTu(ghiChu);
        if (soTu < SO_TU_TOI_THIEU) l.ghiChu = soTu ? `Nội dung cần ít nhất ${SO_TU_TOI_THIEU} từ (hiện có ${soTu} từ)` : 'Vui lòng nhập nội dung cần hỗ trợ';
        setLoi(l);
        if (Object.keys(l).length) return;
        if (bay) return;
        const spam = kiemTraSpam({ sdt: so, dichVu, mau: mauChon, ghiChu });
        if (spam) return setLoi({ chung: spam });
        const ma = themLienHe({
            hoTen: hoTen.trim(),
            sdt: so,
            email: email.trim(),
            dichVu,
            mau: mauChon ? { id: mauChon.id, ten: mauChon.ten } : null,
            ghiChu: ghiChu.trim(),
            emailTaiKhoan: user?.email ?? null,
        });
        if (!ma) return setLoi({ chung: 'Chưa gửi được, bạn thử lại hoặc gọi hotline 0989 264 583 nhé' });
        setDaGui(ma);
        setGhiChu('');
        setMauChon(null);
    };

    return (
        <div className="relative mx-auto grid max-w-5xl overflow-hidden rounded-2xl bg-white shadow-[0_18px_50px_-24px_rgba(15,27,69,0.35)] ring-1 ring-slate-200 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <picture className="relative block bg-[#1a6fe8]">
                <source media="(min-width: 1024px)" srcSet={anhHoTroDoc} />
                <img src={anhHoTroNgang} alt="Điện thoại đeo tai nghe đang mở khung trò chuyện hỗ trợ của Website Design" className="block h-auto w-full lg:absolute lg:inset-0 lg:h-full lg:object-cover" />
            </picture>

            <div className="p-5 sm:p-8">
                <h2 className="text-2xl font-extrabold tracking-tight text-[#0f1b45]">Để lại lời nhắn</h2>
                <p className="mb-5 mt-1 text-sm text-slate-600">Ghi lại vấn đề, đội ngũ gọi hoặc email lại cho bạn trong ngày.</p>
                <form onSubmit={gui} noValidate className="space-y-3.5">
                    <input type="text" name="website" value={bay} onChange={(e) => setBay(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
                    <div className="grid gap-3.5 sm:grid-cols-2">
                        <label className="block text-sm font-bold text-slate-800">
                            Họ và tên *
                            <input value={hoTen} onChange={doi(setHoTen, 'hoTen')} autoComplete="name" className={`${O_NHAP} ${vienO(loi.hoTen)}`} />
                            {loi.hoTen && <span className="mt-1 block text-xs font-medium text-red-500">{loi.hoTen}</span>}
                        </label>
                        <label className="block text-sm font-bold text-slate-800">
                            Số điện thoại / Zalo *
                            <input value={sdt} onChange={doi(setSdt, 'sdt')} type="tel" inputMode="numeric" autoComplete="tel" className={`${O_NHAP} ${vienO(loi.sdt)}`} />
                            {loi.sdt && <span className="mt-1 block text-xs font-medium text-red-500">{loi.sdt}</span>}
                        </label>
                        <label className="block text-sm font-bold text-slate-800">
                            Email
                            <input value={email} onChange={doi(setEmail, 'email')} type="email" autoComplete="email" className={`${O_NHAP} ${vienO(loi.email)}`} />
                            {loi.email && <span className="mt-1 block text-xs font-medium text-red-500">{loi.email}</span>}
                        </label>
                        <label className="block text-sm font-bold text-slate-800">
                            Dịch vụ quan tâm
                            <span className="relative block">
                                <select value={dichVu} onChange={doi(setDichVu, 'dichVu')} className={`${O_NHAP} ${vienO()} appearance-none truncate pr-10`}>
                                    {DICH_VU.map((d) => (
                                        <option key={d}>{d}</option>
                                    ))}
                                </select>
                                <span className="pointer-events-none absolute right-3.5 top-[1.05rem] text-slate-500">
                                    <Icon d="m6 9 6 6 6-6" className="h-4 w-4" />
                                </span>
                            </span>
                        </label>
                    </div>
                    <div className="text-sm font-bold text-slate-800">
                        Mẫu website muốn hỏi
                        <OTimMau chon={mauChon} onChon={setMauChon} mauDaMua={mauDaMua} />
                    </div>
                    <label className="block text-sm font-bold text-slate-800">
                        Nội dung *
                        <textarea value={ghiChu} onChange={doi(setGhiChu, 'ghiChu')} rows={3} aria-invalid={!!loi.ghiChu} placeholder={`Bạn cần hỗ trợ gì? (ít nhất ${SO_TU_TOI_THIEU} từ)`} className={`${O_NHAP} ${vienO(loi.ghiChu)} resize-y`} />
                        {loi.ghiChu ? (
                            <span className="mt-1 block text-xs font-medium text-red-500">{loi.ghiChu}</span>
                        ) : (
                            demTu(ghiChu) > 0 && demTu(ghiChu) < SO_TU_TOI_THIEU && <span className="mt-1 block text-right text-xs font-medium text-slate-400">{demTu(ghiChu)}/{SO_TU_TOI_THIEU} từ</span>
                        )}
                    </label>
                    {loi.chung && <p role="alert" className="rounded-xl border-2 border-amber-300 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">{loi.chung}</p>}
                    <div className="flex flex-wrap items-center gap-4 pt-1">
                        <button type="submit" className="inline-flex items-center gap-2 rounded-lg bg-[#0b5ce0] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0b46cf] active:scale-[0.98]">
                            Gửi yêu cầu
                            <Icon d="M4 12h15M13 6l6 6-6 6" className="h-4 w-4" />
                        </button>
                    </div>
                    {daGui && (
                        <p role="status" className="rounded-xl border-2 border-[#60a5fa] bg-[#eff6ff] px-4 py-3 text-sm text-slate-700">
                            Cảm ơn bạn! Website Design đã nhận yêu cầu <b>#{daGui}</b> và sẽ liên hệ trong giờ làm việc. Cần gấp, gọi{' '}
                            <a href="tel:0989264583" className="font-bold text-[#0b5ce0] underline">0989 264 583</a>.
                        </p>
                    )}
                </form>
            </div>
        </div>
    );
}

const EMAIL_NHAN = 'quocdinhvta@gmail.com';
function KhungEmail({ onDong }) {
    const { user } = useTaiKhoan();
    const [nguoiGui, setNguoiGui] = useState(user?.email ?? '');
    const [tieuDe, setTieuDe] = useState('');
    const [noiDung, setNoiDung] = useState('');
    const [loi, setLoi] = useState('');
    const [daGui, setDaGui] = useState(false);
    const gui = (e) => {
        e.preventDefault();
        if (!/^\S+@\S+\.\S+$/.test(nguoiGui.trim())) return setLoi('Email người gửi chưa đúng');
        if (!tieuDe.trim()) return setLoi('Vui lòng nhập tiêu đề');
        if (noiDung.trim().length < 5) return setLoi('Nội dung quá ngắn');
        themLienHe({ hoTen: user?.hoTen ?? nguoiGui.trim(), sdt: user?.sdt ?? '', email: nguoiGui.trim(), dichVu: 'Email', mau: null, ghiChu: `${tieuDe.trim()} – ${noiDung.trim()}`, emailTaiKhoan: user?.email ?? null });
        const thanThu = `${noiDung.trim()}\n\n—\nGửi từ trang Liên hệ Website Design\nNgười gửi: ${user?.hoTen ? `${user.hoTen} ` : ''}<${nguoiGui.trim()}>`;
        const hopThu = /@gmail\.com$/i.test(nguoiGui.trim()) ? `authuser=${encodeURIComponent(nguoiGui.trim())}&` : '';
        window.open(`https://mail.google.com/mail/?${hopThu}view=cm&fs=1&to=${EMAIL_NHAN}&su=${encodeURIComponent(tieuDe.trim())}&body=${encodeURIComponent(thanThu)}`, '_blank', 'noopener');
        setDaGui(true);
    };
    const o = 'w-full border-0 bg-transparent px-0 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400';
    return (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-950/40 p-4 backdrop-blur-sm sm:items-center" onClick={onDong}>
            <form onSubmit={gui} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Soạn email" className="tb-truot w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200">
                <div className="flex items-center gap-3 bg-[#0f1b45] px-4 py-3 text-white">
                    {kenhNhanh[2]?.logo && <img src={kenhNhanh[2].logo} alt="" className="h-6 w-6 rounded bg-white p-0.5" />}
                    <p className="flex-1 font-bold">Thư mới</p>
                    <button type="button" onClick={onDong} aria-label="Đóng" className="rounded-full p-1 transition hover:bg-white/15">
                        <Icon d="M6 6l12 12M18 6 6 18" className="h-5 w-5" />
                    </button>
                </div>
                {daGui ? (
                    <div className="px-6 py-10 text-center">
                        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#dbeafe] text-[#0b5ce0]">
                            <Icon d="M5 12l5 5L20 7" className="h-7 w-7" />
                        </span>
                        <p className="mt-3 text-lg font-extrabold text-[#0f1b45]">Đã soạn xong thư!</p>
                        <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
                            Gmail đã mở ở tab mới với nội dung soạn sẵn, bạn bấm <b>Gửi</b> trong Gmail là xong. Đội ngũ cũng đã nhận yêu cầu của bạn.
                        </p>
                        <button type="button" onClick={onDong} className="mt-5 rounded-xl bg-[#0b5ce0] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#0b46cf]">
                            Đóng
                        </button>
                    </div>
                ) : (
                    <div className="px-5">
                        <label className="flex items-center gap-3 border-b border-slate-100">
                            <span className="w-16 flex-none text-sm text-slate-500">Từ</span>
                            <input value={nguoiGui} onChange={(e) => { setNguoiGui(e.target.value); setLoi(''); }} readOnly={!!user} type="email" placeholder="email của bạn" className={`${o} ${user ? 'font-semibold text-[#0f1b45]' : ''}`} />
                        </label>
                        <div className="flex items-center gap-3 border-b border-slate-100 py-2">
                            <span className="w-16 flex-none text-sm text-slate-500">Đến</span>
                            <span className="rounded-full bg-[#fee2e2] px-3 py-1 text-sm font-semibold text-[#b91c1c]">Website Design &lt;{EMAIL_NHAN}&gt;</span>
                        </div>
                        <label className="flex items-center gap-3 border-b border-slate-100">
                            <span className="w-16 flex-none text-sm text-slate-500">Tiêu đề</span>
                            <input value={tieuDe} onChange={(e) => { setTieuDe(e.target.value); setLoi(''); }} placeholder="Vd: Tư vấn mẫu website bán hàng" className={o} autoFocus />
                        </label>
                        <textarea value={noiDung} onChange={(e) => { setNoiDung(e.target.value); setLoi(''); }} rows={7} placeholder="Nội dung thư..." className={`${o} resize-none py-3`} />
                        {loi && <p className="pb-2 text-sm font-medium text-red-600">{loi}</p>}
                        <div className="flex items-center gap-3 border-t border-slate-100 py-3">
                            <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-[#dc2626] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#b91c1c] active:scale-95">
                                Gửi
                                <Icon d="M4 12h15M13 6l6 6-6 6" className="h-4 w-4" />
                            </button>
                            <span className="text-xs text-slate-400">Thư sẽ mở trong Gmail để bạn gửi</span>
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
}

function LienHe() {
    const [moEmail, setMoEmail] = useState(false);
    return (
        <div className="bg-white">
            <section className="relative overflow-hidden bg-linear-to-b from-[#1d9bf0] via-[#6cc0f7] to-[#cdeeff] px-5 pb-28 pt-12 text-center sm:pb-32 sm:pt-14">
                <May className="left-[4%] top-6 w-32 opacity-90 sm:w-44" />
                <May className="right-[5%] top-10 w-36 opacity-90 sm:w-48" />
                <May className="left-[24%] top-[52%] hidden w-24 opacity-70 lg:block" />
                <span className="troi-noi pointer-events-none absolute left-[14%] top-[34%] hidden text-3xl sm:block" aria-hidden="true">📞</span>
                <span className="troi-noi pointer-events-none absolute right-[16%] top-[42%] hidden text-3xl sm:block" style={{ animationDelay: '-1.5s' }} aria-hidden="true">💬</span>
                <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full sm:h-20" aria-hidden="true">
                    <path d="M0 60C260 20 520 40 760 60s440 10 680-30V120H0Z" fill="#93c5fd" />
                    <path d="M0 85C300 55 600 90 900 78s360-20 540-10V120H0Z" fill="#4d9bff" />
                    <path d="M0 105C320 92 720 112 1040 100s280-6 400-2V120H0Z" fill="#0b5ce0" />
                </svg>
                <Hoa className="bottom-3 left-[10%] h-5 w-5" />
                <Hoa className="bottom-6 left-[46%] h-4 w-4" mau="#fef9c3" />
                <Hoa className="bottom-4 right-[12%] h-5 w-5" />
                <Choi className="bottom-0 right-[4%] hue-rotate-[75deg] h-16 w-16 sm:h-20 sm:w-20" />
                <div className="relative">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#0b46cf] ring-2 ring-[#bfdbfe]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#1572ff]" aria-hidden="true" />
                        Luôn sẵn sàng hỗ trợ
                    </span>
                    <h1 className="mt-4 font-sticker text-[clamp(2.75rem,6vw,4.75rem)] font-extrabold leading-tight tracking-tight text-white [-webkit-text-stroke:2px_#0b46cf] [paint-order:stroke_fill] drop-shadow-[0_4px_0_#0b46cf]">
                        Liên hệ với chúng tôi
                    </h1>
                    <p className="mx-auto mt-4 max-w-xl rounded-2xl bg-white/80 px-4 py-2.5 font-medium text-[#0b2f86] ring-1 ring-white backdrop-blur-sm">
                        Cần tư vấn chọn mẫu hay hỗ trợ đơn hàng? Chọn cách liên hệ bạn thấy tiện nhất, chúng tôi phản hồi trong ngày.
                    </p>
                </div>
            </section>

            <div className="bg-[#eef5ff]">
                <ul className="mx-auto grid max-w-trang grid-cols-1 gap-3 px-trang pb-10 pt-10 sm:grid-cols-2 lg:grid-cols-5">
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
                            </>
                        );
                        const kieu = 'group flex h-full w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-transparent hover:ring-2';
                        const vien = { '--tw-ring-color': p.mau };
                        return (
                            <li key={p.ten} title={`${p.nut}: ${p.moTa}`}>
                                {p.onClick || p.khungEmail ? (
                                    <button type="button" onClick={p.khungEmail ? () => setMoEmail(true) : p.onClick} className={kieu} style={vien}>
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

                {moEmail && <KhungEmail onDong={() => setMoEmail(false)} />}

                <div className="mx-auto max-w-trang px-trang pb-16">
                    <KhungLoiNhan />
                </div>

                <div id="van-phong" className="mx-auto max-w-trang scroll-mt-menu-ho px-trang pb-16">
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
