import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { loaiList, nganhList } from '../../data/danhmuc';
import { gopLuotCoSan, layDonHang, layKhachHang, layThongKeMau, tinhThongKe } from '../../data/thongKe';
import { dinhDangGia, dinhDangNgay } from '../../utils/chuyenDoi';
import { KHOA_YEU_CAU, SU_KIEN_DOI, daXong, docYeuCau, tinhDoanhThuDichVu } from '../../utils/yeuCauDichVu';
import { useDongBo } from '../../utils/useDongBo';
import { KHOA_PHIEU, SU_KIEN_DOI_PHIEU, chuaTraLoi, docPhieu } from '../../utils/phieuHoTro';
import { KHOA_LIEN_HE, SU_KIEN_LIEN_HE, docLienHe, doiTrangThaiLienHe, laGapLienHe, xoaLienHe, xoaNhieuLienHe } from '../../utils/lienHe';
import { anhKhachMau } from '../../data/khachMau';
import logoZalo from '../../assets/ho-tro/logo-zalo.svg';
import { docLuotXem, tinhLuotXem } from '../../utils/flashSale';
import TheKhuyenMai from '../../components/quantri/TheKhuyenMai';
import { layBannerDanhMuc } from '../MauWeb/bannerDanhMuc';
import mauWeb from '../../data/mauWeb';
import { chuongTrinhNoiBat } from '../../utils/chuongTrinhKM';
import { THE } from './mauQuanTri';
import HopXacNhan from '../../components/chung/HopXacNhan';
import HeroTongQuan from '../../components/quantri/HeroTongQuan';
import BangXepHang3D from '../../components/quantri/BangXepHang3D';
import ViecCanLam from '../../components/quantri/ViecCanLam';
import SucKhoeBanHang from '../../components/quantri/SucKhoeBanHang';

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

// Nhãn loại website ở "Mẫu bán chạy": mỗi loại 1 màu (nền trong mờ nên hợp cả giao diện sáng lẫn tối)
// Cột biểu đồ doanh thu: 7 màu cầu vồng (màu đơn, không chuyển màu), lặp lại khi xem theo tháng / năm
const COT_CAU_VONG = [
    '#ef4444',
    '#f97316',
    '#eab308',
    '#22c55e',
    '#06b6d4',
    '#3b82f6',
    '#8b5cf6',
];

const MAU_LOAI = {
    'landing-page': 'bg-violet-500/15 text-[#7c3aed]',
    'gioi-thieu': 'bg-sky-500/15 text-[#0284c7]',
    'ban-hang': 'bg-orange-500/15 text-[#ea580c]',
    'tin-tuc': 'bg-rose-500/15 text-[#e11d48]',
    portfolio: 'bg-emerald-500/15 text-[#059669]',
    'admin-dashboard': 'bg-indigo-500/15 text-[#4f46e5]',
};

// Hiệu ứng vòng tròn vẽ dần: lúc đầu mọi phần dài 0, sau 1 nhịp thì giãn ra đúng độ dài.
// Mỗi phần chạy nối tiếp phần trước (độ trễ = vị trí bắt đầu), tổng 1 giây → nhìn như 1 nét quét quanh vòng.
// khoa đổi (vd chuyển Loại website / Lĩnh vực) thì vẽ lại từ đầu
function useVeVong(khoa) {
    const [ve, setVe] = useState(false);
    useEffect(() => {
        setVe(false);
        const t = setTimeout(() => setVe(true), 60);
        return () => clearTimeout(t);
    }, [khoa]);
    return ve;
}
const THOI_GIAN_VONG = 1; // giây
const kieuVe = (ve, batDau, dai, chuVi) =>
    ve ? { transition: `stroke-dasharray ${(dai / chuVi) * THOI_GIAN_VONG}s linear ${(batDau / chuVi) * THOI_GIAN_VONG}s` } : { transition: 'none' };

// Vòng tròn biểu đồ danh mục
const R_TRON = 40;
const CHU_VI_TRON = 2 * Math.PI * R_TRON;

// Màu từng loại website lấy theo màu chủ đạo của banner danh mục (assets/banner-danh-muc), chỉnh sáng hơn cho nổi trên nền tối
const MAU_BANNER_LOAI = {
    'gioi-thieu': '#2f7bff',
    'landing-page': '#c98bd1',
    'ban-hang': '#faa553',
    'tin-tuc': '#ef4444',
    portfolio: '#22c55e',
    'admin-dashboard': '#a855f7',
};

