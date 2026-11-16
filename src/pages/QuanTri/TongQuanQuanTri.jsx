import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { loaiList, nganhList } from '../../data/danhmuc';
import { layDonHang, layKhachHang, layThongKeMau, tinhThongKe } from '../../data/thongKe';
import { dinhDangGia, dinhDangNgay } from '../../utils/chuyenDoi';
import { KHOA_YEU_CAU, SU_KIEN_DOI, daXong, docYeuCau, tinhDoanhThuDichVu } from '../../utils/yeuCauDichVu';
import { useDongBo } from '../../utils/useDongBo';
import TheKhuyenMai from '../../components/quantri/TheKhuyenMai';
import mauWeb from '../../data/mauWeb';
import { chuongTrinhNoiBat } from '../../utils/chuongTrinhKM';
import { THE } from './mauQuanTri';

// Quản trị – Tổng quan (/admin): màn hình đầu tiên sau khi admin đăng nhập. Số liệu hôm nay / 7 ngày, lối tắt sang
// các trang quản lý, danh mục bán chạy nhất, yêu cầu dịch vụ mới, bảng doanh thu theo tháng (hoặc theo ngày),
// đơn mới nhất và mẫu bán chạy.
// Tông tối kiểu phần mềm gaming: thẻ xám than (THE), chữ sáng, điểm nhấn xanh dương.


function Icon({ d, className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 24 24" className={`flex-none ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={d} />
        </svg>
    );
}

// Ô số hạng: 1 vàng, 2 bạc, 3 đồng, còn lại xám nhạt
const MAU_HANG = ['bg-amber-400/15 text-[#d97706] ring-amber-400/50', 'bg-slate-400/15 text-[#64748b] ring-slate-400/40', 'bg-orange-400/15 text-[#ea580c] ring-orange-400/50'];
function OHang({ i }) {
    return (
        <span className={`flex h-7 w-7 flex-none items-center justify-center rounded-lg text-xs font-extrabold ring-1 ${MAU_HANG[i] ?? 'bg-white text-slate-400 ring-slate-200'}`}>
            {i + 1}
        </span>
    );
}

// Thanh danh mục 7 sắc cầu vồng theo thứ hạng: đỏ, cam, vàng, lục, lam, chàm, tím (mỗi thanh chuyển màu nhẹ)
const CAU_VONG = [
    'from-[#ef4444] to-[#f87171]',
    'from-[#f97316] to-[#fb923c]',
    'from-[#eab308] to-[#facc15]',
    'from-[#22c55e] to-[#4ade80]',
    'from-[#3b82f6] to-[#60a5fa]',
    'from-[#4f46e5] to-[#818cf8]',
    'from-[#9333ea] to-[#c084fc]',
];

// Nhãn loại website ở "Mẫu bán chạy": mỗi loại 1 màu (nền trong mờ nên hợp cả giao diện sáng lẫn tối)
// Cột biểu đồ doanh thu: 7 màu cầu vồng tươi (đỏ → tím), lặp lại khi xem theo tháng / năm
const COT_CAU_VONG = [
    'linear-gradient(to top, #ef4444, #f87171)',
    'linear-gradient(to top, #f97316, #fb923c)',
    'linear-gradient(to top, #eab308, #facc15)',
    'linear-gradient(to top, #22c55e, #4ade80)',
    'linear-gradient(to top, #06b6d4, #22d3ee)',
    'linear-gradient(to top, #3b82f6, #60a5fa)',
    'linear-gradient(to top, #8b5cf6, #a78bfa)',
];

const MAU_LOAI = {
    'landing-page': 'bg-violet-500/15 text-[#7c3aed]',
    'gioi-thieu': 'bg-sky-500/15 text-[#0284c7]',
    'ban-hang': 'bg-orange-500/15 text-[#ea580c]',
    'tin-tuc': 'bg-rose-500/15 text-[#e11d48]',
    portfolio: 'bg-emerald-500/15 text-[#059669]',
    'admin-dashboard': 'bg-indigo-500/15 text-[#4f46e5]',
};

