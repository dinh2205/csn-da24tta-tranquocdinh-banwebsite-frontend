import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import HopXacNhan from '../../components/chung/HopXacNhan';
import HopSuaMau from '../../components/quantri/HopSuaMau';
import { useDonHang } from '../../context/DonHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { tongHopDanhGia } from '../../data/chiTietMau';
import { loaiList, nganhList } from '../../data/danhmuc';
import { anMau, banLaiMau } from '../../data/quanLyMau';
import { layThongKeMau } from '../../data/thongKe';
import { dinhDangGia } from '../../utils/chuyenDoi';
import { laKhuyenMai, laMoi, phanTramGiam } from '../../utils/nhanMau';
import { O_NHAP, THE } from './mauQuanTri';
import { mauChuTheoLoai, mauNhanTheoLoai } from '../MauWeb/bannerDanhMuc';

// Màu từng loại website, giống trang bán hàng (thẻ Danh mục chính trang chủ, nhãn đơn hàng):
// Landing page tím · Giới thiệu xanh dương · Bán hàng cam · Tin tức đỏ · Portfolio xanh lá · Admin dashboard xanh chàm
const NEN_LOAI = {
    'landing-page': 'bg-[#4a1590]/90',
    'gioi-thieu': 'bg-[#0b4fc4]/90',
    'ban-hang': 'bg-[#c2410c]/90',
    'tin-tuc': 'bg-[#b3121d]/90',
    portfolio: 'bg-[#0f6b2c]/90',
    'admin-dashboard': 'bg-[#1c1a78]/90',
};
import { docLuotXem, tinhLuotXem } from '../../utils/flashSale';
import BannerQuanTri from '../../components/quantri/BannerQuanTri';

// Quản trị – Mẫu website (/admin/mau-website): lưới thẻ mẫu có ảnh bìa, lượt bán, đánh giá, giá; tìm tên, lọc theo loại, trạng thái, sắp xếp.
// Thêm / sửa mẫu bằng form (HopSuaMau). Nút "Ẩn" chỉ ẩn khỏi cửa hàng (không xóa), bán lại được (xem data/quanLyMau.js).
// Thay đổi hiện ngay ở trang bán hàng (mauWeb.js tự gộp thay đổi của quản trị).

// Sắp xếp danh sách mẫu (có cả chiều thấp nhất để tìm mẫu bán chậm, ít doanh số, đánh giá kém).
// 'tat': xem toàn bộ mẫu (mới nhất trước, có nút Xem thêm). Các kiểu còn lại là BẢNG XẾP HẠNG: chỉ hiện TOP 12,
// mỗi thẻ có số hạng (#1, #2...) + con số dùng để xếp (lượt bán / doanh số / sao / ngày tạo) để thấy rõ thứ tự giảm dần
const TOP = 12;
// Tiêu chí xếp hạng ("tat" = xem tất cả mẫu, không xếp hạng)
const TIEU_CHI = [['luot', 'Lượt bán'], ['doanhSo', 'Doanh số'], ['danhGia', 'Đánh giá'], ['moi', 'Mẫu mới'], ['tat', 'Không xếp']];
const TRANG_THAI = { 'dang-ban': 'Đang bán', 'da-an': 'Đã ẩn', tat: 'Tất cả trạng thái' };

// Thang màu dải hạng theo tiêu chí xếp (đậm → nhạt). soTrang: số hạng đầu dùng chữ trắng
const THANG_MAU = {
    doanhSo: { ds: ['#15803d', '#16a34a', '#1fae55', '#22c55e', '#3dd072', '#4ade80', '#6ee59a', '#86efac', '#a2f3c0', '#bbf7d0', '#cdf9dc', '#dcfce7'], soTrang: 5, dam: '#14532d', daySang: '#bbf7d0', dayDam: '#16a34a' },
    luot: { ds: ['#1d4ed8', '#2563eb', '#3270f0', '#3b82f6', '#4f8ff7', '#60a5fa', '#7ab4fb', '#93c5fd', '#a7d0fe', '#b9dafe', '#c9e2fe', '#dbeafe'], soTrang: 6, dam: '#1e3a8a', daySang: '#bfdbfe', dayDam: '#2563eb' },
    danhGia: { ds: ['#a16207', '#b47a06', '#c58a05', '#d69e0a', '#eab308', '#f5c518', '#facc15', '#fcd34d', '#fde047', '#fde68a', '#fef08a', '#fef3c7'], soTrang: 3, dam: '#422006', daySang: '#fef08a', dayDam: '#a16207' },
};

