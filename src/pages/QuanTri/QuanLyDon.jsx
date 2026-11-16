import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnhChuCai, OThongKe, PhanTrangGon, TabLoc } from '../../components/quantri/BoKhungDanhSach';
import { useDonHang } from '../../context/DonHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { layDonHang } from '../../data/thongKe';
import { boDau, dinhDangGia, dinhDangNgay } from '../../utils/chuyenDoi';
import HopXacNhan from '../../components/chung/HopXacNhan';
import { noiDungCK } from '../../data/thanhToan';
import { O_NHAP, THE } from './mauQuanTri';

// Quản trị – Đơn hàng (/admin/don-hang): 4 ô số liệu, bảng mọi đơn (thật + mẫu) có tab trạng thái
// (Chờ xác nhận / Đã thanh toán / Đã hủy), tìm theo mã đơn / khách / mẫu, lọc thời gian, xuất CSV.
// Bấm 1 dòng xem chi tiết; đơn chờ xác nhận thì chốt "Đã nhận tiền" hoặc "Hủy đơn" ngay trong hộp chi tiết.

// Hộp chi tiết 1 đơn. Bấm ra ngoài hoặc Esc để đóng
function ChiTietDon({ don, tt, onDong, onNhanTien, onHuy }) {
    const [hoi, setHoi] = useState(null); // 'nhan' | 'huy'
    useEffect(() => {
        const nhanPhim = (e) => e.key === 'Escape' && onDong();
        document.addEventListener('keydown', nhanPhim);
        return () => document.removeEventListener('keydown', nhanPhim);
    }, [onDong]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" onMouseDown={(e) => e.target === e.currentTarget && onDong()}>
            <div role="dialog" aria-modal="true" aria-labelledby="tieu-de-don" className="tb-truot flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
                {/* Đầu hộp: mã đơn + ngày + trạng thái */}
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5">
                    <div>
                        <h2 id="tieu-de-don" className="text-xl font-extrabold tracking-tight text-slate-900">
                            Đơn #{don.ma}
                        </h2>
                        <p className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-slate-500">
                            Ngày {dinhDangNgay(don.ngay)}
                            <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${tt.mau}`}>{tt.ten}</span>
                        </p>
                    </div>
                    <button type="button" onClick={onDong} aria-label="Đóng" className="flex h-9 w-9 flex-none items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                            <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                    </button>
                </div>

                <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
                    {/* Khách hàng */}
                    <section>
                        <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Khách hàng</h3>
                        <dl className="divide-y divide-slate-100 rounded-xl bg-slate-50 px-4 text-sm">
                            {[
                                ['Họ tên', don.tenKhach, 'font-semibold text-slate-900'],
                                ['Email', don.email, 'text-slate-700'],
                                ['Số điện thoại', don.nguoiMua?.sdt, 'text-slate-700'],
                                ['Ghi chú', don.nguoiMua?.ghiChu, 'text-slate-700'],
                            ]
                                .filter(([, gt]) => gt)
                                .map(([nhan, gt, kieu]) => (
                                    <div key={nhan} className="flex items-baseline justify-between gap-4 py-2.5">
                                        <dt className="flex-none text-slate-500">{nhan}</dt>
                                        <dd className={`min-w-0 break-words text-right ${kieu}`}>{gt}</dd>
                                    </div>
                                ))}
                        </dl>
                    </section>

                    {/* Mẫu đã mua */}
                    <section>
                        <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Mẫu website ({don.items.length})</h3>
                        <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 text-sm">
                            {don.items.map((it) => (
                                <li key={it.id} className="flex items-center justify-between gap-4 px-4 py-3">
                                    <span className="min-w-0 leading-snug text-slate-800">{it.ten}</span>
                                    <span className="so-tien flex-none whitespace-nowrap font-semibold text-red-600">{dinhDangGia(it.gia)}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Tiền */}
                    <dl className="space-y-2 text-sm">
                        <div className="flex justify-between gap-4">
                            <dt className="text-slate-500">Tạm tính</dt>
                            <dd className="whitespace-nowrap text-slate-800">{dinhDangGia(don.tamTinh)}</dd>
                        </div>
                        {don.maGiam && (
                            <div className="flex justify-between gap-4">
                                <dt className="text-slate-500">Giảm giá ({don.maGiam})</dt>
                                <dd className="whitespace-nowrap text-emerald-600">−{dinhDangGia(don.giamGia)}</dd>
                            </div>
                        )}
                        <div className="flex items-center justify-between gap-4 border-t border-dashed border-slate-200 pt-3">
                            <dt className="font-bold text-slate-900">Tổng thanh toán</dt>
                            <dd className="so-tien whitespace-nowrap text-xl font-extrabold text-red-600">{dinhDangGia(don.tong)}</dd>
                        </div>
                    </dl>

                    {onNhanTien && (
                        <p className="flex gap-2.5 rounded-xl bg-amber-50 px-4 py-3 text-[13px] leading-relaxed text-amber-800 ring-1 ring-amber-100">
                            <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 flex-none" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <circle cx="12" cy="12" r="9" />
                                <path d="M12 8v5M12 16.5h.01" />
                            </svg>
                            <span>
                                Mở app ngân hàng kiểm tra tiền về đúng số tiền và nội dung <b className="font-bold">{noiDungCK(don.ma)}</b>, rồi bấm "Đã nhận tiền" để chốt đơn.
                            </span>
                        </p>
                    )}
                </div>

                {/* Chân hộp: nút chốt đơn */}
                {onNhanTien && (
                    <div className="flex gap-3 border-t border-slate-100 bg-slate-50/60 px-6 py-4">
                        <button type="button" onClick={() => setHoi('huy')} className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700">
                            Hủy đơn
                        </button>
                        <button type="button" onClick={() => setHoi('nhan')} className="flex-1 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-white shadow-[0_8px_18px_-8px_rgb(16_185_129/0.7)] transition hover:bg-emerald-600">
                            Đã nhận tiền
                        </button>
                    </div>
                )}
            </div>
            {hoi && (
                <HopXacNhan
                    tieuDe={hoi === 'nhan' ? `Xác nhận đã nhận tiền đơn #${don.ma}?` : `Hủy đơn #${don.ma}?`}
                    noiDung={hoi === 'nhan' ? `Đơn chuyển sang "Đã thanh toán", tính vào doanh thu và khách tải được mã nguồn (${dinhDangGia(don.tong)}).` : 'Dùng khi không thấy tiền về. Khách sẽ không tải được mẫu của đơn này.'}
                    nutXacNhan={hoi === 'nhan' ? 'Đã nhận tiền' : 'Hủy đơn'}
                    nguyHiem={hoi === 'huy'}
                    onXacNhan={() => {
                        (hoi === 'nhan' ? onNhanTien : onHuy)();
                        setHoi(null);
                    }}
                    onHuy={() => setHoi(null)}
                />
            )}
        </div>
    );
}

