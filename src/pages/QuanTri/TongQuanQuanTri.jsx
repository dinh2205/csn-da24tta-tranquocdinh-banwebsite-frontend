import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { layDonHang, layKhachHang, layThongKeMau, tinhThongKe } from '../../data/quantri/thongKe';
import { dinhDangGia, dinhDangNgay } from '../../utils/chuyenDoi';
import { KHOA_YEU_CAU, SU_KIEN_DOI, daXong, docYeuCau, tinhDoanhThuDichVu } from '../../utils/hotro/yeuCauDichVu';
import { useDongBo } from '../../utils/hooks/useDongBo';
import { KHOA_PHIEU, SU_KIEN_DOI_PHIEU, chuaTraLoi, docPhieu } from '../../utils/hotro/phieuHoTro';
import { KHOA_LIEN_HE, SU_KIEN_LIEN_HE, docLienHe, doiTrangThaiLienHe, laGapLienHe, xoaLienHe, xoaNhieuLienHe } from '../../utils/hotro/lienHe';
import { anhKhachMau } from '../../data/quantri/khachMau';
import logoZalo from '../../assets/ho-tro/logo-zalo.svg';
import { docLuotXem, luotXemQuanTri } from '../../utils/khuyenmai/flashSale';
import mauWeb from '../../data/mau/mauWeb';
import { chuongTrinhNoiBat } from '../../utils/khuyenmai/chuongTrinhKM';
import { THE } from './mauQuanTri';
import HopXacNhan from '../../components/chung/HopXacNhan';
import BangXepHang3D from '../../components/quantri/BangXepHang3D';
import AnhKhach from '../../components/quantri/AnhKhach';
import ViecCanLam from '../../components/quantri/ViecCanLam';
import SucKhoeBanHang from '../../components/quantri/SucKhoeBanHang';

function Icon({ d, className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 24 24" className={`flex-none ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={d} />
        </svg>
    );
}