// Nền khung nổi bật: màu đặc + 2 ray dọc mờ cách mép 8px (giống thẻ trang Tổng quan)
const RAY = 'linear-gradient(to bottom, transparent 20%, rgb(255 255 255 / 0.28) 32%, rgb(255 255 255 / 0.28) 68%, transparent 80%)';
const nenKhung = (mau) => `${RAY} left 8px top 0 / 1px 100% no-repeat, ${RAY} right 8px top 0 / 1px 100% no-repeat, ${mau}`;

// Số tiền rút gọn cho tab nhỏ: 22,4tr · 950k · 1,2 tỷ
const rutGon = (v) => (v >= 1e9 ? `${(v / 1e9).toFixed(1).replace('.', ',')} tỷ` : v >= 1e6 ? `${(v / 1e6).toFixed(1).replace('.', ',')}tr` : v >= 1e3 ? `${Math.round(v / 1e3)}k` : `${v}đ`);

// Số thẻ hiện mỗi lần (bấm "Xem thêm" để hiện tiếp)
const SO_MOI_LAN = 12;

function Icon({ d, className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 24 24" className={`flex-none ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={d} />
        </svg>
    );
}

function QuanLyMau() {
    const { taiKhoan } = useTaiKhoan();
    const { donHang, danhGiaCuaMau } = useDonHang();
    const [loai, setLoai] = useState('');
    // Xếp theo: tiêu chí (luot / doanhSo / danhGia / moi, "tat" = không xếp hạng) + chiều (tang = thấp → cao) + số mẫu trong bảng (0 = tất cả)
    const [tieuChi, setTieuChi] = useState('luot');
    const [tang, setTang] = useState(false);
    const [soTop, setSoTop] = useState(TOP);
    const xep = tieuChi === 'tat' ? 'tat' : tieuChi === 'moi' ? (tang ? 'cu' : 'moi') : !tang ? tieuChi : { luot: 'luotIt', doanhSo: 'doanhSoIt', danhGia: 'danhGiaThap' }[tieuChi];
    const [trangThai, setTrangThai] = useState('dang-ban');
    // dangSua: mẫu đang mở form sửa ('moi' = thêm mẫu mới); canAn: mẫu chờ xác nhận ẩn
    const [dangSua, setDangSua] = useState(null);
    const [canAn, setCanAn] = useState(null);
    const [thongBao, setThongBao] = useState(null);
    // ?tim= trên URL (bấm kết quả ở ô tìm của thanh trên): điền sẵn vào ô tìm
    const [thamSo] = useSearchParams();
    const timUrl = thamSo.get('tim') ?? '';
    const [tuKhoa, setTuKhoa] = useState(timUrl);
    useEffect(() => {
        if (!timUrl) return;
        setTuKhoa(timUrl);
        setTrangThai('tat'); // tìm cả mẫu đang ẩn
        setLoai('');
    }, [timUrl]);
    const [soHien, setSoHien] = useState(SO_MOI_LAN);

    // Thông báo tự tắt sau 3 giây
    useEffect(() => {
        if (!thongBao) return;
        const t = setTimeout(() => setThongBao(null), 3000);
        return () => clearTimeout(t);
    }, [thongBao]);

    const xemThat = docLuotXem(); // lượt mở trang chi tiết thật (đếm trên trình duyệt)
    const danhGia = (mau) => tongHopDanhGia(mau, danhGiaCuaMau(mau.id));
    // Tính sẵn điểm sao + lượt xem mỗi mẫu. Lượt bán / doanh số = lượt bán có sẵn (luotBanCoSan, giống số trang bán hàng hiện) + đơn thật
    // Doanh số lượt có sẵn = lượt × giá bán đang hiện trên thẻ. Mẫu đang để giá THỬ thanh toán QR (1.000 đ) thì tính theo giá gốc,
    // không thì 74 lượt chỉ ra 74k (mâu thuẫn với lượt bán)
    const giaTinh = (mau) => (mau.gia < 10000 ? mau.giaGoc || mau.gia : mau.gia);
    const tatCa = layThongKeMau(donHang, taiKhoan, { caAn: true }).map((m) => ({ ...m, luot: (m.mau.luotBanCoSan ?? 0) + m.luot, doanhSo: (m.mau.luotBanCoSan ?? 0) * giaTinh(m.mau) + m.doanhSo, diem: danhGia(m.mau).diem, soDG: danhGia(m.mau).luot, xem: tinhLuotXem(m.mau, xemThat) }));
    // Bằng nhau ở tiêu chí chính thì xếp tiếp theo doanh số → sao → lượt xem (không bị lộn xộn khi nhiều mẫu cùng 0 lượt bán)
    const phu = (a, b) => b.doanhSo - a.doanhSo || b.diem - a.diem || b.xem - a.xem;
    const moiTruoc = (a, b) => b.mau.ngayTao.localeCompare(a.mau.ngayTao);
    const du = tatCa
        .filter((m) => (trangThai === 'tat' ? true : trangThai === 'da-an' ? m.mau.daAn : !m.mau.daAn))
        .filter((m) => !loai || m.mau.loai === loai)
        .sort(
            {
                tat: moiTruoc,
                luot: (a, b) => b.luot - a.luot || phu(a, b),
                luotIt: (a, b) => a.luot - b.luot || -phu(a, b),
                doanhSo: (a, b) => b.doanhSo - a.doanhSo || b.luot - a.luot || phu(a, b),
                doanhSoIt: (a, b) => a.doanhSo - b.doanhSo || a.luot - b.luot || -phu(a, b),
                moi: moiTruoc,
                cu: (a, b) => -moiTruoc(a, b),
                danhGia: (a, b) => b.diem - a.diem || b.soDG - a.soDG || phu(a, b),
                danhGiaThap: (a, b) => a.diem - b.diem || b.soDG - a.soDG || -phu(a, b),
            }[xep]
        );
    // Tìm theo tên, mô tả, lĩnh vực (không phân biệt dấu hoa / thường)
    const k = tuKhoa.trim().toLowerCase();
    const timThay = k ? du.filter((m) => `${m.mau.ten} ${m.mau.moTa} ${nganhList.find((n) => n.id === m.mau.nganh)?.ten ?? ''}`.toLowerCase().includes(k)) : du;
    // Bảng xếp hạng: chỉ lấy 12 mẫu đứng đầu
    const xepHang = xep !== 'tat';
    // Xếp theo đánh giá: mẫu CHƯA CÓ đánh giá (0 lượt) không đưa vào bảng (0.0 sao không có nghĩa là bị chấm thấp), đếm riêng
    const chuaDG = tieuChi === 'danhGia' ? timThay.filter((m) => !m.soDG).length : 0;
    const bang = tieuChi === 'danhGia' ? timThay.filter((m) => m.soDG) : timThay;
    // Giá trị dùng để xếp: bằng nhau thì ĐỒNG HẠNG (cùng số hạng, kiểu 1, 2, 2, 4)
    const giaTri = (m) => ({ luot: m.luot, doanhSo: m.doanhSo, danhGia: Math.round(m.diem * 10) * 1000 + m.soDG, moi: m.mau.ngayTao.slice(0, 10) })[tieuChi];
    const hang = [];
    bang.forEach((m, i) => hang.push(i && giaTri(m) === giaTri(bang[i - 1]) ? hang[i - 1] : i + 1));
    const soCungHang = (i) => bang.filter((m) => giaTri(m) === giaTri(bang[i])).length;
    const duLoc = xepHang && soTop ? bang.slice(0, soTop) : bang;
    // Mẫu cuối bảng còn đồng hạng với các mẫu bị cắt: báo để bấm xem hết
    const conDongHang = xepHang && soTop && bang.length > soTop ? bang.slice(soTop).filter((m) => giaTri(m) === giaTri(bang[soTop - 1])).length : 0;
    // Con số hiện trên thẻ theo kiểu xếp đang chọn
    const chiSo = (m) =>
        xep.startsWith('luot') ? `${m.luot} lượt bán`
        : xep.startsWith('doanhSo') ? dinhDangGia(m.doanhSo)
        : xep.startsWith('danhGia') ? `${m.diem.toFixed(1)} sao · ${m.soDG} lượt`
        : `Tạo ${m.mau.ngayTao.slice(0, 10).split('-').reverse().join('/')}`;
    // Con số phụ trên tab: xếp theo lượt bán thì kèm doanh số, xếp theo doanh số thì kèm lượt bán (người quản trị thấy cả 2 cùng lúc)
    const chiSoPhu = (m) => (tieuChi === 'luot' ? rutGon(m.doanhSo) : tieuChi === 'doanhSo' ? `${m.luot} lượt bán` : '');

    // KHU NỔI BẬT: trong các mẫu đang lọc (loại / trạng thái / ô tìm), mẫu doanh thu cao nhất và mẫu bán nhiều nhất + % đóng góp
    const tongDS = timThay.reduce((t, m) => t + m.doanhSo, 0);
    const tongLuot = timThay.reduce((t, m) => t + m.luot, 0);
    const dauDS = [...timThay].sort((a, b) => b.doanhSo - a.doanhSo || b.luot - a.luot)[0];
    const dauLuot = [...timThay].sort((a, b) => b.luot - a.luot || b.doanhSo - a.doanhSo)[0];
    // Đánh giá cao nhất: chỉ xét mẫu đã có đánh giá, bằng sao thì mẫu nhiều lượt đánh giá hơn đứng trước
    const dauDG = timThay.filter((m) => m.soDG).sort((a, b) => b.diem - a.diem || b.soDG - a.soDG)[0];

    return (
        <div className="mx-auto max-w-7xl space-y-5">
            {/* 1. TIÊU ĐỀ + NÚT THÊM: chữ "TEMPLATES" viền mờ cỡ lớn chìm phía sau như trang Tổng quan */}
            <BannerQuanTri tieuDe="Mẫu website">
                    <button
                        type="button"
                        onClick={() => setDangSua('moi')}
                        className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-[0_0_20px_-4px_rgb(37_99_235/0.9)] transition hover:bg-blue-500 active:scale-95 sm:text-base"
                    >
                        <Icon d="M12 5v14M5 12h14" />
                        Thêm mẫu
                    </button>
            </BannerQuanTri>

            {/* 2. THANH LỌC: ô tìm tên mẫu + nút chọn loại website (cuộn ngang), dưới là trạng thái và sắp xếp */}
            <div className={`space-y-3 p-4 ${THE}`}>
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                    <div className="flex flex-wrap gap-2">
                        {[['', 'Tất cả'], ...loaiList.map((l) => [l.id, l.ten])].map(([id, ten]) => (
                            <button
                                key={id || 'tat-ca'}
                                type="button"
                                onClick={() => { setLoai(id); setSoHien(SO_MOI_LAN); }}
                                aria-pressed={loai === id}
                                className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-semibold transition ${loai === id ? (id ? `border-transparent bg-linear-to-r text-white shadow-md ${mauChuTheoLoai[id]}` : 'border-transparent bg-blue-600 text-white shadow-md') : id ? `border-transparent ${mauNhanTheoLoai[id]} hover:brightness-95` : 'border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-700'}`}
                            >
                                {ten}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                    <label className="relative w-full sm:w-72">
                        <span className="sr-only">Tìm mẫu</span>
                        <Icon d="M21 21l-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input value={tuKhoa} onChange={(e) => { setTuKhoa(e.target.value); setSoHien(SO_MOI_LAN); }} placeholder="Tìm tên mẫu, lĩnh vực..." className={`${O_NHAP} w-full py-2.5 pl-9`} />
                    </label>
                    <select value={trangThai} onChange={(e) => { setTrangThai(e.target.value); setSoHien(SO_MOI_LAN); }} aria-label="Trạng thái" className={O_NHAP}>
                        {Object.entries(TRANG_THAI).map(([id, ten]) => <option key={id} value={id}>{ten}</option>)}
                    </select>
                    <span className="ml-auto text-sm text-slate-500">{xepHang ? `Hiện ${duLoc.length} / ${timThay.length} mẫu` : `${duLoc.length} mẫu`}</span>
                </div>
                {/* XẾP HẠNG: chọn tiêu chí (viên), chiều cao → thấp / thấp → cao, số mẫu trong bảng */}
                <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3">
                    <span className="mr-1 text-sm font-semibold text-slate-500">Xếp hạng theo</span>
                    <div className="flex flex-wrap gap-1 rounded-xl p-1" style={{ background: 'rgb(100 116 139 / 0.12)' }}>
                        {TIEU_CHI.map(([id, ten]) => (
                            <button
                                key={id}
                                type="button"
                                aria-pressed={tieuChi === id}
                                onClick={() => { setTieuChi(id); setSoHien(SO_MOI_LAN); }}
                                className="rounded-lg px-3 py-1.5 text-sm font-semibold transition"
                                style={tieuChi === id ? { background: '#2563eb', color: '#fff', boxShadow: '0 4px 10px -4px rgb(37 99 235 / 0.7)' } : { color: '#64748b' }}
                            >
                                {ten}
                            </button>
                        ))}
                    </div>
                    {xepHang && (
                        <>
                            <button
                                type="button"
                                onClick={() => setTang(!tang)}
                                title="Đổi chiều xếp"
                                className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition hover:brightness-110"
                                style={tang ? { background: 'rgb(239 68 68 / 0.14)', color: '#ef4444' } : { background: 'rgb(16 185 129 / 0.14)', color: '#10b981' }}
                            >
                                <Icon d={tang ? 'M12 5v14M6 13l6 6 6-6' : 'M12 19V5M6 11l6-6 6 6'} className="h-4 w-4" />
                                {tieuChi === 'moi' ? (tang ? 'Cũ nhất trước' : 'Mới nhất trước') : tang ? 'Thấp nhất trước' : 'Cao nhất trước'}
                            </button>
                            <select value={soTop} onChange={(e) => { setSoTop(Number(e.target.value)); setSoHien(SO_MOI_LAN); }} aria-label="Số mẫu trong bảng" className={O_NHAP}>
                                <option value={12}>Top 12</option>
                                <option value={24}>Top 24</option>
                                <option value={0}>Tất cả</option>
                            </select>
                        </>
                    )}
                </div>
            </div>

            {/* 2b. NỔI BẬT: 2 thẻ "Doanh thu cao nhất" và "Bán nhiều nhất" + tổng doanh thu / lượt bán của các mẫu đang lọc.
                Bấm thẻ để xếp hạng theo tiêu chí đó */}
            {dauDS && (
                <>
                {/* Tổng: dải ngang trên cùng, dùng khung THE giống khung bộ lọc (giao diện tối: nền xám đen, sáng: nền trắng), chữ xanh nghiêng như trang Tổng quan */}
                <div className={`flex flex-wrap items-center gap-x-6 gap-y-1 px-6 py-4 ${THE}`}>
                    <span className="whitespace-nowrap text-sm font-black uppercase italic tracking-wide" style={{ color: '#2f80ff' }}>Tổng {timThay.length} mẫu đang lọc</span>
                    <span className="so-tong whitespace-nowrap bg-clip-text pr-1 text-2xl font-black italic tracking-tight text-transparent">{dinhDangGia(tongDS)}</span>
                    <span className="luot-tong whitespace-nowrap text-base font-extrabold italic">{tongLuot.toLocaleString('vi-VN')} lượt bán</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 [&>*]:min-w-0">
                    {[
                        { id: 'doanhSo', ten: 'Doanh thu cao nhất', m: dauDS, so: dinhDangGia(dauDS.doanhSo), phan: tongDS ? Math.round((dauDS.doanhSo / tongDS) * 100) : 0, phu: `${dauDS.luot} lượt bán`, mau: '#22c55e' },
                        { id: 'luot', ten: 'Bán nhiều nhất', m: dauLuot, so: `${dauLuot.luot} lượt bán`, phan: tongLuot ? Math.round((dauLuot.luot / tongLuot) * 100) : 0, phu: dinhDangGia(dauLuot.doanhSo), mau: '#4d9bff' },
                        dauDG && { id: 'danhGia', ten: 'Đánh giá cao nhất', m: dauDG, so: dauDG.diem.toFixed(1), sao: true, chu: `${dauDG.soDG} lượt đánh giá · ${dauDG.luot} lượt bán`, mau: '#facc15' },
                    ].filter(Boolean).map((o) => (
                        // Khung xám đen như các khung khác; nội dung theo màu nhấn: nhãn chữ hoa + số to nghiêng + viền ảnh + thanh mép dưới (xanh lá / xanh dương / vàng)
                        <button
                            key={o.id}
                            type="button"
                            onClick={() => { setTieuChi(o.id); setTang(false); setSoHien(SO_MOI_LAN); }}
                            className="khung-noi flex items-center gap-4 rounded-2xl px-5 pb-6 pt-5 text-left shadow-lg transition hover:-translate-y-0.5"
                            style={{ background: nenKhung('linear-gradient(180deg, #181c23 0%, #0e1015 100%)'), color: '#e2e8f0', '--day': o.mau, boxShadow: tieuChi === o.id && !tang ? '0 0 0 2px #38b6ff, 0 0 22px -2px rgb(56 182 255 / 0.7)' : undefined }}
                        >
                            <img src={o.m.mau.anh?.[0]} alt="" className="h-16 w-20 flex-none rounded-lg object-cover object-top ring-2 2xl:w-24" style={{ '--tw-ring-color': o.mau }} />
                            <span className="min-w-0 flex-1">
                                <span className="block text-xs font-bold uppercase tracking-wider" style={{ color: o.mau }}>{o.ten}</span>
                                <span className="mt-1 block truncate text-sm font-semibold" style={{ color: '#f1f5f9' }}>{o.m.mau.ten}</span>
                                <span className="mt-0.5 flex flex-wrap items-baseline gap-x-2">
                                    <span className="whitespace-nowrap text-2xl font-black italic tracking-tight" style={{ color: o.mau }}>{o.sao && '★ '}{o.so}</span>
                                    <span className="text-xs" style={{ color: '#8f99a8' }}>{o.chu ?? `${o.phu} · chiếm ${o.phan}%`}</span>
                                </span>
                            </span>
                        </button>
                    ))}
                </div>
                </>
            )}

            {/* 3. LƯỚI THẺ MẪU: ảnh bìa + nhãn loại, tên, lĩnh vực · lượt bán · đánh giá, giá và 3 nút (xem, sửa, ẩn / bán lại) */}
            {duLoc.length === 0 ? (
                <p className={`py-14 text-center text-sm text-slate-400 ${THE}`}>Không có mẫu nào khớp bộ lọc.</p>
            ) : (
                <div className={`luoi-mau grid gap-x-8 pb-8 sm:grid-cols-2 lg:grid-cols-3 gap-y-8 pt-2`}>
                    {duLoc.slice(0, soHien).map((m, i) => {
                        const { diem, xem: luotXem } = m;
                        const coTab = xepHang && tieuChi !== 'moi'; // có dải hạng ở mép trên ảnh thì nhãn loại / MỚI dời xuống
                        const nut = 'rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900';
                        return (
                            <article key={m.mau.id} className={`the-sang group relative hover:z-30 focus-within:z-30 ${THE} ${m.mau.daAn ? 'opacity-60' : ''}`}>
                                <div className="the-loang relative aspect-[16/10] overflow-hidden rounded-[inherit] bg-slate-100" style={{ "--tre": `${(i % 6) * -0.7}s` }}>
                                    <img src={m.mau.anh?.[0]} alt={m.mau.ten} loading="lazy" className="h-full w-full object-cover object-top" />
                                    <span className={`absolute left-2.5 ${coTab ? 'top-[3.25rem]' : 'top-2.5'} rounded-md px-2 py-0.5 text-[11px] font-bold text-white shadow-md backdrop-blur ${NEN_LOAI[m.mau.loai] ?? 'bg-slate-900/80'}`}>
                                        {loaiList.find((l) => l.id === m.mau.loai)?.ten}
                                    </span>
                                    <span className={`absolute right-3 ${coTab ? 'top-[3.25rem]' : 'top-3'} flex gap-1.5`}>
                                        {laMoi(m.mau) && <span className="rounded-md bg-emerald-500 px-2 py-1 text-xs font-bold text-white">MỚI</span>}
                                        {m.mau.daAn && <span className="rounded-md bg-red-500/90 px-2 py-1 text-xs font-bold text-white">Đang ẩn</span>}
                                    </span>
                                </div>
                                {/* TAB HẠNG CHỦ ĐỀ ĐẠI DƯƠNG (màu phẳng, không chuyển sắc): dính mép trên bên trái thẻ.
                                    Bọt nước tròn ghi số hạng + "TOP" + con số xếp. #1 ngọc trai, #2 bọt biển, #3 san hô, còn lại xanh biển sâu.
                                    Xếp thấp → cao: san hô cho 3 mẫu cuối, còn lại xám đá. Đồng hạng: thêm chữ "đồng hạng" nhỏ */}
                                {xepHang && tieuChi !== 'moi' && (() => {
                                    const h = hang[i];
                                    const dong = soCungHang(i) > 1;
                                    const thap = tang;
                                    // Màu dải theo tiêu chí đang xếp, cùng màu khung nổi bật phía trên: Doanh số xanh lá, Lượt bán xanh dương, Đánh giá vàng.
                                    // TOP 1 đậm nổi bật nhất rồi nhạt dần theo hạng (hạng đậm chữ trắng, hạng nhạt chữ màu đậm).
                                    // Xếp thấp → cao: 3 mẫu cuối san hô, còn lại xám đá
                                    // [nền, chữ, nền nút số, chữ nút số, thanh sáng mép dưới]
                                    const t = THANG_MAU[tieuChi] ?? THANG_MAU.luot;
                                    const mauH = t.ds[Math.min(h, t.ds.length) - 1];
                                    const [nen, chu, bot, chuBot, day] = thap
                                        ? h <= 3 ? ['#e07a5f', '#ffffff', '#ffffff', '#a8432a', '#fecaca'] : ['#3d5a6c', '#dbe7ee', '#dbe7ee', '#3d5a6c', '#94a3b8']
                                        : h <= t.soTrang ? [mauH, '#ffffff', '#ffffff', mauH, t.daySang] : [mauH, t.dam, t.dam, '#ffffff', t.dayDam];
                                    return (
                                        <div className="dai-hang pointer-events-none absolute -inset-x-px -top-px z-20 flex h-11 items-center gap-2 overflow-hidden rounded-t-2xl pl-3 pr-4 text-[13px] shadow-[0_6px_14px_-8px_rgb(0_0_0/0.5)]" style={{ background: nenKhung(nen), color: chu, '--day': day }}>
                                            <span className="flex h-6 min-w-6 flex-none items-center justify-center rounded-full px-2 text-[13px] font-black shadow-[0_2px_0_rgb(0_0_0/0.2)]" style={{ background: bot, color: chuBot }}>{h}</span>
                                            <span className="flex-none font-extrabold tracking-wider">{thap ? 'THẤP' : 'TOP'}</span>
                                            {dong && <span className="whitespace-nowrap text-[10px] font-semibold italic" style={{ opacity: 0.75 }} title={`${soCungHang(i)} mẫu bằng nhau, cùng hạng ${h}`}>đồng hạng</span>}
                                            {/* gợn sóng nhỏ làm vạch ngăn */}
                                            <svg viewBox="0 0 16 6" className="h-1.5 w-4 flex-none" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" style={{ opacity: 0.5 }} aria-hidden="true">
                                                <path d="M1 3c2-2.5 3-2.5 5 0s3 2.5 5 0 3-2.5 4 0" />
                                            </svg>
                                            <span className="whitespace-nowrap text-[15px] font-black">{chiSo(m)}</span>
                                            {chiSoPhu(m) && (
                                                <span className="ml-auto truncate font-semibold" style={{ opacity: 0.75 }}>{chiSoPhu(m)}</span>
                                            )}
                                        </div>
                                    );
                                })()}
                                {/* THÔNG TIN HIỆN SẴN trên thẻ (không cần rê chuột): góc trái dưới ảnh = giá (chữ đỏ) + % giảm (nền đỏ) + số sao (nền tối như cụm nút, ngôi sao + số vàng);
                                    nút xem / sửa / ẩn luôn hiện ở góc phải dưới */}
                                <div className="pointer-events-none absolute bottom-2 left-2 z-20 flex max-w-[calc(100%-10.5rem)] flex-wrap items-center gap-1.5">
                                    <span className="rounded-lg px-2.5 py-1.5 text-base font-black leading-none shadow-md" style={{ background: '#fff', color: '#e11d2a' }}>{dinhDangGia(m.mau.gia)}</span>
                                    {laKhuyenMai(m.mau) && <span className="rounded-lg bg-[#f43f5e] px-2 py-1.5 text-sm font-black leading-none text-white shadow-md">-{phanTramGiam(m.mau)}%</span>}
                                    <span className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm font-extrabold leading-none shadow-md" style={{ background: '#fff', color: '#1f2937' }}>
                                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#facc15" aria-hidden="true">
                                            <path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18.3 5.5 22l1.7-7.4-5.7-5 7.5-.7Z" />
                                        </svg>
                                        {diem.toFixed(1)}
                                    </span>
                                </div>
                                <div className="nut-noi absolute bottom-2 right-2 z-30 rounded-lg bg-[#0f172a]/85 shadow-lg backdrop-blur">
                                        <span className="flex flex-none gap-0">
                                            <Link
                                                to={`/mau-website/${m.mau.id}`}
                                                target="_blank"
                                                title={`${luotXem.toLocaleString('vi-VN')} lượt xem · Xem trang mẫu`}
                                                aria-label={`${luotXem} lượt xem, xem trang mẫu ${m.mau.ten}`}
                                                className="flex items-center gap-1 rounded-lg px-1.5 py-1.5 text-xs font-semibold text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
                                            >
                                                {luotXem >= 1000 ? `${(luotXem / 1000).toFixed(1).replace('.', ',')}k` : luotXem}
                                                <Icon d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                                            </Link>
                                            <button type="button" onClick={() => setDangSua(m.mau)} title="Sửa mẫu" aria-label={`Sửa mẫu ${m.mau.ten}`} className={nut}>
                                                <Icon d="M16.9 3.6a2.1 2.1 0 0 1 3 3L8 18.5 4 19.5l1-4L16.9 3.6Z" />
                                            </button>
                                            {m.mau.daAn ? (
                                                <button
                                                    type="button"
                                                    onClick={() => { banLaiMau(m.mau.id); setThongBao(`Đã bán lại mẫu "${m.mau.ten}"`); }}
                                                    title="Bán lại"
                                                    aria-label={`Bán lại mẫu ${m.mau.ten}`}
                                                    className="rounded-lg p-1.5 text-emerald-600 transition hover:bg-emerald-500/15 hover:text-emerald-700"
                                                >
                                                    <Icon d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" />
                                                </button>
                                            ) : (
                                                <button type="button" onClick={() => setCanAn(m.mau)} title="Ẩn mẫu" aria-label={`Ẩn mẫu ${m.mau.ten}`} className="rounded-lg p-1.5 text-slate-500 transition hover:bg-amber-500/15 hover:text-amber-700">
                                                    {/* Mắt gạch chéo: ẩn mẫu (không xóa) */}
                                                    <Icon d="M3 3l18 18M10.6 5.1A10.4 10.4 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7a9.9 9.9 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2" />
                                                </button>
                                            )}
                                        </span>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}
            {duLoc.length > soHien && (
                <div className="flex justify-center">
                    <button type="button" onClick={() => setSoHien(soHien + SO_MOI_LAN)} className="rounded-xl border border-slate-200 bg-slate-100 px-6 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-blue-500/60 hover:bg-blue-500/15">
                        Xem thêm ({duLoc.length - soHien} mẫu)
                    </button>
                </div>
            )}

            {/* 3. HỘP THÊM / SỬA */}
            {dangSua && (
                <HopSuaMau
                    mau={dangSua === 'moi' ? null : dangSua}
                    onDong={() => setDangSua(null)}
                    onXong={(cau) => {
                        setDangSua(null);
                        setThongBao(cau);
                    }}
                />
            )}

            {/* 4. HỎI LẠI TRƯỚC KHI ẨN (chỉ ẩn, không xóa: bấm "Bán lại" ở lọc "Đã ẩn" là hiện lại) */}
            {canAn && (
                <HopXacNhan
                    tieuDe="Ẩn mẫu khỏi cửa hàng?"
                    noiDung={`Mẫu "${canAn.ten}" sẽ tạm ẩn khỏi trang bán hàng, không bị xóa. Đơn hàng và đánh giá cũ vẫn giữ nguyên; muốn bán lại thì vào lọc "Đã ẩn" và bấm "Bán lại".`}
                    nutXacNhan="Ẩn mẫu"
                    icon="M3 3l18 18M10.6 5.1A10.4 10.4 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7a9.9 9.9 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"
                    onHuy={() => setCanAn(null)}
                    onXacNhan={() => {
                        anMau(canAn.id);
                        setThongBao(`Đã ẩn mẫu "${canAn.ten}" khỏi cửa hàng`);
                        setCanAn(null);
                    }}
                />
            )}

            {/* 5. THÔNG BÁO */}
            {thongBao && (
                <p role="status" className="tb-truot fixed bottom-6 right-6 z-[80] rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl">
                    {thongBao}
                </p>
            )}
        </div>
    );
}

export default QuanLyMau;