// KẾT NỐI ĐƠN HÀNG THẬT: nhập 1 lần khóa quản trị (giống biến ADMIN_API_KEY trên Vercel) để lấy đơn của mọi khách từ máy chủ.
// Khóa lưu trên máy admin; nhập sai / đổi khóa thì nhập lại
const BAO_KET_NOI = {
    ok: ['bg-emerald-400', 'Đã kết nối đơn hàng thật'],
    'dang-tai': ['bg-amber-400 animate-pulse', 'Đang tải đơn từ máy chủ...'],
    'sai-khoa': ['bg-red-500', 'Sai khóa quản trị, nhập lại giúp mình'],
    loi: ['bg-red-500', 'Chưa kết nối được máy chủ (chưa cài kho lưu trữ hoặc đang chạy thử trên máy)'],
};
// mo / setMo do trang Đơn hàng giữ: khung nhập khóa chỉ hiện khi bấm nút "Kết nối máy chủ" ở hàng tiêu đề
function KetNoiMayChu({ mo, setMo }) {
    const { ketNoi, khoaQT, datKhoaQuanTri } = useDonHang();
    const [chu, setChu] = useState('');
    const [cham, bao] = BAO_KET_NOI[ketNoi.trangThai] ?? [];

    if (!khoaQT && !mo) return null;
    if (khoaQT && !mo && ketNoi.trangThai !== 'sai-khoa')
        return (
            <div className={`flex flex-wrap items-center gap-3 px-5 py-3 text-sm ${THE}`}>
                <span className={`h-2.5 w-2.5 rounded-full ${cham}`} aria-hidden="true" />
                <span className="text-slate-600">
                    {bao}
                    {ketNoi.trangThai === 'ok' && <span className="text-slate-500"> · {ketNoi.soDon} đơn từ khách, tự làm mới mỗi 20 giây</span>}
                </span>
                <button type="button" onClick={() => setMo(true)} className="ml-auto text-xs font-semibold text-blue-700 hover:text-blue-700">
                    Đổi khóa
                </button>
            </div>
        );

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                if (!chu.trim()) return;
                datKhoaQuanTri(chu);
                setChu('');
                setMo(false);
            }}
            className={`p-5 ${THE}`}
        >
            <h2 className="font-bold text-slate-900">Kết nối đơn hàng thật</h2>
            <p className="mt-1 text-sm text-slate-500">
                {ketNoi.trangThai === 'sai-khoa' ? bao : 'Nhập khóa quản trị (giá trị biến ADMIN_API_KEY bạn đặt trên Vercel) để xem đơn khách mua ở mọi máy.'}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
                <input type="password" value={chu} onChange={(e) => setChu(e.target.value)} placeholder="Khóa quản trị" autoComplete="off" className={`min-w-0 flex-1 ${O_NHAP}`} />
                <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-500">
                    Kết nối
                </button>
                {(
                    <button type="button" onClick={() => setMo(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">
                        Hủy
                    </button>
                )}
            </div>
        </form>
    );
}