// DANH MỤC BÁN CHẠY NHẤT: gộp lượt bán của mẫu theo loại website (Landing page, Bán hàng...) hoặc theo lĩnh vực.
// Mỗi dòng: ô hạng, tên + số mẫu, lượt bán; thanh mảnh dài theo lượt bán + doanh thu
function DanhMucBanChay({ thongKeMau }) {
    const [theo, setTheo] = useState('loai');
    const ds = (theo === 'loai' ? loaiList : nganhList)
        .map((dm) => {
            const cua = thongKeMau.filter((m) => m.mau[theo] === dm.id);
            return { ...dm, luot: cua.reduce((t, m) => t + m.luot, 0), doanhSo: cua.reduce((t, m) => t + m.doanhSo, 0), soMau: cua.length };
        })
        .filter((dm) => dm.soMau > 0)
        .sort((a, b) => b.luot - a.luot || b.doanhSo - a.doanhSo)
        .slice(0, 6);
    const caoNhat = Math.max(1, ...ds.map((d) => d.luot));

    return (
        <section className={`min-w-0 p-5 ${THE}`}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-bold text-slate-900">Danh mục bán chạy nhất</h2>
                <div className="flex rounded-lg bg-slate-100 p-1 text-xs font-semibold" role="group" aria-label="Xếp theo">
                    {[
                        ['loai', 'Loại website'],
                        ['nganh', 'Lĩnh vực'],
                    ].map(([id, ten]) => (
                        <button
                            key={id}
                            type="button"
                            aria-pressed={theo === id}
                            onClick={() => setTheo(id)}
                            className={`rounded-md px-3 py-1.5 transition ${theo === id ? 'bg-white text-slate-900 shadow' : 'text-slate-500 hover:text-slate-900'}`}
                        >
                            {ten}
                        </button>
                    ))}
                </div>
            </div>
            <ol className="divide-y divide-slate-100">
                {ds.map((dm, i) => (
                    <li key={dm.id} className="flex items-center gap-3 py-3 first:pt-1 last:pb-0">
                        <OHang i={i} />
                        <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-3">
                                <span className="min-w-0 truncate text-sm font-semibold text-slate-800">
                                    {dm.ten}
                                    <span className="ml-1.5 text-xs font-normal text-slate-400">{dm.soMau} mẫu</span>
                                </span>
                                <span className="flex-none whitespace-nowrap text-sm">
                                    <b className="font-bold text-slate-900">{dm.luot}</b> <span className="text-xs text-slate-500">lượt</span>
                                </span>
                            </div>
                            <div className="mt-1.5 flex items-center gap-3">
                                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                                    <div className={`h-full rounded-full bg-linear-to-r ${CAU_VONG[i % CAU_VONG.length]}`} style={{ width: `${Math.max(3, (dm.luot / caoNhat) * 100)}%` }} />
                                </div>
                                <span className="so-tien w-24 flex-none whitespace-nowrap text-right text-xs font-semibold text-red-600">{dinhDangGia(dm.doanhSo)}</span>
                            </div>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}

// YÊU CẦU DỊCH VỤ: đếm chưa / đã hoàn thành + 5 yêu cầu mới nhất (trao đổi qua Zalo)
function YeuCauMoi() {
    const [ds, setDs] = useState(docYeuCau);
    useDongBo(KHOA_YEU_CAU, SU_KIEN_DOI, () => setDs(docYeuCau()));
    const moiNhat = [...ds].reverse().slice(0, 5);
    const tienDV = tinhDoanhThuDichVu(ds);
    return (
        <section className={`min-w-0 p-5 ${THE}`}>
            <div className="mb-4 flex items-center justify-between">
                <h2 className="font-bold text-slate-900">Yêu cầu dịch vụ</h2>
                <Link to="/admin/yeu-cau-dich-vu" className="text-sm font-medium text-blue-600 hover:text-blue-700">
                    Quản lý
                </Link>
            </div>
            {/* Đếm: chưa hoàn thành / đã hoàn thành */}
            <div className="grid grid-cols-2 gap-2">
                {[
                    ['Chưa hoàn thành', ds.filter((y) => !daXong(y)).length, 'text-amber-700'],
                    ['Đã hoàn thành', ds.filter(daXong).length, 'text-emerald-700'],
                ].map(([ten, so, mau]) => (
                    <div key={ten} className="rounded-xl bg-slate-50 px-3 py-3 text-center ring-1 ring-slate-200">
                        <p className={`text-2xl font-extrabold ${mau}`}>{so}</p>
                        <p className="mt-0.5 text-xs text-slate-500">{ten}</p>
                    </div>
                ))}
            </div>
            {/* Doanh thu dịch vụ (lấy từ giá thỏa thuận admin ghi trong từng yêu cầu) */}
            <div className="mt-2 flex items-center justify-between gap-3 rounded-xl bg-blue-500/[0.08] px-4 py-3 ring-1 ring-blue-400/20">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Doanh thu dịch vụ</span>
                <span className="text-right">
                    <span className="so-tien block text-lg font-extrabold text-red-600">{dinhDangGia(tienDV.daThu)}</span>
                    {tienDV.choThu > 0 && <span className="block text-xs text-slate-500">Chờ thu {dinhDangGia(tienDV.choThu)}</span>}
                </span>
            </div>
            {moiNhat.length === 0 ? (
                <p className="mt-6 py-4 text-center text-sm text-slate-400">Chưa có yêu cầu nào. Khách đặt dịch vụ ở trang Hỗ trợ sẽ hiện ở đây.</p>
            ) : (
                <ul className="mt-4 divide-y divide-slate-100">
                    {moiNhat.map((y) => (
                        <li key={y.ma} className="flex items-center gap-3 py-2.5 text-sm">
                            <span className="min-w-0 flex-1">
                                <span className="flex items-center gap-2 font-semibold text-slate-800">
                                    <span className="truncate">{y.dichVu}</span>
                                    {y.moiChoAdmin && <span className="h-2 w-2 flex-none animate-pulse rounded-full bg-red-500 shadow-[0_0_8px_rgb(239_68_68)]" aria-label="Yêu cầu mới" />}
                                </span>
                                <span className="block truncate text-xs text-slate-500">
                                    {y.hoTen} · {y.ma} · {dinhDangNgay(y.ngay.slice(0, 10))}
                                </span>
                            </span>
                            <span className={`flex-none rounded-full px-2.5 py-1 text-xs font-bold ${daXong(y) ? 'bg-emerald-400/15 text-emerald-700' : 'bg-amber-400/15 text-amber-700'}`}>
                                {daXong(y) ? 'Đã hoàn thành' : 'Đang xử lý'}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

// Ảnh đại diện chữ cái đầu tên khách, màu cố định theo tên
const MAU_AVT = ['bg-emerald-500', 'bg-rose-500', 'bg-amber-500', 'bg-violet-500', 'bg-blue-500', 'bg-cyan-500', 'bg-indigo-500', 'bg-teal-500'];
function Avt({ ten = '' }) {
    const chu = ten.trim().split(/\s+/).pop()?.[0]?.toUpperCase() ?? '?';
    const mau = MAU_AVT[[...ten].reduce((t, c) => t + c.charCodeAt(0), 0) % MAU_AVT.length];
    return <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-full text-sm font-bold text-white ${mau}`} aria-hidden="true">{chu}</span>;
}

// Mũi tên + % so với kỳ trước: xanh lá khi tăng, đỏ khi giảm. truoc = 0 mà nay > 0 thì ghi "Mới"
function XuHuong({ nay, truoc, sau, sang }) {
    const tang = nay >= truoc;
    const chu = truoc === 0 ? (nay > 0 ? 'Mới' : '0%') : `${tang ? '+' : ''}${(((nay - truoc) / truoc) * 100).toFixed(1)}%`;
    return (
        <p className={`mt-3 flex flex-wrap items-center gap-2 text-sm ${sang ? 'text-blue-100' : 'text-slate-500'}`}>
            <span className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-bold ${sang ? 'bg-white/20 text-white' : tang ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                <Icon d={tang ? 'M12 19V5M5 12l7-7 7 7' : 'M12 5v14M5 12l7 7 7-7'} className="h-3.5 w-3.5" />
                {chu}
            </span>
            {sau}
        </p>
    );
}

// Ô số liệu đầu trang: icon trong ô tròn nhạt, tên, số to, dòng xu hướng. noiBat: nền xanh chuyển màu, chữ trắng.
// tien: số là tiền → chữ đỏ (ô nổi bật nền xanh thì chữ đỏ trên lớp trắng bo góc cho khỏi chìm)
// Bộ màu cầu vồng tươi cho từng ô (ô thường): [vạch trên, nền icon, màu icon + số]
const MAU_O = {
    cam: ['from-orange-400 to-amber-400', 'bg-orange-100', 'text-orange-500'],
    tim: ['from-violet-500 to-fuchsia-400', 'bg-violet-100', 'text-violet-600'],
    xanhLa: ['from-emerald-400 to-teal-400', 'bg-emerald-100', 'text-emerald-600'],
};

function OSoLieu({ ten, icon, so, noiBat, tien, mau = 'cam', children }) {
    const [vach, nenIcon, chuMau] = MAU_O[mau] ?? MAU_O.cam;
    return (
        <div
            className={
                noiBat
                    ? 'relative overflow-hidden rounded-2xl bg-[#1863ff] p-5 text-white shadow-[0_12px_24px_-14px_rgb(24_99_255/0.6)] sm:p-6'
                    : `relative overflow-hidden p-5 sm:p-6 ${THE}`
            }
        >
            {noiBat && <span className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-white/10" aria-hidden="true" />}
            {!noiBat && <span className={`absolute inset-x-0 top-0 h-1.5 bg-linear-to-r ${vach}`} aria-hidden="true" />}
            <p className={`relative flex items-center gap-3 text-[15px] font-semibold ${noiBat ? 'text-white' : 'text-slate-600'}`}>
                <span className={`flex h-10 w-10 flex-none items-center justify-center rounded-full ${noiBat ? 'bg-white/20' : `${nenIcon} ${chuMau}`}`}>
                    <Icon d={icon} />
                </span>
                {ten}
            </p>
            <p className={`relative mt-4 whitespace-nowrap text-3xl font-extrabold tracking-tight ${tien ? (noiBat ? 'chip-tien so-tien w-fit rounded-xl bg-white px-3 py-1 text-red-600 shadow-sm' : 'so-tien text-red-600') : noiBat ? 'text-white' : chuMau}`}>{so}</p>
            <div className="relative">{children}</div>
        </div>
    );
}

// TRẠNG THÁI ĐƠN HÀNG: vòng tròn chia phần (tông xanh) + chú thích số đơn, % từng trạng thái
function TrangThaiDon({ ds }) {
    const tong = ds.reduce((t, x) => t + x.so, 0);
    const R = 42;
    const CHU_VI = 2 * Math.PI * R;
    let daVe = 0;
    return (
        <section className={`min-w-0 p-5 sm:p-6 ${THE}`}>
            <h2 className="text-lg font-bold text-slate-900">Trạng thái đơn hàng</h2>
            <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row lg:flex-col 2xl:flex-row">
                <div className="relative h-44 w-44 flex-none">
                    <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
                        {tong === 0 && <circle cx="50" cy="50" r={R} fill="none" strokeWidth="14" className="stroke-slate-100" />}
                        {tong > 0 &&
                            ds.map((x) => {
                                const dai = (x.so / tong) * CHU_VI;
                                // Khe hở giữa các phần (như vòng chia màu), chỉ khi có từ 2 phần trở lên
                                const khe = ds.filter((y) => y.so > 0).length > 1 ? 2.2 : 0;
                                const vong = (
                                    <circle key={x.ten} cx="50" cy="50" r={R} fill="none" stroke={x.mau} strokeWidth="14" strokeDasharray={`${Math.max(0, dai - khe)} ${CHU_VI}`} strokeDashoffset={-daVe} />
                                );
                                daVe += dai;
                                return vong;
                            })}
                    </svg>
                    <span className="absolute inset-0 flex flex-col items-center justify-center">
                        <b className="text-3xl font-extrabold text-slate-900">{tong}</b>
                        <span className="text-sm text-slate-500">đơn hàng</span>
                    </span>
                </div>
                <ul className="w-full min-w-0 flex-1 space-y-3 text-sm">
                    {ds.map((x) => (
                        <li key={x.ten} className="flex items-center gap-3">
                            <span className="h-3 w-3 flex-none rounded-full" style={{ background: x.mau }} aria-hidden="true" />
                            <span className="min-w-0 flex-1 text-slate-700">{x.ten}</span>
                            <b className="text-slate-900">{x.so}</b>
                            <span className="w-14 text-right text-slate-400">({tong ? ((x.so / tong) * 100).toFixed(1) : 0}%)</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// BIỂU ĐỒ DOANH THU (đơn đã thanh toán + đơn mẫu): cột + đường nối đỉnh cột, trục số bên trái.
//  - Đổi chỉ số: Doanh thu (tiền) / Đơn hàng (số đơn)
//  - 3 cách xem: 7 ngày, Theo tháng (chọn tháng → mỗi cột 1 ngày), Theo năm (12 tháng; bấm 1 cột tháng → xem từng ngày)
// Rê chuột / chạm vào cột để xem ngày, số tiền, số đơn
const hai = (n) => String(n).padStart(2, '0');
const khoaNgay = (d) => `${d.getFullYear()}-${hai(d.getMonth() + 1)}-${hai(d.getDate())}`;
const THU = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
// Số gọn cho trục: 1.250.000 → 1,3tr ; 450.000 → 450k
const gon = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(n % 1e6 ? 1 : 0).replace('.', ',')}tr` : n >= 1e3 ? `${Math.round(n / 1e3)}k` : String(n));
function BieuDoDoanhThu({ donDaTra }) {
    const nay = new Date();
    const [theo, setTheo] = useState('ngay'); // 'ngay' | 'thang' | 'nam'
    const [chiSo, setChiSo] = useState('tien'); // 'tien' | 'don'
    const [thangChon, setThangChon] = useState(khoaNgay(nay).slice(0, 7)); // 'YYYY-MM'
    const [namChon, setNamChon] = useState(nay.getFullYear());
    const cacNam = [...new Set([nay.getFullYear(), ...donDaTra.map((x) => Number(x.ngay.slice(0, 4)))])].sort((x, y) => y - x);

    const tinh = (loc) => {
        const cua = donDaTra.filter(loc);
        return { tien: cua.reduce((t, x) => t + x.tong, 0), so: cua.length };
    };
    let cot;
    if (theo === 'nam') {
        cot = Array.from({ length: 12 }, (_, i) => {
            const k = `${namChon}-${hai(i + 1)}`;
            return { khoa: k, nhan: `T${i + 1}`, chiTiet: `Tháng ${i + 1}/${namChon}`, ...tinh((x) => x.ngay.slice(0, 7) === k) };
        });
    } else if (theo === 'thang') {
        const [y, m] = thangChon.split('-').map(Number);
        const soNgay = new Date(y, m, 0).getDate();
        cot = Array.from({ length: soNgay }, (_, i) => {
            const k = `${thangChon}-${hai(i + 1)}`;
            return { khoa: k, nhan: `${i + 1}`, chiTiet: `${hai(i + 1)}/${hai(m)}/${y}`, ...tinh((x) => x.ngay.slice(0, 10) === k) };
        });
    } else {
        cot = Array.from({ length: 7 }, (_, i) => {
            const d = new Date(nay.getFullYear(), nay.getMonth(), nay.getDate() - 6 + i);
            const k = khoaNgay(d);
            return { khoa: k, nhan: THU[d.getDay()], chiTiet: `${THU[d.getDay()]}, ${hai(d.getDate())}/${hai(d.getMonth() + 1)}/${d.getFullYear()}`, ...tinh((x) => x.ngay.slice(0, 10) === k) };
        });
    }
    const gt = (c) => (chiSo === 'tien' ? c.tien : c.so);
    // Đỉnh trục: làm tròn lên cho đẹp, chia 4 vạch
    const lonNhat = Math.max(1, ...cot.map(gt));
    const buoc = (() => {
        const tho = lonNhat / 4;
        const mu = 10 ** Math.floor(Math.log10(tho));
        return [1, 2, 2.5, 5, 10].map((k) => k * mu).find((k) => k >= tho) ?? 10 * mu;
    })();
    const dinh = buoc * 4;
    const tong = cot.reduce((t, c) => t + c.tien, 0);
    const soDon = cot.reduce((t, c) => t + c.so, 0);
    const tenKy = theo === 'nam' ? `năm ${namChon}` : theo === 'thang' ? `tháng ${thangChon.split('-').reverse().join('/')}` : '7 ngày';
    const day = cot.length > 16;
    const n = cot.length;
    const o = 'h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-slate-800 outline-none focus:border-blue-500';
    const nutCap = (dang) => `whitespace-nowrap rounded-md px-3 py-1.5 transition ${dang ? 'bg-white text-slate-900 shadow' : 'text-slate-500 hover:text-slate-900'}`;

    return (
        <section className={`min-w-0 p-5 sm:p-6 ${THE}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Doanh thu {tenKy}</h2>
                    <p className="text-sm text-slate-500">
                        Tổng <b className="so-tien text-red-600">{dinhDangGia(tong)}</b> · {soDon} đơn
                        {theo === 'nam' && <span className="text-slate-400"> · Bấm cột để xem từng ngày</span>}
                    </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    {theo === 'thang' && <input type="month" value={thangChon} max={khoaNgay(nay).slice(0, 7)} onChange={(e) => e.target.value && setThangChon(e.target.value)} aria-label="Chọn tháng" className={o} />}
                    {theo === 'nam' && (
                        <select value={namChon} onChange={(e) => setNamChon(Number(e.target.value))} aria-label="Chọn năm" className={o}>
                            {cacNam.map((x) => (
                                <option key={x} value={x}>
                                    Năm {x}
                                </option>
                            ))}
                        </select>
                    )}
                    <select value={theo} onChange={(e) => setTheo(e.target.value)} aria-label="Khoảng thời gian" className={o}>
                        <option value="ngay">7 ngày</option>
                        <option value="thang">Theo tháng</option>
                        <option value="nam">Theo năm</option>
                    </select>
                    <div className="flex rounded-lg bg-slate-100 p-1 text-sm font-semibold" role="group" aria-label="Chỉ số">
                        <button type="button" onClick={() => setChiSo('tien')} aria-pressed={chiSo === 'tien'} className={nutCap(chiSo === 'tien')}>
                            Doanh thu
                        </button>
                        <button type="button" onClick={() => setChiSo('don')} aria-pressed={chiSo === 'don'} className={nutCap(chiSo === 'don')}>
                            Đơn hàng
                        </button>
                    </div>
                </div>
            </div>

            <div className="mt-6 flex gap-3">
                {/* Trục số bên trái */}
                <div className="flex h-60 w-10 flex-none flex-col justify-between text-right text-[11px] text-slate-400">
                    {[4, 3, 2, 1, 0].map((k) => (
                        <span key={k} className="-translate-y-1/2 leading-none first:translate-y-0 last:translate-y-0">
                            {chiSo === 'tien' ? gon(buoc * k) : buoc * k}
                        </span>
                    ))}
                </div>
                <div className="min-w-0 flex-1">
                    <div key={`${theo}${thangChon}${namChon}${chiSo}`} className="relative h-60">
                        {/* Vạch ngang */}
                        {[0, 1, 2, 3, 4].map((k) => (
                            <span key={k} className="absolute inset-x-0 border-t border-dashed border-slate-200" style={{ top: `${k * 25}%` }} aria-hidden="true" />
                        ))}
                        {/* Cột */}
                        <div className='absolute inset-0 flex items-end'>
                            {cot.map((c, i) => (
                                <button
                                    key={c.khoa}
                                    type="button"
                                    onClick={() => {
                                        if (theo !== 'nam') return;
                                        setThangChon(c.khoa);
                                        setTheo('thang');
                                    }}
                                    aria-label={`${c.chiTiet}: ${dinhDangGia(c.tien)}, ${c.so} đơn`}
                                    className={`group relative flex h-full min-w-0 flex-1 flex-col justify-end outline-none ${day ? 'px-px sm:px-0.5' : 'px-1.5 sm:px-4'} ${theo === 'nam' ? 'cursor-pointer' : 'cursor-default'}`}
                                >
                                    <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#1863ff] px-2.5 py-1.5 text-left text-xs text-white shadow-lg shadow-blue-600/30 group-hover:block group-focus-visible:block">
                                        <b className="block">{c.chiTiet}</b>
                                        <b className="so-tien mt-0.5 inline-block rounded bg-white px-1.5 text-red-600">{dinhDangGia(c.tien)}</b> · {c.so} đơn
                                    </span>
                                    <span
                                        className="cot-moc mx-auto block w-full max-w-14 rounded-t-lg transition group-hover:brightness-110"
                                        style={{ height: `${Math.max(gt(c) ? 2 : 0.5, (gt(c) / dinh) * 100)}%`, animationDelay: `${i * (day ? 12 : 40)}ms`, background: COT_CAU_VONG[i % COT_CAU_VONG.length] }}
                                    />
                                </button>
                            ))}
                        </div>
                        {/* Đường nối đỉnh cột + chấm tròn */}
                        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
                            <polyline
                                fill="none"
                                stroke="#ec4899"
                                className="duong-bd"
                                strokeWidth="2"
                                vectorEffect="non-scaling-stroke"
                                strokeLinejoin="round"
                                points={cot.map((c, i) => `${((i + 0.5) / n) * 100},${100 - (gt(c) / dinh) * 100}`).join(' ')}
                            />
                        </svg>
                        {!day &&
                            cot.map((c, i) => (
                                <span
                                    key={c.khoa}
                                    className="pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 cham-bd rounded-full border-2 border-white bg-[#ec4899] shadow"
                                    style={{ left: `${((i + 0.5) / n) * 100}%`, top: `${100 - (gt(c) / dinh) * 100}%` }}
                                    aria-hidden="true"
                                />
                            ))}
                    </div>
                    <div className='mt-2 flex'>
                        {cot.map((c, i) => (
                            <span key={c.khoa} className={`min-w-0 flex-1 truncate text-center text-[10px] text-slate-400 sm:text-xs ${day && i % 2 ? 'invisible' : ''}`}>
                                {c.nhan}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function TongQuanQuanTri() {
    const { user, taiKhoan } = useTaiKhoan();
    const { donHang, donChoXacNhan, donDaHuy } = useDonHang();
    const homNay = tinhThongKe(1, donHang);
    const haiNgay = tinhThongKe(2, donHang); // hôm nay + hôm qua → trừ ra số hôm qua để so sánh
    const homQua = { doanhThu: haiNgay.doanhThu - homNay.doanhThu, soDon: haiNgay.soDon - homNay.soDon };
    const tuan = tinhThongKe(7, donHang);
    const donDaTra = layDonHang(donHang, taiKhoan);
    // Đơn mới nhất: gồm cả đơn đang chờ xác nhận thanh toán (chưa tính doanh thu)
    const donMoi = [
        ...donChoXacNhan.map((d) => ({ ...d, choXacNhan: true, tenKhach: d.nguoiMua?.hoTen ?? d.email, tong: d.items.reduce((t, it) => t + it.gia, 0) - (d.giamGia ?? 0) })),
        ...donDaTra,
    ]
        .sort((x, y) => String(y.ngay).localeCompare(String(x.ngay)))
        .slice(0, 6);
    const thongKeMau = layThongKeMau(donHang, taiKhoan);
    const soKhach = layKhachHang(donHang, taiKhoan).length;
    const trangThaiDon = [
        { ten: 'Đã thanh toán', so: donDaTra.length, mau: '#22a55a' },
        { ten: 'Chờ xác nhận', so: donChoXacNhan.length, mau: '#f5a524' },
        { ten: 'Đã hủy', so: donDaHuy.length, mau: '#a347f0' },
    ];
    const banChay = [...thongKeMau].sort((a, b) => b.luot - a.luot || b.doanhSo - a.doanhSo).slice(0, 5);

    // Giờ lúc mở trang (lời chào, ngày hôm nay, năm mặc định của bảng doanh thu)
    const [bayGio] = useState(() => new Date());


    const gio = bayGio.getHours();
    const loiChao = gio < 12 ? 'Chào buổi sáng' : gio < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';

    return (
        <div className="mx-auto max-w-7xl space-y-5">
            {/* 1. LỜI CHÀO: chữ "DASHBOARD" viền mờ cỡ lớn chìm phía sau (kiểu phần mềm gaming) */}
            <div className="relative isolate">
                <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                    {loiChao}, {user.hoTen}!
                </h1>
            </div>

            {/* 2. 4 Ô SỐ LIỆU: Doanh thu hôm nay (nổi bật), Đơn hàng mới, Sản phẩm, Khách hàng */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <OSoLieu noiBat tien ten="Doanh thu hôm nay" icon="M3 7h18v12H3zM3 7l2-3h14l2 3M16 13h2" so={dinhDangGia(homNay.doanhThu)}>
                    <XuHuong sang nay={homNay.doanhThu} truoc={homQua.doanhThu} sau="so với hôm qua" />
                </OSoLieu>
                <OSoLieu mau="cam" ten="Đơn hàng mới" icon="M3 4h2l2.4 11h11l2-8H6.2M9 20h.01M18 20h.01" so={homNay.soDon}>
                    <XuHuong nay={homNay.soDon} truoc={homQua.soDon} sau="so với hôm qua" />
                </OSoLieu>
                <OSoLieu mau="tim" ten="Sản phẩm" icon="M4 4h16v16H4zM4 9h16M9 9v11" so={thongKeMau.length}>
                    <p className="mt-3 text-sm text-slate-500">Mẫu website đang bán</p>
                </OSoLieu>
                <OSoLieu mau="xanhLa" ten="Khách hàng" icon="M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4.5 20a7.5 7.5 0 0 1 15 0" so={soKhach}>
                    <XuHuong nay={soKhach} truoc={soKhach - tuan.soKhachMoi} sau="so với 7 ngày trước" />
                </OSoLieu>
            </div>

            {/* 3. BIỂU ĐỒ DOANH THU + TRẠNG THÁI ĐƠN HÀNG */}
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
                <BieuDoDoanhThu donDaTra={donDaTra} />
                <TrangThaiDon ds={trangThaiDon} />
            </div>

            {/* 4. MẪU BÁN CHẠY + KHUYẾN MÃI ĐANG CHẠY (đếm ngược) */}
            <div className="grid gap-5 lg:grid-cols-2">
                <section className={`flex min-w-0 flex-col p-5 sm:p-6 ${THE}`}>
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-lg font-bold text-slate-900">Mẫu bán chạy</h2>
                        <Link to="/admin/mau-website" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
                            Tất cả
                        </Link>
                    </div>
                    <ul className="-mx-2 flex flex-1 flex-col divide-y divide-slate-100">
                        {banChay.map((m) => (
                            <li key={m.mau.id}>
                                <Link to={`/mau-website/${m.mau.id}`} className="flex items-center gap-4 rounded-xl px-2 py-3 transition hover:bg-slate-50">
                                    <img src={m.mau.anh?.[0]} alt="" className="h-14 w-24 flex-none rounded-lg object-cover object-top ring-1 ring-slate-200" />
                                    <span className="min-w-0 flex-1">
                                        <span className="ten-ban-chay block truncate text-sm font-bold text-[#0b1f4d]">{m.mau.ten}</span>
                                        <span className={`mt-1 inline-block rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${MAU_LOAI[m.mau.loai] ?? 'bg-slate-400/15 text-[#64748b]'}`}>
                                            {loaiList.find((l) => l.id === m.mau.loai)?.ten ?? 'Mẫu website'}
                                        </span>
                                    </span>
                                    <span className="flex-none text-right">
                                        <span className="so-tien block whitespace-nowrap text-sm font-extrabold text-red-600">{dinhDangGia(m.doanhSo)}</span>
                                        <span className="mt-0.5 block whitespace-nowrap text-xs text-slate-500">
                                            <b className="font-bold text-[#f97316]">{m.luot}</b> lượt bán
                                        </span>
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
                <TheKhuyenMai ct={chuongTrinhNoiBat(mauWeb)} coTieuDe />
            </div>

            {/* 5. DANH MỤC BÁN CHẠY NHẤT + YÊU CẦU DỊCH VỤ */}
            <div className="grid gap-5 lg:grid-cols-2">
                <DanhMucBanChay thongKeMau={thongKeMau} />
                <YeuCauMoi />
            </div>

            {/* 6. ĐƠN HÀNG MỚI NHẤT: bảng mã đơn, khách (ảnh chữ cái đầu), ngày, trạng thái, tổng tiền */}
            <section className={`min-w-0 p-5 sm:p-6 ${THE}`}>
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-slate-900">Đơn hàng mới nhất</h2>
                    <Link to="/admin/don-hang" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
                        Xem tất cả
                    </Link>
                </div>
                <div className="-mx-5 overflow-x-auto px-5 sm:-mx-6 sm:px-6">
                    <table className="w-full min-w-[640px] text-left text-sm">
                        <thead className="text-xs uppercase tracking-wider text-slate-400">
                            <tr>
                                <th className="pb-3 font-semibold">Mã đơn</th>
                                <th className="pb-3 font-semibold">Khách hàng</th>
                                <th className="pb-3 font-semibold">Ngày</th>
                                <th className="pb-3 font-semibold">Trạng thái</th>
                                <th className="pb-3 text-right font-semibold">Tổng tiền</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {donMoi.map((d) => (
                                <tr key={d.ma} className="transition hover:bg-slate-50">
                                    <td className="py-3.5 font-mono font-bold text-slate-900">{d.ma}</td>
                                    <td className="py-3.5">
                                        <span className="flex items-center gap-2.5">
                                            <Avt ten={d.tenKhach} />
                                            <span className="truncate text-slate-800">{d.tenKhach}</span>
                                        </span>
                                    </td>
                                    <td className="py-3.5 text-slate-500">{dinhDangNgay(d.ngay.slice(0, 10))}</td>
                                    <td className="py-3.5">
                                        {d.choXacNhan ? (
                                            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">Chờ xác nhận</span>
                                        ) : (
                                            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">Đã thanh toán</span>
                                        )}
                                    </td>
                                    <td className="so-tien whitespace-nowrap py-3.5 text-right font-bold text-red-600">{dinhDangGia(d.tong)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}

export default TongQuanQuanTri;
