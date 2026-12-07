import { useState } from 'react';
import { useDonHang } from '../../context/DonHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import mauWeb, { timMau } from '../../data/mauWeb';
import { boDau } from '../../utils/chuyenDoi';
import { kenhNhanh } from '../../data/hoTro';
import { moChat } from '../../utils/phieuHoTro';
import { kiemTraSpam, themLienHe } from '../../utils/lienHe';
import { Choi, Hoa, May } from '../TrangChu/GocMeoVideo';
// TRANG LIÊN HỆ (/lien-he): 1 hàng các cách liên hệ (gọi, Zalo, email, chat trên web, chỉ đường) + khung gửi lời nhắn + bản đồ văn phòng.
// Bấm ô nào là mở thẳng cách liên hệ đó; khung lời nhắn (KhungLoiNhan) lưu thành phiếu hỗ trợ
// Bấm ô phương thức nào là mở thẳng cách liên hệ đó; bên dưới có thêm khung gửi lời nhắn (KhungLoiNhan)
const DIA_CHI = '327 Bùi Hữu Nghĩa, Khóm Long Đại, Phường Long Đức, Tỉnh Vĩnh Long';
// Điểm ghim bản đồ + nút "Chỉ đường": TOA_DO (vĩ độ, kinh độ) ghim đúng nhà nhất; để trống thì dùng địa chỉ dạng Google Maps nhận ra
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


// Mỗi phương thức: tên, mô tả, chữ nút, nơi mở (href hoặc onClick), logo / icon, màu nền ô logo + màu nút
const PHUONG_THUC = [
    { ten: 'Gọi hotline', moTa: '0989 264 583', nut: 'Gọi ngay', href: 'tel:0989264583', logo: kenhNhanh[0]?.logo, nen: '#dcfce7', mau: '#16a34a' },
    { ten: 'Nhắn Zalo', moTa: 'Phản hồi trong vài phút', nut: 'Mở Zalo', href: 'https://zalo.me/0989264583', ngoai: true, logo: kenhNhanh[1]?.logo, nen: '#e0f2fe', mau: '#0068ff' },
    { ten: 'Gửi email', moTa: 'quocdinhvta@gmail.com', nut: 'Viết thư', khungEmail: true, logo: kenhNhanh[2]?.logo, nen: '#fee2e2', mau: '#dc2626' },
    { ten: 'Chat trên web', moTa: 'Trò chuyện ngay trong trang', nut: 'Chat ngay', onClick: () => moChat(), icon: 'M8 10h8M8 14h5M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12Z', nen: '#dcfce7', mau: '#15803d' },
    { ten: 'Ghé văn phòng', moTa: DIA_CHI, nut: 'Chỉ đường', href: LINK_CHI_DUONG, ngoai: true, icon: ICON_GHIM, nen: '#fef3c7', mau: '#d97706', rong: true },
];