// Trạng thái đơn: nhãn + màu viên nhãn
const TT_DON = {
    'cho-xac-nhan': { ten: 'Chờ xác nhận', mau: 'bg-amber-100 text-amber-700' },
    'da-thanh-toan': { ten: 'Đã thanh toán', mau: 'bg-emerald-100 text-emerald-700' },
    'da-huy': { ten: 'Đã hủy', mau: 'bg-rose-100 text-rose-700' },
};
const ttDon = (d) => (d.trangThai === 'cho-xac-nhan' || d.trangThai === 'da-huy' ? d.trangThai : 'da-thanh-toan');

const THOI_GIAN = [
    { id: 'tat', ten: 'Mọi thời gian' },
    { id: '1', ten: 'Hôm nay' },
    { id: '7', ten: '7 ngày qua' },
    { id: '30', ten: '30 ngày qua' },
    { id: 'thang', ten: 'Tháng này' },
];
const hai = (n) => String(n).padStart(2, '0');
const khoaNgay = (d) => `${d.getFullYear()}-${hai(d.getMonth() + 1)}-${hai(d.getDate())}`;
function trongKy(ngay, ky) {
    if (ky === 'tat') return true;
    const nay = new Date();
    if (ky === 'thang') return ngay.slice(0, 7) === khoaNgay(nay).slice(0, 7);
    const tu = new Date(nay.getFullYear(), nay.getMonth(), nay.getDate() - Number(ky) + 1);
    return ngay.slice(0, 10) >= khoaNgay(tu);
}
// "11:30 · 13/11/2026" khi có giờ đặt, không thì chỉ ngày
const thoiGianDon = (d) => {
    const luc = d.lucDat || d.ngayXacNhan;
    if (!luc) return dinhDangNgay(d.ngay);
    const t = new Date(luc);
    return `${hai(t.getHours())}:${hai(t.getMinutes())} · ${dinhDangNgay(d.ngay)}`;
};

