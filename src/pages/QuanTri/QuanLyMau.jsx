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
const XEP = {
    tat: 'Tất cả mẫu',
    luot: 'Bán chạy nhất',
    luotIt: 'Bán chậm nhất',
    doanhSo: 'Doanh số cao nhất',
    doanhSoIt: 'Doanh số thấp nhất',
    moi: 'Mới nhất',
    cu: 'Cũ nhất',
    danhGia: 'Đánh giá cao nhất',
    danhGiaThap: 'Đánh giá thấp nhất',
};
const TRANG_THAI = { 'dang-ban': 'Đang bán', 'da-an': 'Đã ẩn', tat: 'Tất cả trạng thái' };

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
    const [xep, setXep] = useState('luot');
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
    // Tính sẵn điểm sao + lượt xem mỗi mẫu (dùng để xếp và để phân định khi bằng nhau)
    const tatCa = layThongKeMau(donHang, taiKhoan, { caAn: true }).map((m) => ({ ...m, diem: danhGia(m.mau).diem, xem: tinhLuotXem(m.mau, xemThat) }));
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
                danhGia: (a, b) => b.diem - a.diem || phu(a, b),
                danhGiaThap: (a, b) => a.diem - b.diem || -phu(a, b),
            }[xep]
        );
    // Tìm theo tên, mô tả, lĩnh vực (không phân biệt dấu hoa / thường)
    const k = tuKhoa.trim().toLowerCase();
    const timThay = k ? du.filter((m) => `${m.mau.ten} ${m.mau.moTa} ${nganhList.find((n) => n.id === m.mau.nganh)?.ten ?? ''}`.toLowerCase().includes(k)) : du;
    // Bảng xếp hạng: chỉ lấy 12 mẫu đứng đầu
    const xepHang = xep !== 'tat';
    const duLoc = xepHang ? timThay.slice(0, TOP) : timThay;
    // Con số hiện trên thẻ theo kiểu xếp đang chọn
    const chiSo = (m) =>
        xep.startsWith('luot') ? `${m.luot} lượt bán`
        : xep.startsWith('doanhSo') ? dinhDangGia(m.doanhSo)
        : xep.startsWith('danhGia') ? `${m.diem.toFixed(1)} sao`
        : `Tạo ${m.mau.ngayTao.slice(0, 10).split('-').reverse().join('/')}`;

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
                    <select value={xep} onChange={(e) => setXep(e.target.value)} aria-label="Sắp xếp" className={O_NHAP}>
                        {Object.entries(XEP).map(([id, ten]) => <option key={id} value={id}>{ten}</option>)}
                    </select>
                    <span className="ml-auto text-sm text-slate-500">{xepHang ? `Top ${duLoc.length} / ${timThay.length} mẫu` : `${duLoc.length} mẫu`}</span>
                </div>
            </div>

            {/* 3. LƯỚI THẺ MẪU: ảnh bìa + nhãn loại, tên, lĩnh vực · lượt bán · đánh giá, giá và 3 nút (xem, sửa, ẩn / bán lại) */}
            {duLoc.length === 0 ? (
                <p className={`py-14 text-center text-sm text-slate-400 ${THE}`}>Không có mẫu nào khớp bộ lọc.</p>
            ) : (
                <div className={`luoi-mau grid gap-x-8 pb-8 sm:grid-cols-2 lg:grid-cols-3 ${xepHang ? 'gap-y-16 pt-8' : 'gap-y-14 pt-6'}`}>
                    {duLoc.slice(0, soHien).map((m, i) => {
                        const { diem, xem: luotXem } = m;
                        const nut = 'rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900';
                        return (
                            <article key={m.mau.id} className={`the-sang group relative hover:z-30 focus-within:z-30 ${THE} ${m.mau.daAn ? 'opacity-60' : ''}`}>
                                <div className="the-loang relative aspect-[16/10] overflow-hidden rounded-[inherit] bg-slate-100" style={{ "--tre": `${(i % 6) * -0.7}s` }}>
                                    <img src={m.mau.anh?.[0]} alt={m.mau.ten} loading="lazy" className="h-full w-full object-cover object-top" />
                                    <span className={`absolute left-2.5 top-2.5 rounded-md px-2 py-0.5 text-[11px] font-bold text-white shadow-md backdrop-blur ${NEN_LOAI[m.mau.loai] ?? 'bg-slate-900/80'}`}>
                                        {loaiList.find((l) => l.id === m.mau.loai)?.ten}
                                    </span>
                                    <span className="absolute right-3 top-3 flex gap-1.5">
                                        {laMoi(m.mau) && <span className="rounded-md bg-emerald-500 px-2 py-1 text-xs font-bold text-white">MỚI</span>}
                                        {m.mau.daAn && <span className="rounded-md bg-red-500/90 px-2 py-1 text-xs font-bold text-white">Đang ẩn</span>}
                                    </span>
                                </div>
                                {/* Bảng xếp hạng: thẻ đơn giản nổi giữa mép trên thẻ: viên tròn số hạng (màu theo hạng: #1 vàng, #2 bạc, #3 đồng, còn lại xanh dương)
                                    + nhãn trắng ghi con số dùng để xếp */}
                                {xepHang && (() => {
                                    const mauHang = ['bg-gradient-to-br from-amber-300 to-yellow-500 text-amber-950', 'bg-gradient-to-br from-slate-200 to-slate-400 text-slate-900', 'bg-gradient-to-br from-orange-300 to-orange-600 text-white'][i] ?? 'bg-blue-600 text-white';
                                    return (
                                        <div className="pointer-events-none absolute -top-4 left-1/2 z-20 flex -translate-x-1/2 items-center rounded-full bg-white py-1 pl-1 pr-3.5 shadow-lg ring-1 ring-slate-200">
                                            <span className={`flex h-7 min-w-7 items-center justify-center rounded-full px-1.5 text-sm font-black ${mauHang}`}>{i + 1}</span>
                                            <span className="ml-2 whitespace-nowrap text-sm font-bold text-slate-800">{chiSo(m)}</span>
                                        </div>
                                    );
                                })()}
                                {/* THÔNG TIN HIỆN SẴN trên thẻ (không cần rê chuột): góc trái dưới ảnh = giá (chữ đỏ) + % giảm (nền đỏ) + số sao (nền tối như cụm nút, ngôi sao + số vàng);
                                    nút xem / sửa / ẩn luôn hiện ở góc phải dưới */}
                                <div className="pointer-events-none absolute bottom-2 left-2 z-20 flex flex-wrap items-center gap-1.5">
                                    <span className="rounded-lg px-2 py-1 text-sm font-black leading-none shadow-md" style={{ background: '#fff', color: '#e11d2a' }}>{dinhDangGia(m.mau.gia)}</span>
                                    {laKhuyenMai(m.mau) && <span className="rounded-lg bg-[#f43f5e] px-1.5 py-1 text-xs font-black leading-none text-white shadow-md">-{phanTramGiam(m.mau)}%</span>}
                                    <span className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-extrabold leading-none shadow-md ring-1 ring-yellow-300/40 backdrop-blur" style={{ background: 'rgb(15 23 42 / 0.85)', color: '#fde047' }}>
                                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 drop-shadow-[0_0_4px_rgb(250_204_21/0.8)]" fill="#facc15" aria-hidden="true">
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