function YeuCauMoi() {
    const [ds, setDs] = useState(docYeuCau);
    useDongBo(KHOA_YEU_CAU, SU_KIEN_DOI, () => setDs(docYeuCau()));
    const moiNhat = [...ds].reverse().slice(0, 5);
    const tienDV = tinhDoanhThuDichVu(ds);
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
                            <AnhKhach email={y.emailTaiKhoan ?? y.email} ten={y.hoTen} />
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

const MAU_AVT = ['bg-emerald-500', 'bg-rose-500', 'bg-amber-500', 'bg-violet-500', 'bg-blue-500', 'bg-cyan-500', 'bg-indigo-500', 'bg-teal-500'];
function Avt({ ten = '' }) {
    const chu = ten.trim().split(/\s+/).pop()?.[0]?.toUpperCase() ?? '?';
    const mau = MAU_AVT[[...ten].reduce((t, c) => t + c.charCodeAt(0), 0) % MAU_AVT.length];
    return <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-full text-sm font-bold text-white ${mau}`} aria-hidden="true">{chu}</span>;
}

function XuHuong({ nay, truoc, sau, sang, nhanTruoc, dinhDang = (v) => v.toLocaleString('vi-VN') }) {
    const tang = nay >= truoc;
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

function TheNho({ icon, so, ten, to, children }) {
    return (
        <Link to={to} className={`group relative flex min-w-0 flex-col p-5 transition hover:-translate-y-0.5 ${THE}`}>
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
function TheMauHot({ thongKeMau }) {
    const xemThat = docLuotXem();
    const hot = thongKeMau
        .map((m) => ({ ...m, xem: luotXemQuanTri(m.mau, xemThat, m.luot) }))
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
    const canTraLoi = phieu.filter(chuaTraLoi);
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

const hai = (n) => String(n).padStart(2, '0');
const khoaNgay = (d) => `${d.getFullYear()}-${hai(d.getMonth() + 1)}-${hai(d.getDate())}`;
const THU = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const gon = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(n % 1e6 ? 1 : 0).replace('.', ',')}tr` : n >= 1e3 ? `${Math.round(n / 1e3)}k` : String(n));
function BieuDoDoanhThu({ donDaTra }) {
    const nay = new Date();
    const [theo, setTheo] = useState('ngay');
    const dauTuan = new Date(nay.getFullYear(), nay.getMonth(), nay.getDate() - ((nay.getDay() + 6) % 7));
    const [chiSo, setChiSo] = useState('tien');
    const [thangChon, setThangChon] = useState(khoaNgay(nay).slice(0, 7));
    const [namChon, setNamChon] = useState(nay.getFullYear());
    const [diemChon, setDiemChon] = useState(null);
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
    const dangChon = diemChon;
    const tongTruoc = (() => {
        if (theo === 'nam') return tinh((x) => x.ngay.slice(0, 4) === String(namChon - 1)).tien;
        if (theo === 'thang') {
            const [y, m] = thangChon.split('-').map(Number);
            const truoc = m === 1 ? `${y - 1}-12` : `${y}-${hai(m - 1)}`;
            return tinh((x) => x.ngay.slice(0, 7) === truoc).tien;
        }
        const tu = khoaNgay(new Date(dauTuan.getFullYear(), dauTuan.getMonth(), dauTuan.getDate() - 7));
        const den = khoaNgay(new Date(dauTuan.getFullYear(), dauTuan.getMonth(), dauTuan.getDate() - 1));
        return tinh((x) => x.ngay.slice(0, 10) >= tu && x.ngay.slice(0, 10) <= den).tien;
    })();
    const tenTruoc = theo === 'nam' ? 'năm trước' : theo === 'thang' ? 'tháng trước' : 'tuần trước';
    const o = 'h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-slate-800 outline-none focus:border-blue-500';
    const nutCap = (dang) => `whitespace-nowrap rounded-md px-3 py-1.5 transition ${dang ? 'bg-white text-slate-900 shadow' : 'text-slate-500 hover:text-slate-900'}`;

    return (
        <section className={`flex min-w-0 flex-1 flex-col p-5 sm:p-6 ${THE}`}>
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

            <div className="mt-10 flex min-h-60 flex-1 gap-3">
                <div className="mb-6 flex w-10 flex-none flex-col justify-between text-right text-[11px] text-slate-400">
                    {[4, 3, 2, 1, 0].map((k) => (
                        <span key={k} className="-translate-y-1/2 leading-none first:translate-y-0 last:translate-y-0">
                            {chiSo === 'tien' ? gon(buoc * k) : buoc * k}
                        </span>
                    ))}
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                    <div key={`${theo}${thangChon}${namChon}${chiSo}`} className="relative flex-1" onMouseLeave={() => setDiemChon(null)}>
                        {[0, 1, 2, 3, 4].map((k) => (
                            <span key={k} className="absolute inset-x-0 border-t border-slate-100" style={{ top: `${k * 25}%` }} aria-hidden="true" />
                        ))}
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
    const { hash } = useLocation();
    useEffect(() => {
        if (!hash) return;
        const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
        return () => clearTimeout(t);
    }, [hash]);
    const { donHang, donChoXacNhan } = useDonHang();
    const homNay = tinhThongKe(1, donHang);
    const haiNgay = tinhThongKe(2, donHang);
    const homQua = { doanhThu: haiNgay.doanhThu - homNay.doanhThu, soDon: haiNgay.soDon - homNay.soDon };
    const tuan = tinhThongKe(7, donHang);
    const donDaTra = layDonHang(donHang, taiKhoan);
    const donMoi = [
        ...donChoXacNhan.map((d) => ({ ...d, choXacNhan: true, tenKhach: d.nguoiMua?.hoTen ?? d.email, tong: d.items.reduce((t, it) => t + it.gia, 0) - (d.giamGia ?? 0) })),
        ...donDaTra,
    ]
        .sort((x, y) => String(y.ngay).localeCompare(String(x.ngay)))
        .slice(0, 6);
    const thongKeMau = layThongKeMau(donHang, taiKhoan);
    const soKhach = layKhachHang(donHang, taiKhoan).length;
    const ctNoiBat = chuongTrinhNoiBat(mauWeb);
    const conLai = (ct) => {
        const ms = Math.max(0, (ct.trangThai === 'sap-dien-ra' ? ct.batDau : ct.ketThuc) - Date.now());
        const ngay = Math.floor(ms / 86400000);
        const gio = Math.floor(ms / 3600000) % 24;
        return `${ct.trangThai === 'sap-dien-ra' ? 'bắt đầu sau' : 'còn'} ${ngay ? `${ngay} ngày ` : ''}${gio} giờ`;
    };

    const hieuQuaKM = (() => {
        if (!ctNoiBat || ctNoiBat.trangThai === 'sap-dien-ra') return null;
        const idCT = new Set(ctNoiBat.dsMau.map((m) => m.id));
        const trongKy = donDaTra.filter((d) => {
            if (d.quaTang) return false;
            const t = new Date(d.lucDat ?? d.ngay).getTime();
            return t >= ctNoiBat.batDau && t <= ctNoiBat.ketThuc;
        });
        const coMau = trongKy.filter((d) => d.items.some((it) => idCT.has(it.id)));
        return {
            soDon: coMau.length,
            doanhThu: coMau.reduce((t, d) => t + d.items.filter((it) => idCT.has(it.id)).reduce((s, it) => s + it.thu, 0), 0),
            dungMa: trongKy.filter((d) => d.maGiam || d.giamGia > 0).length,
        };
    })();

    return (
        <div className="mx-auto max-w-7xl space-y-5">
            <h1 className="sr-only">Tổng quan</h1>
            <ViecCanLam donChoXacNhan={donChoXacNhan} />

            <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
                <div className="flex min-w-0 flex-col gap-5">
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        <TheNho to="/admin/don-hang" icon="M3 7h18v12H3zM3 7l2-3h14l2 3M16 13h2" so={dinhDangGia(homNay.doanhThu)} ten="Doanh thu hôm nay">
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
                    <BieuDoDoanhThu donDaTra={donDaTra.filter((d) => !d.quaTang)} />
                </div>
                <div className="flex min-h-[36rem] flex-col gap-5 xl:min-h-0">
                    <Link to="/admin/khuyen-mai" className={`group flex flex-1 flex-col items-center justify-center p-5 text-center ${THE}`}>
                        <Icon d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8ZM7.5 7.5h.01" className="h-9 w-9 text-slate-400" />
                        <p className="mt-3 text-xl font-extrabold leading-snug text-slate-900">{ctNoiBat ? ctNoiBat.ten : 'Chưa có khuyến mãi'}</p>
                        {ctNoiBat && <p className="mt-1 text-sm text-slate-500">Giảm đến {ctNoiBat.giam} · {conLai(ctNoiBat)}</p>}
                        {hieuQuaKM && (
                            <span className="mt-3 grid w-full grid-cols-[1fr_2.2fr_1fr] divide-x divide-slate-200 rounded-xl bg-slate-50 py-2 text-center">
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

            <SucKhoeBanHang donDaTra={donDaTra} thongKeMau={thongKeMau} />

            <BangXepHang3D thongKeMau={thongKeMau} />

            <YeuCauMoi />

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

            <YeuCauLienHe />
        </div>
    );
}

const daChoLH = (luc) => {
    const ph = Math.max(0, Math.floor((Date.now() - new Date(luc)) / 60000));
    return ph < 60 ? `${Math.max(1, ph)} phút` : ph < 1440 ? `${Math.floor(ph / 60)} giờ` : `${Math.floor(ph / 1440)} ngày`;
};

function YeuCauLienHe() {
    const [ds, setDs] = useState(docLienHe);
    useDongBo(KHOA_LIEN_HE, SU_KIEN_LIEN_HE, () => setDs(docLienHe()));
    const [loc, setLoc] = useState('moi');
    const soMoi = ds.filter((x) => x.trangThai !== 'da-lien-he').length;
    const [tim, setTim] = useState('');
    const [trang, setTrang] = useState(1);
    const [xem, setXem] = useState(null);
    const boDauTV = (v) => String(v ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
    const tu = boDauTV(tim.trim());
    const loc1 = [...ds].reverse().filter((x) => loc === 'tat' || x.trangThai !== 'da-lien-he').sort((a, b) => laGapLienHe(b) - laGapLienHe(a));
    const timThay = tu ? loc1.filter((x) => boDauTV(`${x.ma} ${x.hoTen} ${x.sdt} ${x.email} ${x.dichVu} ${x.mau?.ten ?? ''} ${x.ghiChu}`).includes(tu)) : loc1;
    const SO_DONG = 10;
    const soTrang = Math.max(1, Math.ceil(timThay.length / SO_DONG));
    const trangHien = Math.min(trang, soTrang);
    const hien = timThay.slice((trangHien - 1) * SO_DONG, trangHien * SO_DONG);
    const dangXem = xem && ds.find((x) => x.ma === xem);
    const soLanGui = ds.reduce((m, x) => ({ ...m, [x.sdt]: (m[x.sdt] ?? 0) + 1 }), {});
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

            {dangXem && (
                <div className="fixed inset-0 z-80 flex items-center justify-center bg-slate-900/60 p-4" onMouseDown={(e) => e.target === e.currentTarget && setXem(null)} role="dialog" aria-modal="true" aria-label={`Yêu cầu ${dangXem.ma}`}>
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