// Quả táo (tự vẽ): thân đỏ, vệt sáng, cuống nâu + lá nhỏ; (x, y) là tâm quả
const QuaTao = ({ x, y, r = 7 }) => (
    <g>
        <path d={`M${x} ${y - r + 1}q1-4 3-5`} stroke="#78350f" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path d={`M${x + 2} ${y - r - 2}q5-3 8 0q-4 3-8 0Z`} fill="#22c55e" />
        <circle cx={x} cy={y} r={r} fill="#ef4444" />
        <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.28} fill="#fff" opacity="0.55" />
    </g>
);
// Cây táo (tự vẽ) cho chỗ trống khung lời nhắn: tán lá đung đưa, vài quả lần lượt rơi xuống cỏ (index.css: .cay-du, .tao-rot)
function CayTao({ className = '' }) {
    // Quả rơi: vị trí trên tán + quãng rơi tới mặt cỏ + độ trễ để lệch nhịp
    const roi = [
        { x: 70, y: 112, rot: '98px', tre: '0s' },
        { x: 128, y: 104, rot: '106px', tre: '-2s' },
        { x: 100, y: 92, rot: '118px', tre: '-4s' },
    ];
    return (
        <svg viewBox="0 0 200 220" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
            {/* Bóng dưới gốc */}
            <ellipse cx="100" cy="214" rx="56" ry="5" fill="#15803d" opacity="0.35" />
            {/* Thân + cành */}
            <path d="M92 216c3-28 4-52 2-80l-16-18 6-4 14 14 2-24h8l1 26 14-16 6 4-17 22c-2 28-1 52 3 76Z" fill="#92400e" />
            <path d="M101 140c1 26 1 50 4 76h-6c-2-26-2-50-1-76Z" fill="#78350f" opacity="0.5" />
            {/* Tán lá + quả trên cây (đung đưa nhẹ) */}
            <g className="cay-du">
                <circle cx="100" cy="64" r="46" fill="#16a34a" />
                <circle cx="58" cy="92" r="34" fill="#16a34a" />
                <circle cx="142" cy="92" r="34" fill="#16a34a" />
                <circle cx="100" cy="104" r="34" fill="#16a34a" />
                <circle cx="88" cy="52" r="30" fill="#22c55e" />
                <circle cx="132" cy="70" r="26" fill="#22c55e" />
                <circle cx="62" cy="84" r="24" fill="#22c55e" />
                <circle cx="80" cy="40" r="12" fill="#4ade80" opacity="0.8" />
                <circle cx="56" cy="76" r="9" fill="#4ade80" opacity="0.7" />
                <QuaTao x={82} y={70} />
                <QuaTao x={120} y={52} />
                <QuaTao x={146} y={88} />
                <QuaTao x={48} y={100} />
                <QuaTao x={108} y={82} r={6} />
            </g>
            {/* Quả rơi xuống cỏ, nảy nhẹ rồi mờ đi */}
            {roi.map((q) => (
                <g key={q.x} className="tao-rot" style={{ '--rot': q.rot, animationDelay: q.tre }}>
                    <QuaTao x={q.x} y={q.y} />
                </g>
            ))}
        </svg>
    );
}

// Dịch vụ khách quan tâm (ô chọn trong khung liên hệ)
const DICH_VU = ['Tư vấn chọn mẫu', 'Mua mẫu website', 'Chỉnh sửa / tùy biến theo yêu cầu', 'Cài đặt & đưa website lên mạng', 'Hỗ trợ sau mua (lỗi, tải mã nguồn)', 'Thanh toán, đơn hàng', 'Hợp tác', 'Khác'];
const O_NHAP = 'mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-[#22c55e] focus:ring-4 focus:ring-[#dcfce7]';
// Ô nội dung lời nhắn: bắt buộc, tối thiểu 20 từ
const SO_TU_TOI_THIEU = 20;
const demTu = (s) => s.trim().split(/\s+/).filter(Boolean).length;
const vienO = (loi) => (loi ? 'border-red-400' : 'border-slate-300');

