import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { useGioHang } from '../../context/GioHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { useYeuThich } from '../../context/YeuThichContext';
import { tongHopDanhGia } from '../../data/chiTietMau';
import { loaiList, nganhList } from '../../data/danhmuc';
import { dinhDangGia } from '../../utils/chuyenDoi';
import { laKhuyenMai, laMoi, phanTramGiam } from '../../utils/nhanMau';

const tenLoai = (id) => loaiList.find((l) => l.id === id)?.ten ?? '';
const tenNganh = (id) => nganhList.find((n) => n.id === id)?.ten ?? '';

// Thẻ mẫu liên quan: ảnh trong khung nền nhạt (nhãn giảm giá / Mới góc trái, tim góc phải),
// dòng nhỏ "Loại · Lĩnh vực", tên, giá + giá gốc, sao; dưới cùng 2 nút "Xem chi tiết" và "Thêm giỏ"
function TheLienQuan({ mau }) {
    const navigate = useNavigate();
    const { pathname, search } = useLocation();
    const { user } = useTaiKhoan();
    const { laYeuThich, batTatYeuThich } = useYeuThich();
    const { themVaoGio, baoThongBao } = useGioHang();
    const { daMua, danhGiaCuaMau } = useDonHang();
    const yeuThich = laYeuThich(mau.id);
    const khuyenMai = laKhuyenMai(mau);
    const danhGia = tongHopDanhGia(mau, danhGiaCuaMau(mau.id));
    const lienKet = `/mau-website/${mau.id}`;

    // Yêu thích lưu theo tài khoản: chưa đăng nhập thì sang Đăng nhập, xong quay lại đúng trang đang xem
    const bamYeuThich = () => {
        if (user) {
            batTatYeuThich(mau.id);
            baoThongBao(yeuThich ? 'bo-thich' : 'da-thich', mau);
        } else navigate('/dang-nhap', { state: { from: pathname + search, thongBao: 'Vui lòng đăng nhập để lưu mẫu yêu thích.' } });
    };

    return (
        <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:border-[#1863ff]/30 hover:shadow-lg sm:p-4">
            {/* Ảnh mẫu */}
            <div className="relative overflow-hidden rounded-xl bg-slate-50 ring-1 ring-slate-100">
                <Link to={lienKet} className="block">
                    <img src={mau.anh[0]} alt={mau.ten} loading="lazy" className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-105" />
                </Link>
                {(khuyenMai || laMoi(mau)) && (
                    <div className="pointer-events-none absolute left-2 top-2 flex gap-1.5">
                        {khuyenMai && <span className="rounded-md bg-red-500 px-2 py-0.5 text-xs font-bold text-white shadow">-{phanTramGiam(mau)}%</span>}
                        {laMoi(mau) && <span className="rounded-md bg-emerald-500 px-2 py-0.5 text-xs font-bold uppercase text-white shadow">Mới</span>}
                    </div>
                )}
                <button
                    type="button"
                    onClick={bamYeuThich}
                    aria-label={yeuThich ? `Bỏ yêu thích ${mau.ten}` : `Yêu thích ${mau.ten}`}
                    aria-pressed={yeuThich}
                    className={`absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-slate-200 transition active:scale-90 ${yeuThich ? 'text-red-500' : 'text-slate-500 hover:text-red-500'}`}
                >
                    <svg viewBox="0 0 24 24" fill={yeuThich ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                        <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2Z" />
                    </svg>
                </button>
            </div>

            {/* Thông tin */}
            <div className="mt-3 flex flex-1 flex-col border-t border-slate-100 pt-3">
                <p className="truncate text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {tenLoai(mau.loai)}
                    <span className="px-1.5 text-slate-300">·</span>
                    <span className="normal-case tracking-normal">{tenNganh(mau.nganh)}</span>
                </p>
                <h3 className="mt-1.5 line-clamp-2 min-h-[2lh] font-bold leading-snug text-slate-900">
                    <Link to={lienKet} className="hover:text-[#1863ff]">
                        {mau.ten}
                    </Link>
                </h3>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pt-3">
                    <p className="flex flex-wrap items-baseline gap-x-2">
                        <span className="so-tien whitespace-nowrap text-lg font-extrabold text-red-600">{dinhDangGia(mau.gia)}</span>
                        {khuyenMai && <span className="so-tien whitespace-nowrap text-sm text-slate-400 line-through">{dinhDangGia(mau.giaGoc)}</span>}
                    </p>
                    {danhGia.luot > 0 && (
                        <p className="flex items-center gap-1 text-xs text-slate-500">
                            <svg viewBox="0 0 24 24" className="h-4 w-4 text-amber-400" fill="currentColor" aria-hidden="true">
                                <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z" />
                            </svg>
                            <span className="font-semibold text-slate-700">{danhGia.diem.toFixed(1)}</span>({danhGia.luot})
                        </p>
                    )}
                </div>

                {/* 2 nút */}
                <div className="mt-3 grid grid-cols-2 gap-2">
                    <Link to={lienKet} className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-2 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[#1863ff]/40 hover:bg-blue-50 hover:text-[#1863ff]">
                        Xem chi tiết
                    </Link>
                    {daMua(mau.id) ? (
                        <Link to="/tai-khoan/don-hang" className="inline-flex items-center justify-center gap-1 rounded-xl bg-emerald-500 px-2 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-600">
                            ✓ Đã mua
                        </Link>
                    ) : (
                        <button type="button" onClick={() => themVaoGio(mau)} className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-400 px-2 py-2.5 text-sm font-bold text-blue-950 shadow-sm transition hover:bg-cyan-300 active:scale-95">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                                <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6.2" />
                                <circle cx="9.5" cy="19.5" r="1.3" />
                                <circle cx="17" cy="19.5" r="1.3" />
                            </svg>
                            Thêm giỏ
                        </button>
                    )}
                </div>
            </div>
        </article>
    );
}

// Mẫu liên quan: luôn đủ 4 mẫu (nếu có). Ưu tiên trùng cả lĩnh vực và loại website,
// thiếu thì lấy thêm mẫu cùng lĩnh vực, rồi mẫu cùng loại; cùng mức thì bán chạy trước.
// 4 thẻ / hàng (máy tính bảng 2, điện thoại 1); "Xem thêm" mở danh sách mẫu cùng loại website
function MauLienQuan({ mau }) {
    const { mauCoLuotBan } = useDonHang();
    const mucLienQuan = (m) => (m.nganh === mau.nganh && m.loai === mau.loai ? 3 : m.nganh === mau.nganh ? 2 : m.loai === mau.loai ? 1 : 0);
    const lienQuan = mauCoLuotBan
        .filter((m) => m.id !== mau.id && mucLienQuan(m) > 0)
        .sort((a, b) => mucLienQuan(b) - mucLienQuan(a) || b.luotBan - a.luotBan)
        .slice(0, 4);

    if (lienQuan.length === 0) return null;

    return (
        <section className="mt-14">
            <div className="flex items-end justify-between gap-3">
                <h2 className="text-xl font-extrabold text-[#1d4ed8] sm:text-2xl">Mẫu liên quan</h2>
                <Link to={`/mau-website?loai=${mau.loai}`} className="inline-flex items-center gap-1 text-sm font-bold text-[#1863ff] hover:underline">
                    Xem thêm
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                </Link>
            </div>
            {/* Khung xanh nhạt chứa các thẻ (cùng kiểu khung ở Trang chủ) */}
            <div className="mt-5 grid grid-cols-1 gap-4 rounded-3xl bg-[#eaf2ff] p-4 ring-4 ring-[#d6e6ff] sm:grid-cols-2 sm:p-6 lg:grid-cols-4 lg:gap-5 lg:p-7">
                {lienQuan.map((m) => (
                    <TheLienQuan key={m.id} mau={m} />
                ))}
            </div>
        </section>
    );
}

export default MauLienQuan;
