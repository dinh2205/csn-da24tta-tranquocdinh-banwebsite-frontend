import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import HopXacNhan from '../../components/chung/HopXacNhan';
import HopSuaMau from '../../components/quantri/HopSuaMau';
import { useDonHang } from '../../context/DonHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { danhGiaQuanTri } from '../../data/chiTietMau';
import { loaiList, nganhList } from '../../data/danhmuc';
import { anMau, banLaiMau } from '../../data/quanLyMau';
import { layDonHang, layThongKeMau } from '../../data/thongKe';
import { dinhDangGia } from '../../utils/chuyenDoi';
import { laKhuyenMai, laMoi, phanTramGiam } from '../../utils/nhanMau';
import { O_NHAP, THE } from './mauQuanTri';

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
import { docLuotXem, luotXemQuanTri } from '../../utils/flashSale';
import BannerQuanTri from '../../components/quantri/BannerQuanTri';

// Quản trị – Mẫu website (/admin/mau-website): lưới thẻ mẫu có ảnh bìa, lượt bán, đánh giá, giá; tìm tên, lọc theo loại, trạng thái, sắp xếp.
// Thêm / sửa mẫu bằng form (HopSuaMau). Nút "Ẩn" chỉ ẩn khỏi cửa hàng (không xóa), bán lại được (xem data/quanLyMau.js).
// Thay đổi hiện ngay ở trang bán hàng (mauWeb.js tự gộp thay đổi của quản trị).

// Sắp xếp danh sách mẫu (có cả chiều thấp nhất để tìm mẫu bán chậm, ít doanh số, đánh giá kém).
// 'tat': xem toàn bộ mẫu (mới nhất trước, có nút Xem thêm). Các kiểu còn lại là BẢNG XẾP HẠNG: chỉ hiện TOP 12,
// mỗi thẻ có số hạng (#1, #2...) + con số dùng để xếp (lượt bán / doanh số / sao / ngày tạo) để thấy rõ thứ tự giảm dần
const TOP = 12;
// Tiêu chí xếp hạng ("tat" = xem tất cả mẫu, không xếp hạng)
// luotThang: lượt bán chia cho số tháng từ ngày đăng (mẫu cũ không còn lợi thế cộng dồn); giaLuot: doanh thu ÷ lượt bán (giá thực thu mỗi lượt)
// [id, tên trên nút, giải thích khi rê chuột]
const TIEU_CHI = [
    ['luot', 'Lượt bán', 'Tổng số lượt bán'],
    ['doanhSo', 'Doanh thu', 'Tổng tiền thu được'],
    ['luotThang', 'Lượt bán TB/tháng', 'Lượt bán chia cho số tháng kể từ ngày đăng mẫu'],
    ['giaLuot', 'Giá bán TB', 'Doanh thu chia cho lượt bán: số tiền thu được trung bình mỗi lượt'],
    ['danhGia', 'Đánh giá', 'Điểm sao trung bình'],
    ['moi', 'Ngày đăng', 'Xếp theo ngày đăng mẫu'],
    ['tat', 'Mặc định', 'Không xếp hạng, mẫu mới đăng lên trước'],
];
// Khoảng thời gian tính lượt bán / doanh số: 'tat' = mọi đơn từ trước tới giờ; còn lại chỉ tính đơn có ngày trong khoảng đó
const KHOANG = [['tat', 'Từ trước tới giờ'], ['7', '7 ngày qua'], ['30', '30 ngày qua'], ['90', 'Quý này (90 ngày)']];
// Tuổi mẫu: ẩn mẫu mới đăng để thấy đúng mẫu ế (mẫu mới chưa bán vì mới lên kệ)
const TUOI = [['tat', 'Mọi mẫu'], ['30', 'Đăng hơn 30 ngày'], ['60', 'Đăng hơn 60 ngày']];
// Xếp theo đánh giá thấp nhất: chỉ xét mẫu có từ chừng này lượt đánh giá (1–2 đánh giá chưa nói lên điều gì)
const DG_TOI_THIEU = 3;
const NGAY = 86400000;
const TRANG_THAI = { 'dang-ban': 'Đang bán', 'da-an': 'Đã ẩn', tat: 'Tất cả trạng thái' };

// Màu chấm / thanh của từng loại website (cùng tông nhãn loại trên thẻ)
const MAU_LOAI = { 'landing-page': '#8b5cf6', 'gioi-thieu': '#3b82f6', 'ban-hang': '#f97316', 'tin-tuc': '#ef4444', portfolio: '#22c55e', 'admin-dashboard': '#6366f1' };