// Xuất danh sách đang lọc ra tệp CSV (mở bằng Excel, có BOM để giữ dấu tiếng Việt)
function xuatCSV(ds) {
    const o = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const dong = [
        ['Mã đơn', 'Khách hàng', 'Email', 'Mẫu website', 'Thời gian', 'Trạng thái', 'Mã giảm', 'Tổng tiền'],
        ...ds.map((d) => [d.ma, d.tenKhach, d.email, d.items.map((i) => i.ten).join(', '), thoiGianDon(d), TT_DON[ttDon(d)].ten, d.maGiam ?? '', d.tong]),
    ];
    const url = URL.createObjectURL(new Blob(['﻿' + dong.map((r) => r.map(o).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `don-hang-${khoaNgay(new Date())}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

const SO_DONG = 10;

function QuanLyDon() {
    const { taiKhoan } = useTaiKhoan();
    const { donHang, donChoXacNhan, donDaHuy, xacNhanDon, huyDon, khoaQT } = useDonHang();
    const [moKetNoi, setMoKetNoi] = useState(false); // khung nhập khóa quản trị (mở bằng nút "Kết nối máy chủ")
    const [thamSo] = useSearchParams();
    const timUrl = thamSo.get('tim') ?? '';
    const [tim, setTim] = useState(timUrl);
    useEffect(() => {
        if (timUrl) setTim(timUrl);
    }, [timUrl]);
    const [tab, setTab] = useState('');
    const [ky, setKy] = useState('tat');
    const [trang, setTrang] = useState(1);
    const [maXem, setMaXem] = useState(null);

    // Mọi đơn (đã thanh toán + chờ xác nhận + đã hủy + đơn mẫu), mới nhất trước
    const tatCa = layDonHang([...donHang, ...donChoXacNhan, ...donDaHuy], taiKhoan);
    const dem = (id) => tatCa.filter((d) => ttDon(d) === id).length;
    const daTra = tatCa.filter((d) => ttDon(d) === 'da-thanh-toan');

    const tu = boDau(tim.trim());
    const loc = tatCa
        .filter((d) => !tab || ttDon(d) === tab)
        .filter((d) => trongKy(d.ngay, ky))
        .filter((d) => !tu || boDau(`${d.ma} ${d.tenKhach} ${d.email} ${d.items.map((i) => i.ten).join(' ')}`).includes(tu));
    const soTrang = Math.max(1, Math.ceil(loc.length / SO_DONG));
    const trangHien = Math.min(trang, soTrang);
    const hien = loc.slice((trangHien - 1) * SO_DONG, trangHien * SO_DONG);
    const doiLoc = (fn) => (v) => {
        fn(v);
        setTrang(1);
    };
    const dangXem = tatCa.find((d) => d.ma === maXem);

    return (
        <div className="mx-auto max-w-7xl space-y-5">
            {/* 1. TIÊU ĐỀ + XUẤT CSV */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-extrabold text-slate-900 sm:text-4xl">Đơn hàng</h1>
                <div className="flex flex-wrap items-center gap-2">
                {/* Chưa nhập khóa quản trị: nút nhỏ mở khung kết nối máy chủ (xem đơn khách mua ở mọi máy) */}
                {!khoaQT && (
                    <button type="button" onClick={() => setMoKetNoi(!moKetNoi)} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 shadow-sm transition hover:border-blue-300 hover:text-blue-700">
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 7a4 4 0 1 1-3.5 6H8v3H5v-3H3v-3h8.5A4 4 0 0 1 15 7ZM15 11h.01" /></svg>
                        Kết nối máy chủ
                    </button>
                )}
                <button type="button" onClick={() => xuatCSV(loc)} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 shadow-sm transition hover:border-blue-300 hover:text-blue-700">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                    </svg>
                    Xuất CSV
                </button>
                </div>
            </div>

            {/* 2. 4 Ô SỐ LIỆU */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <OThongKe ten="Tổng đơn" so={tatCa.length} phu="Tất cả trạng thái" mauVach="bg-blue-500" />
                <OThongKe ten="Chờ xác nhận" so={dem('cho-xac-nhan')} phu="Cần kiểm tra tiền về" mauSo="text-amber-500" mauVach="bg-amber-400" />
                <OThongKe ten="Đã thanh toán" so={daTra.length} phu="Đơn thành công" mauSo="text-emerald-600" mauVach="bg-emerald-500" />
                <OThongKe ten="Doanh thu" so={dinhDangGia(daTra.reduce((t, d) => t + d.tong, 0))} phu="Từ đơn đã thanh toán" mauSo="so-tien text-red-600" mauVach="bg-sky-500" />
            </div>

            <KetNoiMayChu mo={moKetNoi} setMo={setMoKetNoi} />

            {/* 3. BẢNG ĐƠN: tab trạng thái, ô tìm, chọn thời gian */}
            <section className={`min-w-0 ${THE}`}>
                <div className="flex flex-col gap-3 p-5 sm:p-6 xl:flex-row xl:items-center xl:justify-between">
                    <TabLoc
                        nhan="Trạng thái đơn"
                        chon={tab}
                        onChon={doiLoc(setTab)}
                        ds={[
                            { id: '', ten: 'Tất cả', so: tatCa.length },
                            { id: 'cho-xac-nhan', ten: 'Chờ xác nhận', so: dem('cho-xac-nhan') },
                            { id: 'da-thanh-toan', ten: 'Đã thanh toán', so: daTra.length },
                            { id: 'da-huy', ten: 'Đã hủy', so: dem('da-huy') },
                        ]}
                    />
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <label className="relative block sm:w-72">
                            <span className="sr-only">Tìm đơn</span>
                            <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                                <circle cx="11" cy="11" r="7" />
                                <path d="m20 20-3.5-3.5" />
                            </svg>
                            <input type="search" value={tim} onChange={(e) => doiLoc(setTim)(e.target.value)} placeholder="Tìm mã đơn, tên khách..." className={`h-11 w-full pl-11 ${O_NHAP}`} />
                        </label>
                        <select value={ky} onChange={(e) => doiLoc(setKy)(e.target.value)} aria-label="Thời gian" className={`h-11 ${O_NHAP}`}>
                            {THOI_GIAN.map((t) => (
                                <option key={t.id} value={t.id}>
                                    {t.ten}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                                <th className="whitespace-nowrap px-5 py-3 sm:pl-6">Mã đơn</th>
                                <th className="whitespace-nowrap px-4 py-3">Khách hàng</th>
                                <th className="hidden whitespace-nowrap px-4 py-3 lg:table-cell">Mẫu website</th>
                                <th className="hidden whitespace-nowrap px-4 py-3 md:table-cell">Thời gian</th>
                                <th className="whitespace-nowrap px-4 py-3">Trạng thái</th>
                                <th className="whitespace-nowrap px-5 py-3 text-right sm:pr-6">Tổng tiền</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {hien.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-4 py-14 text-center text-slate-400">
                                        Không có đơn phù hợp.
                                    </td>
                                </tr>
                            ) : (
                                hien.map((d) => {
                                    const tt = TT_DON[ttDon(d)];
                                    return (
                                        <tr key={`${d.nguon}-${d.ma}`} onClick={() => setMaXem(d.ma)} className="cursor-pointer transition hover:bg-slate-50">
                                            <td className="whitespace-nowrap px-5 py-4 font-mono text-[13px] font-bold text-slate-900 sm:pl-6">{d.ma}</td>
                                            <td className="px-4 py-4">
                                                <span className="flex items-center gap-3">
                                                    <AnhChuCai ten={d.tenKhach} />
                                                    <span className="min-w-0">
                                                        <span className="block truncate font-semibold text-slate-900">{d.tenKhach}</span>
                                                        <span className="block truncate text-xs text-slate-500 lg:hidden">{d.items.map((i) => i.ten).join(', ')}</span>
                                                    </span>
                                                </span>
                                            </td>
                                            <td className="hidden max-w-[18rem] truncate px-4 py-4 text-slate-500 lg:table-cell">{d.items.map((i) => i.ten).join(', ')}</td>
                                            <td className="hidden whitespace-nowrap px-4 py-4 text-slate-500 md:table-cell">{thoiGianDon(d)}</td>
                                            <td className="px-4 py-4">
                                                <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${tt.mau}`}>{tt.ten}</span>
                                            </td>
                                            <td className="so-tien whitespace-nowrap px-5 py-4 text-right font-bold text-red-600 sm:pr-6">{dinhDangGia(d.tong)}</td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
                <PhanTrangGon trang={trangHien} soTrang={soTrang} tong={loc.length} soDong={SO_DONG} tenDuLieu="đơn" onDoi={setTrang} />
            </section>

            {dangXem && (
                <ChiTietDon
                    don={dangXem}
                    tt={TT_DON[ttDon(dangXem)]}
                    onDong={() => setMaXem(null)}
                    onNhanTien={ttDon(dangXem) === 'cho-xac-nhan' && dangXem.nguon === 'that' ? () => xacNhanDon(dangXem.ma) : null}
                    onHuy={ttDon(dangXem) === 'cho-xac-nhan' && dangXem.nguon === 'that' ? () => huyDon(dangXem.ma) : null}
                />
            )}
        </div>
    );
}

export default QuanLyDon;