// Ô TÌM MẪU: gõ tên / lĩnh vực → danh sách gợi ý (ảnh nhỏ, tên, giá); bấm chọn thì hiện thẻ mẫu đã chọn + nút bỏ.
// Chưa gõ gì mà đã đăng nhập: gợi ý các mẫu đã mua trước (hay hỏi về mẫu đã mua)
function OTimMau({ chon, onChon, mauDaMua }) {
    const [tu, setTu] = useState('');
    const [mo, setMo] = useState(false);
    const k = boDau(tu.trim());
    const ds = k ? mauWeb.filter((m) => !m.daAn && boDau(`${m.ten} ${m.moTa ?? ''}`).includes(k)).slice(0, 6) : mauDaMua.slice(0, 6);
    if (chon)
        return (
            <div className="mt-1.5 flex items-center gap-3 rounded-xl border border-[#86efac] bg-[#f0fdf4] p-2 pr-3">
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
            <span className="pointer-events-none absolute left-3.5 top-[1.15rem] text-slate-400">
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
                placeholder="Gõ tên mẫu hoặc lĩnh vực, vd: mỹ phẩm, nội thất..."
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
                                className="flex w-full items-center gap-3 rounded-lg p-1.5 text-left transition hover:bg-[#f0fdf4]"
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
    // Ô bẫy chống máy tự gửi (ẩn với người thật): có chữ là bot → bỏ qua
    const [bay, setBay] = useState('');
    // Mẫu khách đã mua (gợi ý sẵn trong ô tìm mẫu)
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
        // Nội dung bắt buộc, tối thiểu SO_TU_TOI_THIEU từ để đội ngũ hiểu rõ nhu cầu (chặn gửi trống / gửi bừa)
        const soTu = demTu(ghiChu);
        if (soTu < SO_TU_TOI_THIEU) l.ghiChu = soTu ? `Nội dung cần ít nhất ${SO_TU_TOI_THIEU} từ (hiện có ${soTu} từ)` : 'Vui lòng nhập nội dung cần hỗ trợ';
        setLoi(l);
        if (Object.keys(l).length) return;
        if (bay) return;
        // Chống spam: chờ 2 phút giữa 2 lần gửi, tối đa 3 yêu cầu / ngày / số điện thoại, không gửi trùng nội dung
        const spam = kiemTraSpam({ sdt: so, dichVu, mau: mauChon, ghiChu });
        if (spam) return setLoi({ chung: spam });
        // Lưu vào danh sách YÊU CẦU LIÊN HỆ riêng (utils/lienHe.js), admin xem ở Tổng quan quản trị – không vào Tin nhắn hỗ trợ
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
        <div className="relative grid overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            {/* Bên trái: nền trời xanh + đồi cỏ, lời mời để lại lời nhắn */}
            <div className="relative overflow-hidden bg-linear-to-b from-[#1d9bf0] via-[#6cc0f7] to-[#cdeeff] px-6 pb-28 pt-10 text-white sm:px-10 lg:pb-10">
                <May className="right-[6%] top-6 w-28 opacity-90" />
                <May className="-left-6 top-[46%] w-24 opacity-70" />
                <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full" aria-hidden="true">
                    <path d="M0 60C260 20 520 40 760 60s440 10 680-30V120H0Z" fill="#86efac" />
                    <path d="M0 85C300 55 600 90 900 78s360-20 540-10V120H0Z" fill="#4ade80" />
                    <path d="M0 105C320 92 720 112 1040 100s280-6 400-2V120H0Z" fill="#16a34a" />
                </svg>
                <Hoa className="bottom-3 left-[12%] h-5 w-5" />
                <Choi className="bottom-0 right-[8%] h-16 w-16" />
                <CayTao className="bottom-5 left-[30%] hidden h-60 w-auto lg:block" />
                <div className="relative">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#15803d] ring-2 ring-[#bbf7d0]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" aria-hidden="true" />
                        Khung liên hệ
                    </span>
                    <h2 className="mt-4 font-sticker text-4xl font-extrabold leading-tight text-white [-webkit-text-stroke:1.5px_#15803d] [paint-order:stroke_fill] drop-shadow-[0_3px_0_#15803d] sm:text-5xl">
                        Để lại lời nhắn
                    </h2>
                    {/* Lời mời gọn, tông xanh lá: 1 câu ngắn + giờ làm việc ở dòng nhỏ có icon đồng hồ */}
                    <div className="mt-4 w-fit max-w-xs rounded-2xl bg-[#f0fdf4] px-4 py-3 shadow-[0_4px_0_#16a34a] ring-2 ring-[#86efac]">
                        <p className="text-sm font-semibold leading-snug text-[#14532d]">Ghi lại vấn đề, đội ngũ gọi hoặc email lại cho bạn trong ngày.</p>
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-[#16a34a]">
                            <Icon d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2" className="h-3.5 w-3.5" />
                            8:00 – 22:00, tất cả các ngày
                        </p>
                    </div>
                </div>
            </div>

            {/* Bên phải: form */}
            <div className="p-6 sm:p-10">
                {/* Form xếp dọc như mẫu: họ tên → SĐT / Zalo* + email → dịch vụ → tìm mẫu → ghi chú → nút; gửi xong hiện khung cảm ơn viền xanh ngay dưới */}
                <form onSubmit={gui} noValidate className="space-y-4">
                    <input type="text" name="website" value={bay} onChange={(e) => setBay(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
                    <label className="block text-sm font-bold text-slate-800">
                        Họ và tên *
                        <input value={hoTen} onChange={doi(setHoTen, 'hoTen')} placeholder="Nguyễn Văn A" autoComplete="name" className={`${O_NHAP} ${vienO(loi.hoTen)}`} />
                        {loi.hoTen && <span className="mt-1 block text-xs font-medium text-red-500">{loi.hoTen}</span>}
                    </label>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block text-sm font-bold text-slate-800">
                            Số điện thoại / Zalo *
                            <input value={sdt} onChange={doi(setSdt, 'sdt')} type="tel" inputMode="numeric" placeholder="09xx xxx xxx" autoComplete="tel" className={`${O_NHAP} ${vienO(loi.sdt)}`} />
                            {loi.sdt && <span className="mt-1 block text-xs font-medium text-red-500">{loi.sdt}</span>}
                        </label>
                        <label className="block text-sm font-bold text-slate-800">
                            Email
                            <input value={email} onChange={doi(setEmail, 'email')} type="email" placeholder="ban@email.com" autoComplete="email" className={`${O_NHAP} ${vienO(loi.email)}`} />
                            {loi.email && <span className="mt-1 block text-xs font-medium text-red-500">{loi.email}</span>}
                        </label>
                    </div>
                    <label className="block text-sm font-bold text-slate-800">
                        Dịch vụ quan tâm
                        <select value={dichVu} onChange={doi(setDichVu, 'dichVu')} className={`${O_NHAP} ${vienO()}`}>
                            {DICH_VU.map((d) => (
                                <option key={d}>{d}</option>
                            ))}
                        </select>
                    </label>
                    <div className="text-sm font-bold text-slate-800">
                        Mẫu website muốn hỏi <span className="font-medium text-slate-400">(không bắt buộc)</span>
                        <OTimMau chon={mauChon} onChon={setMauChon} mauDaMua={mauDaMua} />
                    </div>
                    <label className="block text-sm font-bold text-slate-800">
                        Nội dung * <span className="font-medium text-slate-400">(ngân sách, lĩnh vực, thời gian cần... tối thiểu {SO_TU_TOI_THIEU} từ)</span>
                        <textarea value={ghiChu} onChange={doi(setGhiChu, 'ghiChu')} rows={4} aria-invalid={!!loi.ghiChu} placeholder="Ví dụ: mình cần mẫu bán mỹ phẩm, ngân sách khoảng 500.000 đ, cần trong tuần này" className={`${O_NHAP} ${vienO(loi.ghiChu)} resize-y`} />
                        <span className="mt-1 flex items-center justify-between gap-2 text-xs font-medium">
                            <span className="text-red-500">{loi.ghiChu}</span>
                            <span className={demTu(ghiChu) >= SO_TU_TOI_THIEU ? 'text-emerald-600' : 'text-slate-400'}>{demTu(ghiChu)}/{SO_TU_TOI_THIEU} từ</span>
                        </span>
                    </label>
                    {loi.chung && <p role="alert" className="rounded-xl border-2 border-amber-300 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">{loi.chung}</p>}
                    <div className="flex flex-wrap items-center gap-4 pt-1">
                        <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-[#16a34a] px-8 py-3.5 text-base font-extrabold uppercase tracking-wide text-white shadow-[0_6px_0_#14532d] transition hover:bg-[#15803d] active:translate-y-0.5 active:shadow-none">
                            Gửi yêu cầu
                            <Icon d="M4 12h15M13 6l6 6-6 6" className="h-4 w-4" />
                        </button>
                        <span className="text-xs text-slate-500">Thông tin chỉ dùng để liên hệ lại bạn.</span>
                    </div>
                    {daGui && (
                        <p role="status" className="rounded-xl border-2 border-[#22c55e] bg-[#f0fdf4] px-4 py-3 text-sm text-slate-700">
                            Cảm ơn bạn! Website Design đã nhận yêu cầu <b>#{daGui}</b> và sẽ liên hệ trong giờ làm việc. Cần gấp, gọi{' '}
                            <a href="tel:0989264583" className="font-bold text-[#15803d] underline">0989 264 583</a>.
                        </p>
                    )}
                </form>
            </div>
        </div>
    );
}

// KHUNG SOẠN EMAIL (bấm ô "Gửi email"): kiểu cửa sổ soạn thư – Người gửi (email tài khoản đang đăng nhập, chưa đăng nhập thì tự nhập),
// Người nhận (email Website Design, cố định), Tiêu đề, Nội dung. Bấm "Gửi":
//  - lưu vào danh sách Yêu cầu liên hệ (admin xem ở Tổng quan quản trị)
//  - mở Gmail soạn sẵn thư (đúng người nhận / tiêu đề / nội dung) để thư thật sự đi từ hộp thư của khách
// Web chưa có máy chủ gửi thư nên không tự gửi được; thư đi từ Gmail của chính khách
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
        window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL_NHAN}&su=${encodeURIComponent(tieuDe.trim())}&body=${encodeURIComponent(thanThu)}`, '_blank', 'noopener');
        setDaGui(true);
    };
    const o = 'w-full border-0 bg-transparent px-0 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400';
    return (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-950/40 p-4 backdrop-blur-sm sm:items-center" onClick={onDong}>
            <form onSubmit={gui} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Soạn email" className="tb-truot w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200">
                {/* Thanh tiêu đề kiểu cửa sổ soạn thư */}
                <div className="flex items-center gap-3 bg-[#0f1b45] px-4 py-3 text-white">
                    {kenhNhanh[2]?.logo && <img src={kenhNhanh[2].logo} alt="" className="h-6 w-6 rounded bg-white p-0.5" />}
                    <p className="flex-1 font-bold">Thư mới</p>
                    <button type="button" onClick={onDong} aria-label="Đóng" className="rounded-full p-1 transition hover:bg-white/15">
                        <Icon d="M6 6l12 12M18 6 6 18" className="h-5 w-5" />
                    </button>
                </div>
                {daGui ? (
                    <div className="px-6 py-10 text-center">
                        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#dcfce7] text-[#16a34a]">
                            <Icon d="M5 12l5 5L20 7" className="h-7 w-7" />
                        </span>
                        <p className="mt-3 text-lg font-extrabold text-[#0f1b45]">Đã soạn xong thư!</p>
                        <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
                            Gmail đã mở ở tab mới với nội dung soạn sẵn, bạn bấm <b>Gửi</b> trong Gmail là xong. Đội ngũ cũng đã nhận yêu cầu của bạn.
                        </p>
                        <button type="button" onClick={onDong} className="mt-5 rounded-xl bg-[#16a34a] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#15803d]">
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
                {/* Các cách liên hệ: xếp 1 hàng ngang (máy tính), không khung bao; mỗi ô bấm là mở ngay cách đó */}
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

                {/* KHUNG GỬI LỜI NHẮN: rộng hết hàng như cụm 2 thẻ trên. Không cần đăng nhập; lời nhắn lưu thành phiếu hỗ trợ (loai "Liên hệ")
                    → hiện ở Quản trị → Tin nhắn hỗ trợ để đội ngũ gọi / email lại */}
                <div className="mx-auto max-w-trang px-trang pb-16">
                    <KhungLoiNhan />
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