// Màu đặc của dải hạng theo tiêu chí xếp (cùng màu khung nổi bật phía trên)
const MAU_DAI = { doanhSo: '#16a34a', luot: '#2563eb', luotThang: '#7c3aed', giaLuot: '#0d9488', danhGia: '#ca8a04' };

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

// Ô chọn có icon bên trái (trạng thái, tuổi mẫu, khoảng thời gian)
function OChon({ icon, value, onChange, ten, ds }) {
    return (
        <label className="relative" title={ten}>
            <span className="sr-only">{ten}</span>
            <Icon d={icon} className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <select value={value} onChange={(e) => onChange(e.target.value)} className={`${O_NHAP} pl-9`}>
                {ds.map(([id, t]) => <option key={id} value={id}>{t}</option>)}
            </select>
        </label>
    );
}

function QuanLyMau() {
    const { taiKhoan } = useTaiKhoan();
    const { donHang, danhGiaCuaMau } = useDonHang();
    const [loai, setLoai] = useState('');
    // Xếp theo: tiêu chí (luot / doanhSo / danhGia / moi, "tat" = không xếp hạng) + chiều (tang = thấp → cao) + số mẫu trong bảng (0 = tất cả)
    const [tieuChi, setTieuChi] = useState('luot');
    const [tang, setTang] = useState(false);
    const [khoang, setKhoang] = useState('tat');
    const [tuoi, setTuoi] = useState('tat');
    const [soTop, setSoTop] = useState(TOP);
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
    // Tính sẵn điểm sao + lượt xem mỗi mẫu. Lượt bán / doanh số chỉ tính từ đơn đã thanh toán (khớp trang Tổng quan)
    // Chọn khoảng thời gian: chỉ đếm đơn có ngày trong khoảng
    const bayGio = Date.now();
    const donKy = khoang === 'tat' ? null : layDonHang(donHang, taiKhoan).filter((d) => !d.quaTang && new Date(d.lucDat ?? d.ngay).getTime() >= bayGio - Number(khoang) * NGAY);
    const tatCa = layThongKeMau(donHang, taiKhoan, { caAn: true }).map((m) => {
        const so = donKy
            ? (() => {
                  const it = donKy.flatMap((d) => d.items).filter((x) => x.id === m.mau.id);
                  return { ...m, luot: it.length, doanhSo: it.reduce((t, x) => t + x.thu, 0) };
              })()
            : m;
        const dg = danhGiaQuanTri(m.mau, danhGiaCuaMau(m.mau.id), m.luot);
        const soThang = Math.max(1, (bayGio - new Date(m.mau.ngayTao).getTime()) / (30 * NGAY));
        return {
            ...so,
            // Lượt bán TỪ TRƯỚC TỚI GIỜ (không theo khoảng thời gian): đi kèm đánh giá, vì đánh giá cũng cộng dồn từ trước tới giờ
            luotTong: m.luot,
            soThang,
            luotThang: so.luot / soThang,
            giaLuot: so.luot ? so.doanhSo / so.luot : 0,
            diem: dg.diem,
            soDG: dg.luot,
            xem: luotXemQuanTri(m.mau, xemThat),
        };
    });
    const duTuoi = (m) => tuoi === 'tat' || bayGio - new Date(m.mau.ngayTao).getTime() >= Number(tuoi) * NGAY;
    // Bằng nhau ở tiêu chí chính thì xếp tiếp theo doanh số → sao → lượt xem (không bị lộn xộn khi nhiều mẫu cùng 0 lượt bán)
    const phu = (a, b) => b.doanhSo - a.doanhSo || b.diem - a.diem || b.xem - a.xem;
    const moiTruoc = (a, b) => b.mau.ngayTao.localeCompare(a.mau.ngayTao);
    // Giá trị để xếp theo từng tiêu chí (đánh giá: sao trước, bằng sao thì nhiều lượt đánh giá hơn)
    const GIA_TRI = { luot: (m) => m.luot, doanhSo: (m) => m.doanhSo, luotThang: (m) => m.luotThang, giaLuot: (m) => m.giaLuot, danhGia: (m) => Math.round(m.diem * 10) * 1000 + m.soDG };
    // Bằng nhau: xếp CAO → THẤP thì tiếp theo doanh số / sao / lượt xem; xếp THẤP → CAO thì MẪU CŨ HƠN lên trước
    // (mẫu cũ mà vẫn ít bán mới thật sự là mẫu ế, mẫu mới chưa bán vì mới lên kệ)
    const cuTruoc = (a, b) => a.mau.ngayTao.localeCompare(b.mau.ngayTao);
    const kieuXep =
        tieuChi === 'tat' ? moiTruoc
        : tieuChi === 'moi' ? (tang ? cuTruoc : moiTruoc)
        : tang ? (a, b) => GIA_TRI[tieuChi](a) - GIA_TRI[tieuChi](b) || cuTruoc(a, b)
        : (a, b) => GIA_TRI[tieuChi](b) - GIA_TRI[tieuChi](a) || phu(a, b);
    const du = tatCa
        .filter((m) => (trangThai === 'tat' ? true : trangThai === 'da-an' ? m.mau.daAn : !m.mau.daAn))
        .filter(duTuoi)
        .filter((m) => !loai || m.mau.loai === loai)
        .sort(kieuXep);
    // Tìm theo tên, mô tả, lĩnh vực (không phân biệt dấu hoa / thường)
    const k = tuKhoa.trim().toLowerCase();
    const timThay = k ? du.filter((m) => `${m.mau.ten} ${m.mau.moTa} ${nganhList.find((n) => n.id === m.mau.nganh)?.ten ?? ''}`.toLowerCase().includes(k)) : du;
    // Bảng xếp hạng: chỉ lấy 12 mẫu đứng đầu
    const xepHang = tieuChi !== 'tat';
    // Xếp theo đánh giá: mẫu CHƯA CÓ đánh giá (0 lượt) không đưa vào bảng (0.0 sao không có nghĩa là bị chấm thấp), đếm riêng
    // Đánh giá thấp nhất trước: chỉ xét mẫu có từ DG_TOI_THIEU lượt đánh giá trở lên
    const dgToiThieu = tieuChi === 'danhGia' ? (tang ? DG_TOI_THIEU : 1) : 0;
    const chuaDG = tieuChi === 'danhGia' ? timThay.filter((m) => m.soDG < dgToiThieu).length : 0;
    const bang = tieuChi === 'danhGia' ? timThay.filter((m) => m.soDG >= dgToiThieu) : timThay;
    // Giá trị dùng để xếp: bằng nhau thì ĐỒNG HẠNG (cùng số hạng, kiểu 1, 2, 2, 4)
    const giaTri = (m) => (tieuChi === 'moi' ? m.mau.ngayTao.slice(0, 10) : tieuChi === 'tat' ? 0 : Math.round(GIA_TRI[tieuChi](m) * 100));
    const hang = [];
    bang.forEach((m, i) => hang.push(i && giaTri(m) === giaTri(bang[i - 1]) ? hang[i - 1] : i + 1));
    const duLoc = xepHang && soTop ? bang.slice(0, soTop) : bang;
    // Mẫu cuối bảng còn đồng hạng với các mẫu bị cắt: báo để bấm xem hết
    const conDongHang = xepHang && soTop && bang.length > soTop ? bang.slice(soTop).filter((m) => giaTri(m) === giaTri(bang[soTop - 1])).length : 0;
    // Con số hiện trên thẻ theo kiểu xếp đang chọn
    const chiSo = (m) =>
        tieuChi === 'luot' ? `${m.luot} lượt bán`
        : tieuChi === 'doanhSo' ? dinhDangGia(m.doanhSo)
        : tieuChi === 'luotThang' ? `${m.luotThang.toFixed(1).replace('.', ',')} lượt bán/tháng`
        : tieuChi === 'giaLuot' ? (m.luot ? `${rutGon(Math.round(m.giaLuot))} / lượt bán` : 'Chưa bán')
        : tieuChi === 'danhGia' ? `${m.diem.toFixed(1)} sao · ${m.soDG} lượt`
        : `Tạo ${m.mau.ngayTao.slice(0, 10).split('-').reverse().join('/')}`;
    // Con số phụ trên tab: xếp theo lượt bán thì kèm doanh số, xếp theo doanh số thì kèm lượt bán (người quản trị thấy cả 2 cùng lúc)
    const chiSoPhu = (m) =>
        tieuChi === 'luot' ? `${rutGon(m.doanhSo)}${m.luot > 1 ? ` · TB ${rutGon(m.doanhSo / m.luot)}/lượt` : ''}`
        : tieuChi === 'doanhSo' ? `${m.luot} lượt bán${m.luot > 1 ? ` · TB ${rutGon(m.doanhSo / m.luot)}` : ''}`
        : tieuChi === 'luotThang' ? `${m.luot} lượt trong ${Math.round(m.soThang)} tháng`
        : tieuChi === 'giaLuot' && m.luot ? (m.giaLuot >= tbLuot ? `trên TB ${Math.round((m.giaLuot / tbLuot - 1) * 100)}%` : `dưới TB ${Math.round((1 - m.giaLuot / tbLuot) * 100)}%`)
        : tieuChi === 'danhGia' ? `${m.luotTong} lượt bán`
        : '';

    // KHU NỔI BẬT: trong các mẫu đang lọc (loại / trạng thái / ô tìm), mẫu doanh thu cao nhất và mẫu bán nhiều nhất + % đóng góp
    const tongDS = timThay.reduce((t, m) => t + m.doanhSo, 0);
    const tongLuot = timThay.reduce((t, m) => t + m.luot, 0);
    // Mốc so giá: doanh thu trung bình mỗi lượt bán của các mẫu đang lọc
    const tbLuot = tongLuot ? tongDS / tongLuot : 0;
    // Theo loại website (bỏ qua bộ lọc loại, giữ trạng thái / tuổi / khoảng): doanh thu trung bình MỖI MẪU → loại nên làm thêm mẫu
    const theoLoai = loaiList
        .map((l) => {
            const ds = tatCa.filter((m) => m.mau.loai === l.id && (trangThai === 'tat' ? true : trangThai === 'da-an' ? m.mau.daAn : !m.mau.daAn) && duTuoi(m));
            const tong = ds.reduce((t, m) => t + m.doanhSo, 0);
            return { ...l, soMau: ds.length, tong, tbMau: ds.length ? tong / ds.length : 0 };
        })
        .filter((l) => l.soMau)
        .sort((a, b) => b.tbMau - a.tbMau);
    const dauDS = [...timThay].sort((a, b) => b.doanhSo - a.doanhSo || b.luot - a.luot)[0];
    // Mẫu doanh thu cao nhất cũng bán nhiều nhất thì thẻ thứ 2 lấy mẫu kế tiếp, khỏi hiện 2 thẻ cùng 1 mẫu
    const xepLuot = [...timThay].sort((a, b) => b.luot - a.luot || b.doanhSo - a.doanhSo);
    const trungDau = xepLuot[0] === dauDS && xepLuot[1]?.luot > 0;
    const dauLuot = trungDau ? xepLuot[1] : xepLuot[0];
    const tenThe2 = trungDau ? (dauLuot.luot === xepLuot[0].luot ? 'Đồng hạng lượt bán' : 'Bán nhiều thứ 2') : 'Bán nhiều nhất';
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

            {/* 2. THANH LỌC: ô tìm tên mẫu + loại website + trạng thái + tuổi mẫu, dưới là xếp hạng */}
            <div className={`space-y-3 p-4 ${THE}`}>
                {/* Hàng lọc: ô tìm + trạng thái + tuổi mẫu (mỗi ô có icon), số mẫu đang hiện bên phải */}
                <div className="flex flex-wrap items-center gap-2.5">
                    <label className="relative min-w-[14rem] flex-1 sm:max-w-sm">
                        <span className="sr-only">Tìm mẫu</span>
                        <Icon d="M21 21l-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input value={tuKhoa} onChange={(e) => { setTuKhoa(e.target.value); setSoHien(SO_MOI_LAN); }} placeholder="Tìm tên mẫu, lĩnh vực..." className={`${O_NHAP} w-full py-2.5 pl-9`} />
                    </label>
                    {/* Loại website (thay cho hàng nút loại) */}
                    <OChon icon="M4 4h16v16H4zM4 9h16M9 9v11" value={loai} onChange={(v) => { setLoai(v); setSoHien(SO_MOI_LAN); }} ten="Loại website" ds={[['', 'Mọi loại website'], ...loaiList.map((l) => [l.id, l.ten])]} />
                    <OChon icon="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" value={trangThai} onChange={(v) => { setTrangThai(v); setSoHien(SO_MOI_LAN); }} ten="Trạng thái" ds={Object.entries(TRANG_THAI)} />
                    <OChon icon="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2" value={tuoi} onChange={(v) => { setTuoi(v); setSoHien(SO_MOI_LAN); }} ten="Tuổi mẫu (ẩn mẫu mới đăng để thấy đúng mẫu ế)" ds={TUOI} />
                </div>
                {/* Hàng xếp hạng: tiêu chí (viên) bên trái; bên phải: khoảng thời gian, chiều xếp, số mẫu */}
                <div className="flex flex-wrap items-center gap-2.5 border-t border-slate-200 pt-3">
                    <div className="flex max-w-full gap-1 overflow-x-auto rounded-xl p-1 [scrollbar-width:none]" style={{ background: 'rgb(100 116 139 / 0.12)' }} role="group" aria-label="Xếp hạng theo">
                        {TIEU_CHI.map(([id, ten, giaiThich]) => (
                            <button
                                key={id}
                                title={giaiThich}
                                type="button"
                                aria-pressed={tieuChi === id}
                                onClick={() => { setTieuChi(id); setSoHien(SO_MOI_LAN); }}
                                className="whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-semibold outline-none transition focus-visible:ring-2 focus-visible:ring-blue-400"
                                style={tieuChi === id ? { background: '#2563eb', color: '#fff', boxShadow: '0 4px 10px -4px rgb(37 99 235 / 0.7)' } : { color: '#94a3b8' }}
                            >
                                {ten}
                            </button>
                        ))}
                    </div>
                    <div className="ml-auto flex flex-wrap items-center gap-2">
                        {/* Lọc thời gian: lượt bán / doanh số chỉ tính đơn trong khoảng đã chọn */}
                        <OChon icon="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" value={khoang} onChange={(v) => { setKhoang(v); setSoHien(SO_MOI_LAN); }} ten="Khoảng thời gian tính lượt bán / doanh số" ds={KHOANG} />
                        {xepHang && (
                            <>
                                <button
                                    type="button"
                                    onClick={() => setTang(!tang)}
                                    title="Đổi chiều xếp"
                                    className={`${O_NHAP} inline-flex items-center gap-1.5 whitespace-nowrap font-semibold`}
                                >
                                    <Icon d={tang ? 'M12 5v14M6 13l6 6 6-6' : 'M12 19V5M6 11l6-6 6 6'} className={`h-4 w-4 ${tang ? 'text-rose-400' : 'text-emerald-400'}`} />
                                    {tieuChi === 'moi' ? (tang ? 'Cũ nhất trước' : 'Mới nhất trước') : tang ? 'Thấp → cao' : 'Cao → thấp'}
                                </button>
                                <select value={soTop} onChange={(e) => { setSoTop(Number(e.target.value)); setSoHien(SO_MOI_LAN); }} aria-label="Số mẫu trong bảng" className={O_NHAP}>
                                    <option value={12}>Top 12</option>
                                    <option value={24}>Top 24</option>
                                    <option value={0}>Tất cả</option>
                                </select>
                            </>
                        )}
                    </div>
                    {tieuChi === 'danhGia' && chuaDG > 0 && (
                        <p className="w-full text-xs text-slate-500">
                            {tang ? `Chỉ xét mẫu có từ ${DG_TOI_THIEU} lượt đánh giá` : 'Bỏ qua mẫu chưa có đánh giá'} ({chuaDG} mẫu không tính)
                        </p>
                    )}
                </div>
                {/* KẾT QUẢ LỌC (hàng cuối khung lọc): các ô số liệu nhãn nhỏ trên, giá trị to dưới; doanh thu nổi nhất. Bên phải: đang hiện bao nhiêu mẫu */}
                <div className="flex flex-wrap items-end gap-x-10 gap-y-3 border-t border-slate-200 pt-4">
                    {[
                        ['Mẫu khớp bộ lọc', timThay.length.toLocaleString('vi-VN')],
                        ['Doanh thu', dinhDangGia(tongDS), true],
                        ['Lượt bán', tongLuot.toLocaleString('vi-VN')],
                        ['Giá bán TB / lượt', tbLuot > 0 ? dinhDangGia(Math.round(tbLuot)) : '—'],
                    ].map(([nhan, gt, chinh]) => (
                        <div key={nhan}>
                            <p className="text-xs font-semibold text-slate-500">{nhan}</p>
                            <p
                                className={`mt-0.5 whitespace-nowrap font-extrabold tracking-tight ${chinh ? 'so-bac bg-clip-text pr-1 text-3xl text-transparent' : 'text-xl text-slate-900'}`}
                                style={chinh ? { backgroundImage: 'linear-gradient(180deg, #ffffff 0%, #7cc4ff 100%)' } : undefined}
                            >
                                {gt}
                            </p>
                        </div>
                    ))}
                    <div className="ml-auto text-right">
                        {khoang !== 'tat' && <p className="text-xs text-slate-500">Chỉ tính đơn trong {KHOANG.find((k) => k[0] === khoang)[1].toLowerCase()}</p>}
                        <p className="text-sm text-slate-500">{xepHang ? `Đang hiện ${duLoc.length} / ${timThay.length} mẫu` : `${duLoc.length} mẫu`}</p>
                    </div>
                </div>
            </div>

            {/* 2b. NỔI BẬT: 2 thẻ "Doanh thu cao nhất" và "Bán nhiều nhất" + tổng doanh thu / lượt bán của các mẫu đang lọc.
                Bấm thẻ để xếp hạng theo tiêu chí đó */}
            {dauDS && (
                <>
                {/* DOANH THU TRUNG BÌNH MỖI MẪU THEO LOẠI: danh sách 1 cột, mỗi loại 1 dòng (tên · thanh mảnh · TB / mẫu · số mẫu + tổng),
                    số thẳng cột để so nhanh. Loại đứng đầu là nơi nên làm thêm mẫu. Bấm 1 dòng để lọc loại đó */}
                {theoLoai.length > 1 && (
                    <div className={`p-5 ${THE}`}>
                        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                            <p className="font-bold text-slate-900">Doanh thu trung bình mỗi mẫu theo loại</p>
                            <p className="text-xs text-slate-500">Bấm 1 loại để lọc</p>
                        </div>
                        <ul className="divide-y divide-slate-100">
                            {theoLoai.map((l, i) => (
                                <li key={l.id}>
                                    <button
                                        type="button"
                                        onClick={() => { setLoai(l.id); setSoHien(SO_MOI_LAN); }}
                                        aria-pressed={loai === l.id}
                                        className={`grid w-full grid-cols-[minmax(0,11rem)_1fr_auto] items-center gap-x-4 gap-y-1 rounded-lg px-2 py-2.5 text-left outline-none transition hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-400 sm:grid-cols-[minmax(0,17rem)_1fr_9.5rem_9rem] ${loai === l.id ? 'bg-slate-50' : ''}`}
                                    >
                                        <span className="flex min-w-0 items-center gap-2">
                                            <span className="h-2.5 w-2.5 flex-none rounded-full" style={{ background: MAU_LOAI[l.id] ?? '#64748b' }} />
                                            <span className="truncate text-sm font-semibold text-slate-800">{l.ten}</span>
                                            {i === 0 && <span className="flex-none rounded-full bg-emerald-500/15 px-2 py-px text-[11px] font-bold text-emerald-500">Nên làm thêm</span>}
                                        </span>
                                        <span className="h-1.5 overflow-hidden rounded-full bg-slate-200">
                                            <span className="block h-full rounded-full" style={{ width: `${(l.tbMau / theoLoai[0].tbMau) * 100}%`, background: MAU_LOAI[l.id] ?? '#64748b' }} />
                                        </span>
                                        <span className="whitespace-nowrap text-right text-base font-bold tabular-nums text-slate-900">
                                            {dinhDangGia(Math.round(l.tbMau))}
                                        </span>
                                        <span className="col-span-3 whitespace-nowrap text-right text-xs text-slate-500 sm:col-span-1">
                                            {l.soMau} mẫu · tổng {rutGon(l.tong)}
                                        </span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 [&>*]:min-w-0">
                    {[
                        tongDS > 0 && { id: 'doanhSo', ten: 'Doanh thu cao nhất', m: dauDS, so: dinhDangGia(dauDS.doanhSo), phan: tongDS ? Math.round((dauDS.doanhSo / tongDS) * 100) : 0, phu: `${dauDS.luot} lượt bán`, mau: '#22c55e' },
                        tongLuot > 0 && { id: 'luot', ten: tenThe2, m: dauLuot, so: `${dauLuot.luot} lượt bán`, phan: tongLuot ? Math.round((dauLuot.luot / tongLuot) * 100) : 0, phu: dinhDangGia(dauLuot.doanhSo), mau: '#4d9bff' },
                        dauDG && { id: 'danhGia', ten: 'Đánh giá cao nhất', m: dauDG, so: dauDG.diem.toFixed(1), sao: true, chu: `${dauDG.soDG} lượt đánh giá · ${dauDG.luotTong} lượt bán`, mau: '#facc15' },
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
                        const { diem, soDG, xem: luotXem } = m;
                        const coSo = xepHang && tieuChi !== 'moi'; // đang xếp theo 1 tiêu chí → hiện nhãn số liệu góc phải trên
                        const nut = 'rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900';
                        return (
                            <article key={m.mau.id} title={m.mau.ten} className={`the-sang group relative hover:z-30 focus-within:z-30 ${THE} ${m.mau.daAn ? 'opacity-60' : ''}`}>
                                <div className="the-loang relative aspect-[16/10] overflow-hidden rounded-[inherit] bg-slate-100" style={{ "--tre": `${(i % 6) * -0.7}s` }}>
                                    <img src={m.mau.anh?.[0]} alt={m.mau.ten} loading="lazy" className="h-full w-full object-cover object-top" />
                                    <span className={`absolute left-2.5 top-2.5 rounded-md px-2 py-0.5 text-[11px] font-bold text-white shadow-md backdrop-blur ${NEN_LOAI[m.mau.loai] ?? 'bg-slate-900/80'}`}>
                                        {loaiList.find((l) => l.id === m.mau.loai)?.ten}
                                    </span>
                                    {/* Góc phải trên: nhãn SỐ LIỆU theo tiêu chí đang xếp (màu theo tiêu chí; số chính to, số phụ nhỏ), dưới là MỚI / Đang ẩn */}
                                    <span className="absolute right-3 top-3 flex flex-col items-end gap-1.5">
                                        {coSo && (
                                            <span className="rounded-lg px-2.5 py-1.5 text-right leading-tight text-white shadow-md" style={{ background: tang ? '#475569' : MAU_DAI[tieuChi] ?? MAU_DAI.luot }}>
                                                <span className="block whitespace-nowrap text-sm font-black">{chiSo(m)}</span>
                                                {chiSoPhu(m) && <span className="block whitespace-nowrap text-[11px] font-semibold opacity-85">{chiSoPhu(m)}</span>}
                                            </span>
                                        )}
                                        <span className="flex gap-1.5">
                                            {laMoi(m.mau) && <span className="rounded-md bg-emerald-500 px-2 py-1 text-xs font-bold text-white">MỚI</span>}
                                            {m.mau.daAn && <span className="rounded-md bg-red-500/90 px-2 py-1 text-xs font-bold text-white">Đang ẩn</span>}
                                        </span>
                                    </span>
                                </div>
                                {/* THÔNG TIN HIỆN SẴN trên thẻ (không cần rê chuột): góc trái dưới ảnh = giá (chữ đỏ) + % giảm (nền đỏ) + số sao (nền tối như cụm nút, ngôi sao + số vàng);
                                    nút xem / sửa / ẩn luôn hiện ở góc phải dưới */}
                                <div className="pointer-events-none absolute bottom-2 left-2 z-20 flex max-w-[calc(100%-10.5rem)] flex-wrap items-center gap-1.5">
                                    <span className="rounded-lg px-2.5 py-1.5 text-base font-black leading-none shadow-md" style={{ background: '#fff', color: '#e11d2a' }}>{dinhDangGia(m.mau.gia)}</span>
                                    {laKhuyenMai(m.mau) && <span className="rounded-lg bg-[#f43f5e] px-2 py-1.5 text-sm font-black leading-none text-white shadow-md">-{phanTramGiam(m.mau)}%</span>}
                                    {/* Sao: nền trắng, số đen đậm cỡ to + sao vàng viền cam để nổi */}
                                    {!soDG && <span className="rounded-lg px-2 py-1.5 text-xs font-bold leading-none shadow-md" style={{ background: '#fff', color: '#64748b' }}>Chưa có đánh giá</span>}
                                    {soDG > 0 && <span className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-base font-black leading-none shadow-md" style={{ background: '#fff', color: '#0f172a' }}>
                                        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="#facc15" stroke="#f59e0b" strokeWidth="1.2" strokeLinejoin="round" aria-hidden="true">
                                            <path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18.3 5.5 22l1.7-7.4-5.7-5 7.5-.7Z" />
                                        </svg>
                                        {diem.toFixed(1)}
                                    </span>}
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