// DANH MỤC BÁN CHẠY NHẤT: gộp lượt bán của mẫu theo loại website (Landing page, Bán hàng...) hoặc theo lĩnh vực.
// Mỗi dòng: ô hạng, tên + số mẫu, lượt bán; thanh mảnh dài theo lượt bán + doanh thu
function DanhMucBanChay({ thongKeMau }) {
    const [theo, setTheo] = useState('loai');
    // Loại website: màu theo banner; lĩnh vực (không có banner): bộ màu cầu vồng như cũ
    const mauDm = (d, i) => (theo === 'loai' && MAU_BANNER_LOAI[d?.id]) || COT_CAU_VONG[i % COT_CAU_VONG.length];
    const ds = (theo === 'loai' ? loaiList : nganhList)
        .map((dm) => {
            const cua = thongKeMau.filter((m) => m.mau[theo] === dm.id);
            return { ...dm, luot: cua.reduce((t, m) => t + m.luot, 0), doanhSo: cua.reduce((t, m) => t + m.doanhSo, 0), soMau: cua.length };
        })
        .filter((dm) => dm.soMau > 0)
        .sort((a, b) => b.luot - a.luot || b.doanhSo - a.doanhSo)
        .slice(0, 6);
    const tongLuot = ds.reduce((t, d) => t + d.luot, 0);
    const tyLe = (d) => (tongLuot ? Math.round((d.luot / tongLuot) * 100) : 0);
    // Bánh xe: mỗi danh mục 1 nan bằng nhau. buoc tăng dần mãi (quay luôn theo 1 chiều), nan đang chỉ = buoc % số danh mục
    const n = Math.max(1, ds.length);
    const buocGoc = 360 / n;
    const [buoc, setBuoc] = useState(0);
    const [dung, setDung] = useState(false);
    useEffect(() => {
        if (dung || ds.length < 2) return;
        const t = setInterval(() => setBuoc((x) => x + 1), 3000);
        return () => clearInterval(t);
    }, [dung, ds.length]);
    useEffect(() => setBuoc(0), [theo]);
    const iChon = buoc % n;
    const quayToi = (i) => setBuoc((x) => x + ((i - (x % n) + n) % n));
    const dmChon = ds[iChon];
    const banner = theo === 'loai' && dmChon ? layBannerDanhMuc(dmChon.id) : null;

    return (
        <section className={`relative isolate min-w-0 overflow-hidden p-5 ${THE}`}>
            {/* Nền phần trên khung đổi màu theo danh mục đang chỉ tới (đậm bên trái chỗ bánh xe, nhạt dần sang phải); khu chú thích giữ nền gốc */}
            <span
                className="pointer-events-none absolute inset-0 -z-10 transition-colors duration-700"
                style={{
                    backgroundColor: dmChon ? mauDm(dmChon, iChon) : 'transparent',
                    opacity: 0.5,
                    // Chỉ phủ phần trên (bánh xe + banner), mờ hết trước khu chú thích bên dưới; nhạt dần sang phải
                    maskImage: 'linear-gradient(90deg, black, transparent 90%), linear-gradient(180deg, black 55%, transparent 70%)',
                    WebkitMaskImage: 'linear-gradient(90deg, black, transparent 90%), linear-gradient(180deg, black 55%, transparent 70%)',
                    maskComposite: 'intersect',
                    WebkitMaskComposite: 'source-in',
                }}
                aria-hidden="true"
            />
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
            {/* BÁNH XE DANH MỤC (như bản vẽ): bánh xe nửa vòng nhô ra từ mép trái khung, mỗi danh mục 1 nan màu.
                Bánh xe tự quay, nan nào quay tới mũi chỉ bên phải thì banner của danh mục đó hiện bên cạnh.
                Rê chuột vào chú thích bên dưới thì quay tới danh mục đó; rê vào khung thì tạm dừng quay */}
            <div className="relative flex min-h-64 items-center" onMouseEnter={() => setDung(true)} onMouseLeave={() => setDung(false)}>
                <div
                    className="pointer-events-none absolute top-1/2 h-64 w-64 -translate-y-1/2"
                    style={{ left: 'calc(-8rem - 1.25rem)' }}
                    aria-hidden="true"
                >
                    <svg
                        viewBox="-100 -100 200 200"
                        className="h-full w-full drop-shadow-[0_10px_20px_rgb(15_23_42/0.25)] transition-transform duration-700 ease-[cubic-bezier(0.3,1.4,0.5,1)]"
                        style={{ transform: `rotate(${-(buoc * buocGoc + buocGoc / 2)}deg)` }}
                    >
                        {ds.map((d, i) => {
                            const a1 = (i * buocGoc * Math.PI) / 180;
                            const a2 = ((i + 1) * buocGoc * Math.PI) / 180;
                            const lon = buocGoc > 180 ? 1 : 0;
                            return (
                                <path
                                    key={d.id}
                                    d={`M0 0L${96 * Math.cos(a1)} ${96 * Math.sin(a1)}A96 96 0 ${lon} 1 ${96 * Math.cos(a2)} ${96 * Math.sin(a2)}Z`}
                                    fill={mauDm(d, i)}
                                    stroke="rgb(0 0 0 / 0.25)"
                                    strokeWidth="3"
                                    opacity={i === iChon ? 1 : 0.55}
                                />
                            );
                        })}
                        <circle r="22" fill="#142033" />
                        <circle r="10" fill="#22314f" />
                    </svg>
                </div>
                {/* Mũi chỉ: tam giác cùng màu danh mục đang chọn, chĩa sang banner */}
                <span
                    className="pointer-events-none absolute top-1/2 h-0 w-0 -translate-y-1/2 border-y-[12px] border-l-[16px] border-y-transparent transition-colors duration-500"
                    style={{ left: 'calc(8rem - 1.25rem + 6px)', borderLeftColor: dmChon ? mauDm(dmChon, iChon) : '#94a3b8' }}
                    aria-hidden="true"
                />

                {/* Banner của danh mục đang chỉ tới (lĩnh vực không có banner: thẻ màu ghi tên) */}
                <div className="min-w-0 flex-1" style={{ paddingLeft: 'calc(8rem - 1.25rem + 30px)' }}>
                    {dmChon && (
                        <div key={dmChon.id} className="hien-banner-dm">
                            {/* Trên banner: số hạng + tên danh mục chữ to */}
                            <div className="mb-3 flex items-center gap-3">
                                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full text-lg font-black shadow-lg" style={{ background: mauDm(dmChon, iChon), color: '#fff' }}>
                                    {iChon + 1}
                                </span>
                                <span className="min-w-0 truncate text-2xl font-black uppercase italic tracking-tight sm:text-3xl" style={{ color: mauDm(dmChon, iChon) }}>
                                    {dmChon.ten}
                                </span>
                            </div>
                            <Link to={theo === 'loai' ? `/mau-website?loai=${dmChon.id}` : '/mau-website'} className="group relative block aspect-[3.6/1] overflow-hidden rounded-2xl" style={{ background: mauDm(dmChon, iChon) }}>
                                {banner ? (
                                    <img src={banner} alt={`Banner ${dmChon.ten}`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                                ) : (
                                    <span className="flex h-full items-center justify-center text-2xl font-black uppercase italic" style={{ color: '#fff' }}>
                                        {dmChon.ten}
                                    </span>
                                )}
                            </Link>
                            {/* Dưới banner: % to + lượt bán, số mẫu */}
                            <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1">
                                <span className="text-4xl font-black italic leading-none" style={{ color: mauDm(dmChon, iChon) }}>
                                    {tyLe(dmChon)}%
                                </span>
                                <span className="text-lg font-bold text-slate-900">
                                    {dmChon.luot} <span className="text-sm font-medium text-slate-500">lượt bán</span>
                                </span>
                                <span className="text-lg font-bold text-slate-900">
                                    {dmChon.soMau} <span className="text-sm font-medium text-slate-500">mẫu</span>
                                </span>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Chú thích: rê chuột để quay bánh xe tới danh mục */}
            <ul className="mt-4 grid grid-cols-2 gap-1.5">
                {ds.map((dm, i) => (
                    <li
                        key={dm.id}
                        onMouseEnter={() => quayToi(i)}
                        className={`flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition ${i === iChon ? 'bg-slate-100' : 'hover:bg-slate-50'}`}
                    >
                        <span className="h-3 w-3 flex-none rounded-full" style={{ background: mauDm(dm, i) }} aria-hidden="true" />
                        <span className="min-w-0 flex-1 truncate font-bold" style={{ color: mauDm(dm, i) }}>{dm.ten}</span>
                        <b className="flex-none text-xs text-slate-900">{tyLe(dm)}%</b>
                    </li>
                ))}
            </ul>
        </section>
    );
}

// YÊU CẦU DỊCH VỤ: đếm chưa / đã hoàn thành + 5 yêu cầu mới nhất (trao đổi qua Zalo)
function YeuCauMoi() {
    const [ds, setDs] = useState(docYeuCau);
    useDongBo(KHOA_YEU_CAU, SU_KIEN_DOI, () => setDs(docYeuCau()));
    const moiNhat = [...ds].reverse().slice(0, 5);
    const tienDV = tinhDoanhThuDichVu(ds);
    // Chưa có yêu cầu nào: thu gọn còn 1 dòng
    if (ds.length === 0)
        return (
            <section className={`relative z-[1] flex items-center justify-between gap-3 px-5 py-3.5 ${THE}`}>
                <p className="text-sm">
                    <span className="font-bold text-slate-900">Yêu cầu dịch vụ</span>
                    <span className="text-slate-500"> · chưa có yêu cầu nào</span>
                </p>
                <Link to="/admin/yeu-cau-dich-vu" className="text-sm font-medium text-blue-600 hover:text-blue-700">
                    Quản lý
                </Link>
            </section>
        );
    return (
        <section className={`relative z-[1] flex min-w-0 flex-col p-5 ${THE}`}>
            <div className="mb-4 flex items-center justify-between">
                <h2 className="font-bold text-slate-900">Yêu cầu dịch vụ</h2>
                <Link to="/admin/yeu-cau-dich-vu" className="text-sm font-medium text-blue-600 hover:text-blue-700">
                    Quản lý
                </Link>
            </div>
            {/* 1 dải 3 số: chưa xong | đã xong | doanh thu dịch vụ (giá thỏa thuận admin ghi trong từng yêu cầu) */}
            <div className="grid grid-cols-3 divide-x divide-slate-200 rounded-xl bg-slate-50 py-3 text-center">
                <div>
                    <p className="text-xl font-extrabold text-amber-600">{ds.filter((y) => !daXong(y)).length}</p>
                    <p className="text-xs text-slate-500">Đang xử lý</p>
                </div>
                <div>
                    <p className="text-xl font-extrabold text-emerald-600">{ds.filter(daXong).length}</p>
                    <p className="text-xs text-slate-500">Hoàn thành</p>
                </div>
                <div title={tienDV.choThu > 0 ? `Chờ thu ${dinhDangGia(tienDV.choThu)}` : undefined}>
                    <p className="so-tien text-xl font-extrabold text-red-600">{dinhDangGia(tienDV.daThu)}</p>
                    <p className="text-xs text-slate-500">Doanh thu</p>
                </div>
            </div>
            {moiNhat.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                        <Icon d="M9 4h6v3H9zM7 5.5H5.5V21h13V5.5H17M9 13l2 2 4-4" className="h-6 w-6" />
                    </span>
                    <p className="mt-3 text-sm font-semibold text-slate-700">Chưa có yêu cầu nào</p>
                </div>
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

// Mũi tên + % so với kỳ trước: xanh lá khi tăng, đỏ khi giảm; sau: kỳ so sánh (vd "so với hôm qua").
// Kỳ trước = 0 thì không tính được % → ghi số chênh lệch (dinhDang: cách ghi số, vd tiền)
function XuHuong({ nay, truoc, sau, sang, nhanTruoc, dinhDang = (v) => v.toLocaleString('vi-VN') }) {
    const tang = nay >= truoc;
    // Kỳ trước = 0 thì % vô nghĩa: chỉ ghi giá trị kỳ trước (vd "Hôm qua: 0 đ"), không có mũi tên
    if (truoc === 0 && nhanTruoc)
        return <p className={`mt-3 text-sm font-semibold ${sang ? 'text-blue-100' : 'text-slate-500'}`}>{nhanTruoc}: {dinhDang(0)}</p>;
    const chu = nay === truoc ? 'Không đổi' : truoc === 0 ? `+${dinhDang(nay)}` : `${tang ? '+' : ''}${(((nay - truoc) / truoc) * 100).toFixed(0)}%`;
    return (
        <p className={`mt-3 flex flex-wrap items-center gap-2 text-sm ${sang ? 'text-blue-100' : 'text-slate-500'}`}>
            <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-0.5 font-bold ${sang ? 'bg-white/20 text-white' : tang ? 'bg-[#10b981]/15 text-[#34d399]' : 'bg-[#f43f5e]/15 text-[#fb7185]'}`}>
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

// THẺ NHỎ HÀNG DƯỚI (kiểu thẻ "Chế độ card màn hình / Touchpad" của Legion Zone):
// icon nét mảnh trên cùng, số to đậm, tên mục, cuối thẻ là dòng phụ + nút đi tới trang quản lý
// Kiểu chữ đồng hồ đo Legion Zone: tên mục xanh dương đậm nghiêng in hoa, số to nghiêng màu bạc (trắng → xám), icon xanh
function TheNho({ icon, so, ten, tien, to, children }) {
    return (
        <Link to={to} className={`group relative flex min-w-0 flex-col p-5 transition hover:-translate-y-0.5 ${THE}`}>
            {/* Vệt sáng xanh chạy vòng theo viền khi rê chuột (CSS .vien-chay) */}
            <span className="vien-chay" aria-hidden="true" />
            <Icon d={icon} className="h-7 w-7 text-[#2f80ff]" />
            <span className="mt-3 line-clamp-2 min-h-[2.75em] text-sm font-bold leading-snug text-slate-600">{ten}</span>
            <p
                className="so-bac mt-2 whitespace-nowrap bg-clip-text pr-1 text-[clamp(1.1rem,1.55vw,1.6rem)] font-extrabold leading-tight tracking-tight text-transparent"
                style={{ backgroundImage: 'linear-gradient(180deg, #ffffff 0%, #7cc4ff 100%)' }}
            >
                {so}
            </p>
            <div className="mt-auto flex min-h-8 items-center justify-between gap-2 pt-5">
                <div className="min-w-0 [&_p]:mt-0">{children}</div>
                <Icon d="M9 6l6 6-6 6" className="h-4 w-4 text-slate-400 transition group-hover:translate-x-1" />
            </div>
        </Link>
    );
}

// 2 THẺ VIỆC CẦN LÀM Ở CỘT PHẢI (dưới thẻ khuyến mãi): Đơn chờ xác nhận + Tin nhắn hỗ trợ.
// Đầu thẻ: icon + tên + số lớn (có việc thì màu nhấn, hết việc thì xám); thân: 2 dòng gần nhất; cuối: link sang trang xử lý
const gioNgan = (iso) => {
    const d = new Date(iso);
    const ph = Math.floor((Date.now() - d) / 60000);
    if (ph < 1) return 'vừa xong';
    if (ph < 60) return `${ph} phút`;
    if (ph < 1440) return `${Math.floor(ph / 60)} giờ`;
    return `${d.getDate()}/${d.getMonth() + 1}`;
};
function ChuCai({ ten, anh, mau }) {
    if (anh) return <img src={anh} alt="" className="h-8 w-8 flex-none rounded-full object-cover ring-1 ring-white/15" />;
    return (
        <span className="grid h-8 w-8 flex-none place-items-center rounded-full text-xs font-black" style={{ background: mau, color: '#fff' }}>
            {(ten || '?').trim().split(/\s+/).at(-1)[0]?.toUpperCase()}
        </span>
    );
}
// chuSo: chữ nhỏ dưới con số cho biết số đó đếm gì (vd "chưa trả lời")
function TheViec({ icon, ten, so, chuSo, mau, to, chuXem, trong, rong, children }) {
    return (
        <div className={`flex min-h-[14rem] flex-1 flex-col p-4 ${THE}`}>
            <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-lg" style={{ background: `${mau}22`, color: mau }}>
                    <Icon d={icon} className="h-5 w-5" />
                </span>
                <p className="min-w-0 flex-1 text-sm font-bold text-slate-900">{ten}</p>
                <span className="text-right">
                    <span className="block text-3xl font-black italic leading-none" style={{ color: so ? mau : '#64748b' }}>{so}</span>
                    {chuSo && <span className="block text-[10px] font-semibold text-slate-500">{chuSo}</span>}
                </span>
            </div>
            <div className="mt-3 min-h-0 flex-1 space-y-0.5 overflow-hidden">
                {rong ? <p className="py-4 text-center text-sm text-slate-400">{trong}</p> : children}
            </div>
            <Link to={to} className="mt-2 inline-flex items-center gap-1 self-start text-sm font-semibold transition hover:gap-2" style={{ color: mau }}>
                {chuXem}
                <Icon d="M9 6l6 6-6 6" className="h-4 w-4" />
            </Link>
        </div>
    );
}
// THẺ MẪU HOT NHẤT: ảnh mẫu nhiều lượt bán nhất từ trước tới giờ (gồm lượt bán có sẵn, cùng cách tính với Bảng xếp hạng → khớp TOP 1 Bán chạy;
// bằng nhau thì mẫu nhiều doanh số rồi nhiều lượt xem hơn), tràn thẻ, phủ tối dần xuống;
// nhãn lửa góc trái, đáy là tên + 3 chip: lượt bán, lượt xem, doanh số. Bấm vào mở trang mẫu
function TheMauHot({ thongKeMau }) {
    const xemThat = docLuotXem();
    const hot = thongKeMau
        .map((m) => ({ ...gopLuotCoSan(m), xem: tinhLuotXem(m.mau, xemThat) }))
        .sort((x, y) => y.luot - x.luot || y.doanhSo - x.doanhSo || y.xem - x.xem)[0];
    if (!hot) return null;
    const xemGon = hot.xem >= 1000 ? `${(hot.xem / 1000).toFixed(1).replace('.', ',')}k` : hot.xem;
    return (
        <Link to={`/mau-website/${hot.mau.id}`} className="group relative block min-h-[14rem] flex-1 the-hot overflow-hidden rounded-xl bg-[#0c1528] transition hover:-translate-y-0.5">
            {hot.mau.anh?.[0] && <img src={hot.mau.anh[0]} alt="" className="absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" />}
            <span className="absolute inset-0 bg-linear-to-t from-[#050b18] via-[#050b18]/70 via-45% to-[#050b18]/5" aria-hidden="true" />
            <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-linear-to-b from-[#f8fafc] via-[#cbd5e1] to-[#94a3b8] py-1 pl-1.5 pr-3 text-[11px] font-black uppercase tracking-wider shadow-[0_0_14px_rgba(56,182,255,0.55)] ring-1 ring-white/70" style={{ color: '#0b3a8c' }}>
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d="M12 2c1 3.5-1.5 5-1.5 8 0 1.4 1 2.5 2.3 2.5 1.6 0 2.4-1.3 2.2-3.2 2.3 1.6 4 4.3 4 7.2A7 7 0 0 1 12 23a7 7 0 0 1-7-6.5c0-4.6 4.4-6.9 5.5-10C11 5 11.5 3.5 12 2Z" />
                </svg>
                Mẫu hot nhất
            </span>
            <span className="absolute inset-x-0 bottom-0 p-4">
                <span className="block truncate text-lg font-extrabold leading-tight" style={{ color: '#fff' }}>{hot.mau.ten}</span>
                <span className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs font-bold">
                    <span className="rounded-md bg-white/10 px-2 py-1 ring-1 ring-white/15 backdrop-blur-sm" style={{ color: '#e2e8f0' }}>{hot.luot} lượt bán</span>
                    <span className="rounded-md bg-white/10 px-2 py-1 ring-1 ring-white/15 backdrop-blur-sm" style={{ color: '#e2e8f0' }}>{xemGon} lượt xem</span>
                    <span className="rounded-md bg-[#38b6ff]/15 px-2 py-1 ring-1 ring-[#38b6ff]/40" style={{ color: '#7dd3fc' }}>Doanh thu: {dinhDangGia(hot.doanhSo)}</span>
                </span>
            </span>
        </Link>
    );
}
function TheTinNhan() {
    const [phieu, setPhieu] = useState(docPhieu);
    useDongBo(KHOA_PHIEU, SU_KIEN_DOI_PHIEU, () => setPhieu(docPhieu()));
    // Số to = phiếu CHƯA TRẢ LỜI (tin cuối là của khách), không phải "chưa đọc": đã mở xem mà chưa nhắn lại vẫn tính
    const canTraLoi = phieu.filter(chuaTraLoi);
    // Tin mới nhất lên đầu (theo giờ tin nhắn cuối); tin chưa đọc đánh dấu chấm đỏ
    const lucCuoi = (p) => new Date(p.traoDoi.at(-1)?.luc ?? 0).getTime() || 0;
    const ds = [...phieu]
        .sort((x, y) => lucCuoi(y) - lucCuoi(x))
        .slice(0, 2);
    return (
        <TheViec icon="M8 10h8M8 14h5M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12Z" ten="Tin nhắn hỗ trợ" so={canTraLoi.length} chuSo="chưa trả lời" rong={ds.length === 0} mau="#38b6ff" to="/admin/phieu-ho-tro" chuXem="Trả lời khách" trong="Chưa có tin nhắn nào">
            {ds.map((p) => {
                const cuoi = p.traoDoi.at(-1);
                return (
                    <Link key={p.ma} to={`/admin/phieu-ho-tro?ma=${p.ma}`} className="flex items-center gap-2.5 rounded-lg px-1.5 py-1.5 transition hover:bg-white/5">
                        <ChuCai ten={p.hoTen} anh={anhKhachMau(p.email)} mau="#2563eb" />
                        <span className="min-w-0 flex-1">
                            <span className="flex items-baseline justify-between gap-2">
                                <span className={`truncate text-sm text-slate-800 ${p.moiChoAdmin ? 'font-bold' : 'font-semibold'}`}>{p.hoTen}</span>
                                <span className="flex-none text-[11px] text-slate-400">{cuoi && gioNgan(cuoi.luc)}</span>
                            </span>
                            <span className="block truncate text-xs text-slate-500">
                                {cuoi?.ai === 'admin' && !cuoi.heThong ? 'Bạn: ' : ''}
                                {cuoi?.thuHoi ? 'Tin nhắn đã được thu hồi' : cuoi?.noiDung}
                            </span>
                        </span>
                        {chuaTraLoi(p) && <span className="h-2 w-2 flex-none rounded-full bg-red-500" title="Chưa trả lời" />}
                    </Link>
                );
            })}
        </TheViec>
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
    const [theo, setTheo] = useState('ngay'); // 'ngay' (trong tuần: thứ 2 → chủ nhật tuần này) | 'thang' | 'nam'
    // Thứ 2 đầu tuần này (getDay: CN = 0 → lùi 6 ngày)
    const dauTuan = new Date(nay.getFullYear(), nay.getMonth(), nay.getDate() - ((nay.getDay() + 6) % 7));
    const [chiSo, setChiSo] = useState('tien'); // 'tien' | 'don'
    const [thangChon, setThangChon] = useState(khoaNgay(nay).slice(0, 7)); // 'YYYY-MM'
    const [namChon, setNamChon] = useState(nay.getFullYear());
    const [diemChon, setDiemChon] = useState(null); // điểm đang rê chuột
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
            const d = new Date(dauTuan.getFullYear(), dauTuan.getMonth(), dauTuan.getDate() + i);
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
    const tenKy = theo === 'nam' ? `năm ${namChon}` : theo === 'thang' ? `tháng ${thangChon.split('-').reverse().join('/')}` : 'trong tuần';
    const day = cot.length > 16;
    const n = cot.length;
    const diem = cot.map((c, i) => [((i + 0.5) / n) * 100, 100 - (gt(c) / dinh) * 100]);
    const duongCong = diem
        .map((p, i) => {
            if (i === 0) return `M${p[0]},${p[1]}`;
            const p0 = diem[i - 2] ?? diem[i - 1];
            const p1 = diem[i - 1];
            const p3 = diem[i + 1] ?? p;
            const c1 = [p1[0] + (p[0] - p0[0]) / 6, Math.min(100, p1[1] + (p[1] - p0[1]) / 6)];
            const c2 = [p[0] - (p3[0] - p1[0]) / 6, Math.min(100, p[1] - (p3[1] - p1[1]) / 6)];
            return `C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p[0]},${p[1]}`;
        })
        .join(' ');
    // Cả 3 cách xem cùng 1 kiểu: chưa rê chuột thì không hiện nhãn; chấm tròn hiện sẵn khi ít điểm (7 ngày, 12 tháng)
    const dangChon = diemChon;
    // Kỳ trước (7 ngày trước đó / tháng trước / năm trước) để so sánh tổng doanh thu
    const tongTruoc = (() => {
        if (theo === 'nam') return tinh((x) => x.ngay.slice(0, 4) === String(namChon - 1)).tien;
        if (theo === 'thang') {
            const [y, m] = thangChon.split('-').map(Number);
            const truoc = m === 1 ? `${y - 1}-12` : `${y}-${hai(m - 1)}`;
            return tinh((x) => x.ngay.slice(0, 7) === truoc).tien;
        }
        // Tuần trước: thứ 2 → chủ nhật tuần trước
        const tu = khoaNgay(new Date(dauTuan.getFullYear(), dauTuan.getMonth(), dauTuan.getDate() - 7));
        const den = khoaNgay(new Date(dauTuan.getFullYear(), dauTuan.getMonth(), dauTuan.getDate() - 1));
        return tinh((x) => x.ngay.slice(0, 10) >= tu && x.ngay.slice(0, 10) <= den).tien;
    })();
    const tenTruoc = theo === 'nam' ? 'năm trước' : theo === 'thang' ? 'tháng trước' : 'tuần trước';
    const o = 'h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-slate-800 outline-none focus:border-blue-500';
    const nutCap = (dang) => `whitespace-nowrap rounded-md px-3 py-1.5 transition ${dang ? 'bg-white text-slate-900 shadow' : 'text-slate-500 hover:text-slate-900'}`;

    return (
        <section className={`flex min-w-0 flex-1 flex-col p-5 sm:p-6 ${THE}`}>
            {/* Tiêu đề + tổng ở trên, hàng bộ lọc luôn nằm riêng bên dưới (cả 3 cách xem cùng bố cục) */}
            <div className="flex flex-col items-start gap-3">
                <div>
                    <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                        <Icon d="M3 17l6-6 4 4 8-8M15 7h6v6" className="h-6 w-6 text-[#3b82f6]" />
                        Doanh thu {tenKy}
                    </h2>
                    <p className="text-sm text-slate-500">
                        Tổng <b className="so-tien text-red-600">{dinhDangGia(tong)}</b> · {soDon} đơn ·{' '}
                        <span className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-bold ${tong >= tongTruoc ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-100 text-rose-700'}`}>
                            <Icon d={tong >= tongTruoc ? 'M12 19V5M5 12l7-7 7 7' : 'M12 5v14M5 12l7 7 7-7'} className="h-3 w-3" />
                            {tongTruoc ? `${tong >= tongTruoc ? '+' : ''}${(((tong - tongTruoc) / tongTruoc) * 100).toFixed(1).replace('.', ',')}%` : tong ? 'Mới' : '0%'}
                        </span>{' '}
                        so với {tenTruoc}
                        {theo === 'nam' && <span className="text-slate-400"> · Bấm cột để xem từng ngày</span>}
                    </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    {theo === 'ngay' && (
                        <span className={`${o} inline-flex items-center`} aria-label="Tuần này (thứ 2 – chủ nhật)">
                            {cot[0].chiTiet.split(', ')[1].slice(0, 5)} – {cot[n - 1].chiTiet.split(', ')[1].slice(0, 5)}/{nay.getFullYear()}
                        </span>
                    )}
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
                        <option value="ngay">Trong tuần</option>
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

            {/* Vùng biểu đồ giãn hết chiều cao còn lại của khung (tối thiểu 15rem) */}
            <div className="mt-10 flex min-h-60 flex-1 gap-3">
                {/* Trục số bên trái (chừa đáy bằng hàng nhãn ngày) */}
                <div className="mb-6 flex w-10 flex-none flex-col justify-between text-right text-[11px] text-slate-400">
                    {[4, 3, 2, 1, 0].map((k) => (
                        <span key={k} className="-translate-y-1/2 leading-none first:translate-y-0 last:translate-y-0">
                            {chiSo === 'tien' ? gon(buoc * k) : buoc * k}
                        </span>
                    ))}
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                    <div key={`${theo}${thangChon}${namChon}${chiSo}`} className="relative flex-1" onMouseLeave={() => setDiemChon(null)}>
                        {/* Vạch ngang */}
                        {[0, 1, 2, 3, 4].map((k) => (
                            <span key={k} className="absolute inset-x-0 border-t border-slate-100" style={{ top: `${k * 25}%` }} aria-hidden="true" />
                        ))}
                        {/* ĐƯỜNG CONG + VÙNG TÔ: đường xanh dương mềm, phía dưới tô xanh nhạt mờ dần xuống trục */}
                        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="vung-duong pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
                            <defs>
                                <linearGradient id="to-doanh-thu" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0" stopColor="#3b82f6" stopOpacity="0.55" />
                                    <stop offset="1" stopColor="#3b82f6" stopOpacity="0.03" />
                                </linearGradient>
                            </defs>
                            <path d={`${duongCong} L${diem[n - 1][0]},100 L${diem[0][0]},100 Z`} fill="url(#to-doanh-thu)" />
                            <path d={duongCong} fill="none" stroke="#3b82f6" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" />
                            {dangChon !== null && <line x1={diem[dangChon][0]} x2={diem[dangChon][0]} y1={diem[dangChon][1]} y2="100" stroke="#3b82f6" strokeOpacity="0.25" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />}
                        </svg>
                        {/* Chấm tròn trên đường (điểm đang chọn to hơn, có viền sáng) */}
                        {cot.map((c, i) =>
                            day && i !== dangChon ? null : (
                                <span
                                    key={c.khoa}
                                    className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#3b82f6] shadow transition-all ${i === dangChon ? 'h-4 w-4 ring-4 ring-[#3b82f6]/25' : 'h-2.5 w-2.5'}`}
                                    style={{ left: `${diem[i][0]}%`, top: `${diem[i][1]}%` }}
                                    aria-hidden="true"
                                />
                            )
                        )}
                        {/* Nhãn giá trị trên điểm đang chọn (mặc định: ngày cuối) */}
                        {dangChon !== null && (
                            <span
                                className="pointer-events-none absolute z-10 -translate-y-full whitespace-nowrap rounded-lg bg-[#3b82f6] px-2.5 py-1 text-xs font-semibold text-[#fff] shadow-lg shadow-blue-600/30"
                                style={{
                                    left: `${diem[dangChon][0]}%`,
                                    top: `calc(${diem[dangChon][1]}% - 14px)`,
                                    transform: `translate(${diem[dangChon][0] > 80 ? '-100%' : diem[dangChon][0] < 20 ? '0' : '-50%'}, -100%)`,
                                }}
                            >
                                {cot[dangChon].nhan}: {chiSo === 'tien' ? dinhDangGia(cot[dangChon].tien) : `${cot[dangChon].so} đơn`}
                            </span>
                        )}
                        {/* Vùng rê chuột / bấm: mỗi cột 1 dải đứng trong suốt */}
                        <div className="absolute inset-0 flex">
                            {cot.map((c, i) => (
                                <button
                                    key={c.khoa}
                                    type="button"
                                    onMouseEnter={() => setDiemChon(i)}
                                    onFocus={() => setDiemChon(i)}
                                    onClick={() => {
                                        if (theo !== 'nam') return;
                                        setThangChon(c.khoa);
                                        setTheo('thang');
                                    }}
                                    aria-label={`${c.chiTiet}: ${dinhDangGia(c.tien)}, ${c.so} đơn`}
                                    className={`h-full min-w-0 flex-1 outline-none ${theo === 'nam' ? 'cursor-pointer' : 'cursor-default'}`}
                                />
                            ))}
                        </div>
                    </div>
                    <div className="mt-2 flex h-4">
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
    const { taiKhoan } = useTaiKhoan();
    // Mở từ chuông thông báo (/admin#yeu-cau-lien-he): cuộn tới đúng khối
    const { hash } = useLocation();
    useEffect(() => {
        if (!hash) return;
        const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
        return () => clearTimeout(t);
    }, [hash]);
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
    // Ảnh mẫu xếp nghiêng 2 bên banner chào
    const ctNoiBat = chuongTrinhNoiBat(mauWeb);
    const conLai = (ct) => {
        const ms = Math.max(0, (ct.trangThai === 'sap-dien-ra' ? ct.batDau : ct.ketThuc) - Date.now());
        const ngay = Math.floor(ms / 86400000);
        const gio = Math.floor(ms / 3600000) % 24;
        return `${ct.trangThai === 'sap-dien-ra' ? 'bắt đầu sau' : 'còn'} ${ngay ? `${ngay} ngày ` : ''}${gio} giờ`;
    };

    // Hiệu quả chương trình nổi bật: đơn đã thanh toán trong thời gian chạy có mẫu thuộc chương trình → số đơn, doanh thu từ các mẫu đó,
    // số đơn có dùng mã giảm giá trong cùng thời gian
    const hieuQuaKM = (() => {
        if (!ctNoiBat || ctNoiBat.trangThai === 'sap-dien-ra') return null;
        const idCT = new Set(ctNoiBat.dsMau.map((m) => m.id));
        const trongKy = donDaTra.filter((d) => {
            const t = new Date(d.lucDat ?? d.ngay).getTime();
            return t >= ctNoiBat.batDau && t <= ctNoiBat.ketThuc;
        });
        const coMau = trongKy.filter((d) => d.items.some((it) => idCT.has(it.id)));
        return {
            soDon: coMau.length,
            doanhThu: coMau.reduce((t, d) => t + d.items.filter((it) => idCT.has(it.id)).reduce((s, it) => s + it.gia, 0), 0),
            dungMa: trongKy.filter((d) => d.maGiam || d.giamGia > 0).length,
        };
    })();

    // Giờ lúc mở trang (lời chào, ngày hôm nay, năm mặc định của bảng doanh thu)



    return (
        <div className="mx-auto max-w-7xl space-y-5">
            {/* 1. BANNER "DASHBOARD": các dải sóng xanh dương / xanh ngọc uốn cong cắt ngang,
                phải là nền navy đậm với chữ "Dashboard" xanh ngọc to + lời chào. Màu viết thẳng để giao diện tối không đổi */}
            <h1 className="sr-only">Tổng quan</h1>
            <HeroTongQuan soDonCho={donChoXacNhan.length} tongLuotBan={thongKeMau.reduce((t, m) => t + gopLuotCoSan(m).luot, 0)} soDonWeb={donDaTra.filter((d) => !d.quaTang).length} />

            {/* VIỆC CẦN LÀM: việc gấp lên đầu tô đỏ, ghi đã chờ bao lâu */}
            <ViecCanLam donChoXacNhan={donChoXacNhan} />

            {/* 2. BỐ CỤC KIỂU LEGION ZONE: trái = khung biểu đồ doanh thu lớn + hàng 4 thẻ nhỏ; phải = cột 3 thẻ dọc
                (khuyến mãi đang chạy + 2 mẫu bán chạy nhất dạng thẻ ảnh) */}
            <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
                <div className="flex min-w-0 flex-col gap-5">
                    {/* 4 thẻ KPI trên cùng: liếc là thấy ngay */}
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        <TheNho to="/admin/don-hang" tien icon="M3 7h18v12H3zM3 7l2-3h14l2 3M16 13h2" so={dinhDangGia(homNay.doanhThu)} ten="Doanh thu hôm nay">
                            <XuHuong nay={homNay.doanhThu} truoc={homQua.doanhThu} dinhDang={dinhDangGia} nhanTruoc="Hôm qua" sau={<span className="text-xs">so với hôm qua</span>} />
                        </TheNho>
                        <TheNho to="/admin/don-hang" icon="M3 4h2l2.4 11h11l2-8H6.2M9 20h.01M18 20h.01" so={homNay.soDon} ten="Đơn hàng mới">
                            <XuHuong nay={homNay.soDon} truoc={homQua.soDon} dinhDang={(v) => `${v} đơn`} nhanTruoc="Hôm qua" sau={<span className="text-xs">so với hôm qua</span>} />
                        </TheNho>
                        <TheNho to="/admin/mau-website" icon="M4 4h16v16H4zM4 9h16M9 9v11" so={thongKeMau.length} ten="Mẫu đang bán">
                            <span className="text-xs font-semibold text-slate-500">Quản lý mẫu</span>
                        </TheNho>
                        <TheNho to="/admin/khach-hang" icon="M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4.5 20a7.5 7.5 0 0 1 15 0" so={soKhach} ten="Tổng khách hàng">
                            <p className="text-sm text-slate-500">
                                <b className={tuan.soKhachMoi ? 'text-emerald-500' : 'text-slate-600'}>+{tuan.soKhachMoi}</b> khách mới trong 7 ngày
                            </p>
                        </TheNho>
                    </div>
                    <BieuDoDoanhThu donDaTra={donDaTra} />
                </div>
                <div className="flex min-h-[36rem] flex-col gap-5 xl:min-h-0">
                    {/* Thẻ khuyến mãi: nền tối, tên chương trình + thời gian còn lại */}
                    <Link to="/admin/khuyen-mai" className={`group flex flex-1 flex-col items-center justify-center p-5 text-center ${THE}`}>
                        <Icon d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8ZM7.5 7.5h.01" className="h-9 w-9 text-slate-400" />
                        <p className="mt-3 text-xl font-extrabold leading-snug text-slate-900">{ctNoiBat ? ctNoiBat.ten : 'Chưa có khuyến mãi'}</p>
                        {ctNoiBat && <p className="mt-1 text-sm text-slate-500">Giảm đến {ctNoiBat.giam} · {conLai(ctNoiBat)}</p>}
                        {/* Hiệu quả: đơn có mẫu trong chương trình, doanh thu từ các mẫu đó, đơn dùng mã giảm giá (trong thời gian chạy) */}
                        {hieuQuaKM && (
                            <span className="mt-3 grid w-full grid-cols-3 divide-x divide-slate-200 rounded-xl bg-slate-50 py-2 text-center">
                                <span>
                                    <span className="block text-base font-extrabold text-slate-900">{hieuQuaKM.soDon}</span>
                                    <span className="block text-[11px] text-slate-500">đơn</span>
                                </span>
                                <span>
                                    <span className="so-tien block whitespace-nowrap px-1 text-base font-extrabold text-red-600">{dinhDangGia(hieuQuaKM.doanhThu)}</span>
                                    <span className="block text-[11px] text-slate-500">doanh thu</span>
                                </span>
                                <span>
                                    <span className="block text-base font-extrabold text-slate-900">{hieuQuaKM.dungMa}</span>
                                    <span className="block text-[11px] text-slate-500">dùng mã</span>
                                </span>
                            </span>
                        )}
                        <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#22d3ee] transition group-hover:gap-2">
                            Quản lý khuyến mãi
                            <Icon d="M9 6l6 6-6 6" className="h-4 w-4" />
                        </span>
                    </Link>
                    <TheMauHot thongKeMau={thongKeMau} />
                    <TheTinNhan />
                </div>
            </div>

            {/* SỨC KHỎE BÁN HÀNG: giá trị TB / đơn, đơn chờ thanh toán, đơn hủy, mẫu 30 ngày chưa bán + tỷ lệ xem → mua */}
            <SucKhoeBanHang donDaTra={donDaTra} donChoXacNhan={donChoXacNhan} donDaHuy={donDaHuy} thongKeMau={thongKeMau} />

            {/* 3. BẢNG XẾP HẠNG 3D: tràn hết chiều ngang, TOP 1 giữa + TOP 2 / TOP 3 nghiêng 2 bên, lọc theo tiêu chí và loại website */}
            <BangXepHang3D thongKeMau={thongKeMau} />

            {/* 4. YÊU CẦU DỊCH VỤ (đã bỏ khung Danh mục bán chạy nhất, thay bằng bảng xếp hạng 3D) */}
            <YeuCauMoi />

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
                                <th className="pb-3 pr-4 text-right font-semibold">Tổng tiền</th>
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
                                        ) : d.quaTang ? (
                                            // Đơn quà tặng (mã QT…): quà sinh nhật / quà tri ân VIP, 0 đ
                                            <span className="rounded-full bg-fuchsia-100 px-3 py-1 text-xs font-bold text-fuchsia-700" title={d.nguoiMua?.ghiChu}>Quà tặng</span>
                                        ) : (
                                            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">Đã thanh toán</span>
                                        )}
                                    </td>
                                    <td className="so-tien whitespace-nowrap py-3.5 pr-4 text-right font-bold text-red-600">{dinhDangGia(d.tong)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* 7. YÊU CẦU LIÊN HỆ: khách gửi từ khung "Để lại lời nhắn" ở trang Liên hệ (lưu riêng, không vào Tin nhắn hỗ trợ) */}
            <YeuCauLienHe />
        </div>
    );
}

// Đã chờ bao lâu: "25 phút", "5 giờ", "2 ngày"
const daChoLH = (luc) => {
    const ph = Math.max(0, Math.floor((Date.now() - new Date(luc)) / 60000));
    return ph < 60 ? `${Math.max(1, ph)} phút` : ph < 1440 ? `${Math.floor(ph / 60)} giờ` : `${Math.floor(ph / 1440)} ngày`;
};

// Bảng yêu cầu liên hệ: mới nhất trước; mỗi dòng: mã, khách (tên + SĐT bấm gọi + email), dịch vụ, mẫu muốn hỏi, ghi chú, thời gian,
// trạng thái (Mới / Đã liên hệ – bấm để đổi), nút xóa. Tab lọc: Tất cả / Chưa liên hệ
function YeuCauLienHe() {
    const [ds, setDs] = useState(docLienHe);
    useDongBo(KHOA_LIEN_HE, SU_KIEN_LIEN_HE, () => setDs(docLienHe()));
    const [loc, setLoc] = useState('moi');
    const soMoi = ds.filter((x) => x.trangThai !== 'da-lien-he').length;
    // Tìm theo mã, tên, SĐT, email, dịch vụ, mẫu, ghi chú (không phân biệt dấu); 10 dòng / trang; bấm 1 dòng mở khung chi tiết
    const [tim, setTim] = useState('');
    const [trang, setTrang] = useState(1);
    const [xem, setXem] = useState(null);
    const boDauTV = (v) => String(v ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
    const tu = boDauTV(tim.trim());
    // Mới nhất trước, nhưng yêu cầu GẤP (khách đã mua mà gặp lỗi) luôn lên đầu
    const loc1 = [...ds].reverse().filter((x) => loc === 'tat' || x.trangThai !== 'da-lien-he').sort((a, b) => laGapLienHe(b) - laGapLienHe(a));
    const timThay = tu ? loc1.filter((x) => boDauTV(`${x.ma} ${x.hoTen} ${x.sdt} ${x.email} ${x.dichVu} ${x.mau?.ten ?? ''} ${x.ghiChu}`).includes(tu)) : loc1;
    const SO_DONG = 10;
    const soTrang = Math.max(1, Math.ceil(timThay.length / SO_DONG));
    const trangHien = Math.min(trang, soTrang);
    const hien = timThay.slice((trangHien - 1) * SO_DONG, trangHien * SO_DONG);
    const dangXem = xem && ds.find((x) => x.ma === xem);
    // Số lần cùng 1 SĐT gửi → nhãn "gửi N lần" (dễ thấy spam)
    const soLanGui = ds.reduce((m, x) => ({ ...m, [x.sdt]: (m[x.sdt] ?? 0) + 1 }), {});
    // Mọi thao tác xóa đều hỏi lại bằng hộp xác nhận: canXoa = danh sách mã cần xóa
    const [canXoa, setCanXoa] = useState(null);
    const xacNhanXoa = () => {
        if (canXoa.length === 1) xoaLienHe(canXoa[0]);
        else xoaNhieuLienHe(canXoa);
        setCanXoa(null);
    };
    return (
        <section id="yeu-cau-lien-he" className={`min-w-0 scroll-mt-24 p-5 sm:p-6 ${THE}`}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                    Yêu cầu liên hệ
                    {soMoi > 0 && <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white">{soMoi} mới</span>}
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                <label className="relative">
                    <span className="sr-only">Tìm yêu cầu liên hệ</span>
                    <Icon d="M21 21l-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="search"
                        value={tim}
                        onChange={(e) => { setTim(e.target.value); setTrang(1); }}
                        placeholder="Tìm tên, SĐT, mã, dịch vụ..."
                        className="h-10 w-64 rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500"
                    />
                </label>
                <div className="flex gap-1 rounded-xl bg-slate-100 p-1 text-sm font-semibold">
                    {[['moi', 'Chưa liên hệ'], ['tat', 'Tất cả']].map(([id, ten]) => (
                        <button key={id} type="button" onClick={() => { setLoc(id); setTrang(1); }} aria-pressed={loc === id} className={`rounded-lg px-3 py-1.5 transition ${loc === id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
                            {ten}
                        </button>
                    ))}
                </div>
                </div>
            </div>
            {hien.length === 0 ? (
                <p className="py-10 text-center text-sm text-slate-400">{ds.length === 0 ? 'Chưa có yêu cầu liên hệ nào' : tu ? 'Không tìm thấy yêu cầu phù hợp' : 'Đã liên hệ hết các yêu cầu'}</p>
            ) : (
                // DANH SÁCH GỌN: mỗi yêu cầu 1 dòng = khách + nội dung ngắn + thời gian; bên phải các nút liên hệ nhanh (Zalo, gọi, email)
                // + đánh dấu đã liên hệ + xóa. Bấm vào dòng để xem đầy đủ
                <ul className="divide-y divide-slate-100">
                    {hien.map((x) => {
                        const xong = x.trangThai === 'da-lien-he';
                        const gap = laGapLienHe(x);
                        const sdtZalo = String(x.sdt).replace(/\D/g, '');
                        return (
                            <li
                                key={x.ma}
                                onClick={(e) => !e.target.closest('a, button') && setXem(x.ma)}
                                title="Bấm để xem đầy đủ"
                                className={`flex cursor-pointer items-center gap-4 rounded-xl px-3 py-3.5 transition hover:bg-slate-50 ${xong ? 'opacity-60' : ''}`}
                            >
                                <Avt ten={x.hoTen} />
                                <div className="min-w-0 flex-1">
                                    <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                        <span className="font-semibold text-slate-900">{x.hoTen}</span>
                                        {gap ? (
                                            // Cần xử lý trước: nhãn cam viền mảnh có icon cảnh báo (khách đã mua mà gặp lỗi)
                                            <span className="inline-flex items-center gap-1 rounded-full bg-orange-500/15 px-2 py-px text-[11px] font-bold text-orange-500 ring-1 ring-orange-500/40">
                                                <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden="true"><path d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" /></svg>
                                                Cần xử lý trước
                                            </span>
                                        ) : xong ? (
                                            <span className="rounded-full bg-emerald-100 px-2 py-px text-[11px] font-bold text-emerald-700">Đã liên hệ</span>
                                        ) : (
                                            <span className="rounded-full bg-amber-100 px-2 py-px text-[11px] font-bold text-amber-700">Mới</span>
                                        )}
                                        {soLanGui[x.sdt] > 1 && <span className="text-[11px] font-semibold text-amber-600">gửi {soLanGui[x.sdt]} lần</span>}
                                    </p>
                                    <p className="mt-0.5 truncate text-sm text-slate-600">
                                        <span className="font-semibold text-slate-700">{x.dichVu}</span>
                                        {x.ghiChu && <> · {x.ghiChu}</>}
                                    </p>
                                    <p className="mt-0.5 text-xs text-slate-400">
                                        {daChoLH(x.luc)} trước{x.mau && <> · Mẫu: {mauWeb.find((m) => m.id === x.mau.id)?.ten ?? x.mau.ten}</>}
                                    </p>
                                </div>
                                {/* Nút liên hệ nhanh */}
                                <div className="flex flex-none items-center gap-1.5">
                                    <a href={`https://zalo.me/${sdtZalo}`} target="_blank" rel="noreferrer" title={`Nhắn Zalo ${x.sdt}`} aria-label={`Nhắn Zalo cho ${x.hoTen}`} className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-slate-200 transition hover:scale-105">
                                        <img src={logoZalo} alt="" className="h-full w-full object-cover" />
                                    </a>
                                    <a href={`tel:${x.sdt}`} title={`Gọi ${x.sdt}`} aria-label={`Gọi cho ${x.hoTen}`} className="grid h-10 w-10 place-items-center rounded-full bg-emerald-500 text-white shadow-sm transition hover:scale-105 hover:bg-emerald-600">
                                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" /></svg>
                                    </a>
                                    {x.email ? (
                                        <a href={`mailto:${x.email}`} title={`Email ${x.email}`} aria-label={`Gửi email cho ${x.hoTen}`} className="grid h-10 w-10 place-items-center rounded-full bg-blue-600 text-white shadow-sm transition hover:scale-105 hover:bg-blue-500">
                                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" /><path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" /></svg>
                                        </a>
                                    ) : (
                                        <span className="h-10 w-10" aria-hidden="true" />
                                    )}
                                    <span className="mx-1 h-6 w-px bg-slate-200" aria-hidden="true" />
                                    <button
                                        type="button"
                                        onClick={() => doiTrangThaiLienHe(x.ma, xong ? 'moi' : 'da-lien-he')}
                                        title={xong ? 'Đánh dấu lại là chưa liên hệ' : 'Đánh dấu đã liên hệ'}
                                        aria-label={xong ? `Đánh dấu ${x.ma} chưa liên hệ` : `Đánh dấu ${x.ma} đã liên hệ`}
                                        className={`grid h-10 w-10 place-items-center rounded-full transition ${xong ? 'bg-emerald-500 text-white' : 'text-slate-400 ring-1 ring-slate-300 hover:text-emerald-500 hover:ring-emerald-400'}`}
                                    >
                                        <Icon d="M5 12l5 5L20 7" className="h-5 w-5" />
                                    </button>
                                    <button type="button" onClick={() => setCanXoa([x.ma])} title="Xóa yêu cầu" aria-label={`Xóa yêu cầu ${x.ma}`} className="grid h-10 w-10 place-items-center rounded-full text-slate-400 transition hover:bg-red-500/10 hover:text-red-500">
                                        <Icon d="M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3" className="h-[18px] w-[18px]" />
                                    </button>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}
            {/* Phân trang: 10 dòng / trang */}
            {timThay.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                    <p className="text-slate-500">
                        {(trangHien - 1) * SO_DONG + 1}–{Math.min(trangHien * SO_DONG, timThay.length)} / {timThay.length} yêu cầu
                    </p>
                    {soTrang > 1 && (
                        <div className="flex items-center gap-1">
                            <button type="button" onClick={() => setTrang(trangHien - 1)} disabled={trangHien === 1} aria-label="Trang trước" className="rounded-lg px-2.5 py-1.5 font-semibold text-slate-600 transition hover:bg-slate-100 disabled:opacity-30">‹</button>
                            {Array.from({ length: soTrang }, (_, i) => i + 1).map((so) => (
                                <button
                                    key={so}
                                    type="button"
                                    onClick={() => setTrang(so)}
                                    aria-current={so === trangHien ? 'page' : undefined}
                                    className={`h-8 min-w-8 rounded-lg px-2 font-bold transition ${so === trangHien ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
                                >
                                    {so}
                                </button>
                            ))}
                            <button type="button" onClick={() => setTrang(trangHien + 1)} disabled={trangHien === soTrang} aria-label="Trang sau" className="rounded-lg px-2.5 py-1.5 font-semibold text-slate-600 transition hover:bg-slate-100 disabled:opacity-30">›</button>
                        </div>
                    )}
                </div>
            )}

            {canXoa && (
                <HopXacNhan
                    nguyHiem
                    tieuDe={canXoa.length > 1 ? `Xóa ${canXoa.length} yêu cầu?` : `Xóa yêu cầu ${canXoa[0]}?`}
                    noiDung={canXoa.length > 1 ? 'Các yêu cầu đã chọn sẽ bị xóa khỏi danh sách và không khôi phục được.' : 'Yêu cầu liên hệ này sẽ bị xóa khỏi danh sách và không khôi phục được.'}
                    nutXacNhan="Xóa"
                    onXacNhan={xacNhanXoa}
                    onHuy={() => setCanXoa(null)}
                />
            )}

            {/* KHUNG CHI TIẾT: bấm 1 dòng → hiện đầy đủ thông tin (ghi chú dài không bị cắt) + gọi / email / đánh dấu / xóa */}
            {dangXem && (
                <div className="fixed inset-0 z-80 flex items-center justify-center bg-slate-900/60 p-4" onMouseDown={(e) => e.target === e.currentTarget && setXem(null)} role="dialog" aria-modal="true" aria-label={`Yêu cầu ${dangXem.ma}`}>
                    {/* Theo giao diện sáng / tối của trang quản trị (màu dùng class, chế độ tối tự đổi) */}
                    <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white text-slate-800 shadow-2xl">
                        <div className="flex items-center gap-3 px-5 py-4" style={{ background: '#0b1f4d', color: '#fff' }}>
                            <Avt ten={dangXem.hoTen} />
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-base font-bold">{dangXem.hoTen}</p>
                                <p className="text-xs" style={{ opacity: 0.75 }}>{dangXem.ma} · {new Date(dangXem.luc).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' })}</p>
                            </div>
                            <button type="button" onClick={() => setXem(null)} aria-label="Đóng" className="rounded-full p-1.5 transition hover:bg-white/15">
                                <Icon d="M6 6l12 12M18 6 6 18" className="h-5 w-5" />
                            </button>
                        </div>
                        <dl className="space-y-3 px-5 py-5 text-sm">
                            {[
                                ['Số điện thoại', <a key="s" href={`tel:${dangXem.sdt}`} className="font-semibold text-blue-600 hover:underline">{dangXem.sdt}{soLanGui[dangXem.sdt] > 1 ? ` · gửi ${soLanGui[dangXem.sdt]} lần` : ''}</a>],
                                 ['Email', dangXem.email ? <a key="e" href={`mailto:${dangXem.email}`} className="text-blue-600 hover:underline">{dangXem.email}</a> : '—'],
                                ['Dịch vụ', dangXem.dichVu || '—'],
                                ['Mẫu quan tâm', dangXem.mau ? <Link key="m" to={`/mau-website/${dangXem.mau.id}`} target="_blank" className="font-semibold text-emerald-700 hover:underline">{mauWeb.find((m) => m.id === dangXem.mau.id)?.ten ?? dangXem.mau.ten} ↗</Link> : '—'],
                            ].map(([nhan, gt]) => (
                                <div key={nhan} className="grid grid-cols-[7.5rem_1fr] gap-3">
                                    <dt className="text-slate-500">{nhan}</dt>
                                    <dd className="min-w-0 break-words font-medium text-slate-800">{gt === '—' ? <span className="text-slate-400">Không có</span> : gt}</dd>
                                </div>
                            ))}
                            <div>
                                <dt className="mb-1.5 text-slate-500">Ghi chú</dt>
                                <dd className="max-h-60 overflow-y-auto whitespace-pre-line break-words rounded-xl border border-slate-200 bg-slate-100 p-3 leading-relaxed text-slate-800">{dangXem.ghiChu || '—'}</dd>
                            </div>
                        </dl>
                        <div className="flex flex-wrap items-center gap-2 px-5 pb-5">
                            <a href={`tel:${dangXem.sdt}`} className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-500">Gọi khách</a>
                            {dangXem.email && <a href={`mailto:${dangXem.email}`} className="rounded-xl bg-slate-200 px-4 py-2 text-sm font-bold text-slate-900 transition hover:bg-slate-300">Gửi email</a>}
                            <button
                                type="button"
                                onClick={() => doiTrangThaiLienHe(dangXem.ma, dangXem.trangThai === 'da-lien-he' ? 'moi' : 'da-lien-he')}
                                className={`rounded-xl px-4 py-2 text-sm font-bold transition ${dangXem.trangThai === 'da-lien-he' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}
                            >
                                {dangXem.trangThai === 'da-lien-he' ? '✓ Đã liên hệ' : 'Đánh dấu đã liên hệ'}
                            </button>
                            <button type="button" onClick={() => { setCanXoa([dangXem.ma]); setXem(null); }} className="ml-auto rounded-xl px-3 py-2 text-sm font-bold text-red-500 transition hover:bg-red-500/10">Xóa</button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default TongQuanQuanTri;
