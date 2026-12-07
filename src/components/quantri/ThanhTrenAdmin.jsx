import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { layKhachHang } from '../../data/thongKe';
import { tatCaMau } from '../../data/mauWeb';
import { boDau, dinhDangGia } from '../../utils/chuyenDoi';
import { KHOA_PHIEU, SU_KIEN_DOI_PHIEU, docPhieu } from '../../utils/phieuHoTro';
import { useDongBo } from '../../utils/useDongBo';
import { KHOA_YEU_CAU, SU_KIEN_DOI, docYeuCau } from '../../utils/yeuCauDichVu';
import { KHOA_LIEN_HE, SU_KIEN_LIEN_HE, docLienHe, laGapLienHe } from '../../utils/lienHe';
import AnhDaiDien from '../chung/AnhDaiDien';

// Thanh trên khu quản trị (bên phải): ô tìm kiếm chung, chuông thông báo, tin nhắn, khung tài khoản.
//  - Tìm: gợi ý mẫu / đơn hàng / khách hàng; bấm 1 dòng mở trang tương ứng với ?tim= điền sẵn vào ô tìm của trang đó
//  - Chuông: đơn chờ xác nhận thanh toán + yêu cầu dịch vụ khách mới gửi (số đỏ = tổng)
//  - Tin nhắn: 5 cuộc chat gần nhất, số đỏ = số cuộc khách vừa nhắn chưa xem
//  - Tài khoản: ảnh, tên, "Quản trị viên", mũi tên mở menu (Về trang bán hàng, Đăng xuất)

function Icon({ d, className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 24 24" className={`flex-none ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={d} />
        </svg>
    );
}

const gioNgan = (iso) => {
    const d = new Date(iso);
    return d.toDateString() === new Date().toDateString()
        ? d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
        : d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
};

// Bấm ra ngoài / Esc / đổi trang thì đóng hộp xổ xuống
function useHopXo() {
    const [mo, setMo] = useState(false);
    const vung = useRef(null);
    const { pathname, search } = useLocation();
    useEffect(() => setMo(false), [pathname, search]);
    useEffect(() => {
        if (!mo) return undefined;
        const bam = (e) => !vung.current?.contains(e.target) && setMo(false);
        const phim = (e) => e.key === 'Escape' && setMo(false);
        document.addEventListener('mousedown', bam);
        document.addEventListener('keydown', phim);
        return () => {
            document.removeEventListener('mousedown', bam);
            document.removeEventListener('keydown', phim);
        };
    }, [mo]);
    return { mo, setMo, vung };
}

const HOP = 'tb-truot absolute right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl';
const SO_DO = 'absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-bold text-white';
const NUT_ICON = 'nut-tren relative rounded-md p-2.5 text-[#c9ccd3] transition hover:bg-white/10 hover:text-white';

// 1. Ô TÌM KIẾM CHUNG
function OTimAdmin() {
    const { donHang, donChoXacNhan } = useDonHang();
    const { taiKhoan } = useTaiKhoan();
    const navigate = useNavigate();
    const [tu, setTu] = useState('');
    const { mo, setMo, vung } = useHopXo();

    const k = boDau(tu.trim());
    const khop = (s) => boDau(s).includes(k);
    const nhom = k
        ? [
              { ten: 'Mẫu website', to: '/admin/mau-website', ds: tatCaMau.filter((m) => khop(`${m.ten} ${m.id}`)).slice(0, 4).map((m) => ({ khoa: m.id, tim: m.ten, chinh: m.ten, phu: dinhDangGia(m.gia), anh: m.anh?.[0] })) },
              {
                  ten: 'Đơn hàng',
                  to: '/admin/don-hang',
                  ds: [...donChoXacNhan, ...[...donHang].reverse()]
                      .filter((d) => khop(`${d.ma} ${d.nguoiMua?.hoTen ?? ''} ${d.email ?? ''}`))
                      .slice(0, 4)
                      .map((d) => ({ khoa: d.ma, tim: d.ma, chinh: d.ma, phu: `${d.nguoiMua?.hoTen ?? d.email ?? ''}${d.trangThai === 'cho-xac-nhan' ? ' · Chờ xác nhận' : ''}` })),
              },
              { ten: 'Khách hàng', to: '/admin/khach-hang', ds: layKhachHang(donHang, taiKhoan).filter((c) => khop(`${c.hoTen ?? ''} ${c.email ?? ''} ${c.sdt ?? ''}`)).slice(0, 4).map((c) => ({ khoa: c.email, tim: c.email, chinh: c.hoTen || c.email, phu: c.email })) },
          ].filter((n) => n.ds.length)
        : [];

    const di = (to, tim) => {
        navigate(`${to}?tim=${encodeURIComponent(tim)}`);
        setTu('');
        setMo(false);
    };

    return (
        <div ref={vung} className="relative mr-auto hidden w-full max-w-md md:block">
            <form
                role="search"
                onSubmit={(e) => {
                    e.preventDefault();
                    if (nhom[0]) di(nhom[0].to, tu.trim());
                }}
            >
                <label className="relative block">
                    <span className="sr-only">Tìm sản phẩm, đơn hàng, khách hàng</span>
                    {/* Cùng kiểu ô tìm kiếm trên menu trang bán hàng (OTimKiem gon): rê chuột / bấm vào thì viền xanh ngọc phát sáng */}
                    <input
                        type="search"
                        value={tu}
                        onChange={(e) => { setTu(e.target.value); setMo(true); }}
                        onFocus={() => setMo(true)}
                        placeholder="Tìm sản phẩm, đơn hàng, khách hàng..."
                        className="h-12 w-full rounded-sm border border-[#3a3d46] bg-[#1c1e24] pl-5 pr-14 text-sm font-semibold text-white outline-none placeholder:text-[#c9ccd3] ring-0 transition placeholder:text-slate-400 hover:shadow-[0_0_16px_rgba(34,211,238,0.6)] hover:ring-2 hover:ring-cyan-300 focus:shadow-[0_0_16px_rgba(34,211,238,0.6)] focus:ring-2 focus:ring-cyan-300 sm:text-base"
                    />
                </label>
                {/* Nút kính lúp tròn xanh ngọc bên phải */}
                <button
                    type="submit"
                    aria-label="Tìm kiếm"
                    className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-[#c9ccd3] transition hover:text-white"
                >
                    <Icon d="M21 21l-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z" className="h-5 w-5" />
                </button>
            </form>
            {/* Ô trống mà đang bấm vào: bung khung gợi ý nhanh (như ô tìm kiếm trang bán hàng) */}
            {mo && !k && (
                <div className={`${HOP} left-0 w-full border-2 border-cyan-400 px-4 py-3`}>
                    {/* Đi nhanh tới các mục hay xem */}
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Truy cập nhanh</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                        {[
                            { ten: `Đơn chờ xác nhận (${donChoXacNhan.length})`, to: '/admin/don-hang' },
                            { ten: 'Mẫu website', to: '/admin/mau-website' },
                            { ten: 'Khách hàng', to: '/admin/khach-hang' },
                            { ten: 'Khuyến mãi', to: '/admin/khuyen-mai' },
                        ].map((x) => (
                            <button
                                key={x.to}
                                type="button"
                                onClick={() => {
                                    navigate(x.to);
                                    setMo(false);
                                }}
                                className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700 transition hover:bg-cyan-100 hover:text-blue-900"
                            >
                                {x.ten}
                            </button>
                        ))}
                    </div>
                    {/* 4 đơn mới nhất: bấm là mở trang Đơn hàng tìm sẵn mã đơn đó */}
                    {donHang.length > 0 && (
                        <>
                            <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">Đơn gần đây</p>
                            <div className="mt-1 -mx-2">
                                {[...donChoXacNhan, ...[...donHang].reverse()].slice(0, 4).map((d) => (
                                    <button key={d.ma} type="button" onClick={() => di('/admin/don-hang', d.ma)} className="flex w-full items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-left transition hover:bg-slate-100">
                                        <span className="min-w-0 truncate text-sm">
                                            <b className="font-semibold text-slate-800">{d.ma}</b>
                                            <span className="text-slate-500"> · {d.nguoiMua?.hoTen ?? d.email ?? ''}</span>
                                        </span>
                                        {d.trangThai === 'cho-xac-nhan' && <span className="flex-none rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-700">Chờ xác nhận</span>}
                                    </button>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            )}
            {mo && k && (
                <div className={`${HOP} left-0 w-full border-2 border-cyan-400`}>
                    {nhom.length === 0 ? (
                        <p className="px-4 py-6 text-center text-sm text-slate-500">Không tìm thấy kết quả cho "{tu.trim()}"</p>
                    ) : (
                        <div className="max-h-[26rem] overflow-y-auto py-1">
                            {nhom.map((n) => (
                                <div key={n.ten} className="py-1">
                                    <p className="px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-600">{n.ten}</p>
                                    {n.ds.map((x) => (
                                        <button key={x.khoa} type="button" onClick={() => di(n.to, x.tim)} className="flex w-full items-center gap-3 px-4 py-2 text-left transition hover:bg-slate-100">
                                            {x.anh && <img src={x.anh} alt="" className="h-8 w-12 flex-none rounded object-cover object-top" />}
                                            <span className="min-w-0">
                                                <span className="block truncate text-sm font-semibold text-slate-800">{x.chinh}</span>
                                                <span className="block truncate text-xs text-slate-500">{x.phu}</span>
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

// 2. CHUÔNG THÔNG BÁO
function ChuongThongBao() {
    const { donChoXacNhan } = useDonHang();
    const [yeuCau, setYeuCau] = useState(docYeuCau);
    useDongBo(KHOA_YEU_CAU, SU_KIEN_DOI, () => setYeuCau(docYeuCau()));
    // Yêu cầu liên hệ khách gửi (trang Liên hệ) mà chưa gọi lại
    const [lienHe, setLienHe] = useState(docLienHe);
    useDongBo(KHOA_LIEN_HE, SU_KIEN_LIEN_HE, () => setLienHe(docLienHe()));
    const { mo, setMo, vung } = useHopXo();

    const ds = [
        ...donChoXacNhan.map((d) => ({ khoa: d.ma, to: '/admin/don-hang', chu: `Đơn ${d.ma} chờ xác nhận thanh toán`, phu: `${d.nguoiMua?.hoTen ?? d.email ?? ''}`, luc: d.ngay, mau: 'bg-amber-400' })),
        ...yeuCau.filter((y) => y.moiChoAdmin).map((y) => ({ khoa: y.ma, to: '/admin/yeu-cau-dich-vu', chu: `Yêu cầu mới: ${y.dichVu}`, phu: `${y.hoTen} · ${y.ma}`, luc: y.ngay, mau: 'bg-violet-400' })),
        // Khách liên hệ chưa gọi lại → về Tổng quan, cuộn tới bảng Yêu cầu liên hệ; cần xử lý trước (khách đã mua gặp lỗi) chấm cam
        ...lienHe
            .filter((x) => x.trangThai !== 'da-lien-he')
            .map((x) => ({ khoa: x.ma, to: '/admin#yeu-cau-lien-he', chu: `${x.hoTen} cần liên hệ: ${x.dichVu}`, phu: `${x.sdt} · ${x.ma}`, luc: x.luc, mau: laGapLienHe(x) ? 'bg-orange-500' : 'bg-sky-400' })),
    ].sort((a, b) => String(b.luc).localeCompare(String(a.luc)));

    return (
        <div ref={vung} className="relative">
            <button type="button" onClick={() => setMo(!mo)} aria-label={`Thông báo (${ds.length} mới)`} aria-expanded={mo} className={NUT_ICON}>
                <Icon d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0" className="h-6 w-6" />
                {ds.length > 0 && <span className={SO_DO} style={{ color: '#fff' }}>{ds.length > 9 ? '9+' : ds.length}</span>}
            </button>
            {mo && (
                <div className={`${HOP} w-[22rem] max-sm:fixed max-sm:inset-x-3 max-sm:top-[4.5rem] max-sm:mt-0 max-sm:w-auto`}>
                    <p className="border-b border-slate-200 px-4 py-3 text-sm font-bold text-slate-900">Thông báo ({ds.length})</p>
                    <div className="max-h-80 overflow-y-auto">
                        {ds.length === 0 && <p className="px-4 py-8 text-center text-sm text-slate-400">Không có thông báo mới</p>}
                        {ds.map((t) => (
                            <Link key={t.khoa} to={t.to} className="flex gap-3 px-4 py-3 transition hover:bg-slate-100">
                                <span className={`mt-1.5 h-2 w-2 flex-none rounded-full ${t.mau}`} />
                                <span className="min-w-0 flex-1">
                                    <span className="line-clamp-2 text-sm text-slate-800">{t.chu}</span>
                                    <span className="block truncate text-xs text-slate-500">{t.phu}{t.luc ? ` · ${gioNgan(t.luc)}` : ''}</span>
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

// 3. TIN NHẮN
function NutTinNhan() {
    const [phieu, setPhieu] = useState(docPhieu);
    useDongBo(KHOA_PHIEU, SU_KIEN_DOI_PHIEU, () => setPhieu(docPhieu()));
    const { mo, setMo, vung } = useHopXo();
    const soMoi = phieu.filter((p) => p.moiChoAdmin).length;
    const ganDay = [...phieu].sort((a, b) => String(b.traoDoi.at(-1)?.luc).localeCompare(String(a.traoDoi.at(-1)?.luc))).slice(0, 5);

    return (
        <div ref={vung} className="relative">
            <button type="button" onClick={() => setMo(!mo)} aria-label={`Tin nhắn (${soMoi} chưa đọc)`} aria-expanded={mo} className={NUT_ICON}>
                <Icon d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12Z" className="h-6 w-6" />
                {soMoi > 0 && <span className={SO_DO} style={{ color: '#fff' }}>{soMoi > 9 ? '9+' : soMoi}</span>}
            </button>
            {mo && (
                <div className={`${HOP} w-[22rem] max-sm:fixed max-sm:inset-x-3 max-sm:top-[4.5rem] max-sm:mt-0 max-sm:w-auto`}>
                    <p className="border-b border-slate-200 px-4 py-3 text-sm font-bold text-slate-900">Tin nhắn hỗ trợ</p>
                    <div className="max-h-80 overflow-y-auto">
                        {ganDay.length === 0 && <p className="px-4 py-8 text-center text-sm text-slate-400">Chưa có tin nhắn nào</p>}
                        {ganDay.map((p) => {
                            const cuoi = p.traoDoi.at(-1);
                            return (
                                <Link key={p.ma} to={`/admin/phieu-ho-tro?ma=${p.ma}`} className={`flex gap-3 px-4 py-3 transition hover:bg-slate-100 ${p.moiChoAdmin ? 'bg-red-500/[0.06]' : ''}`}>
                                    <span className="min-w-0 flex-1">
                                        <span className="flex items-baseline justify-between gap-2">
                                            <span className={`truncate text-sm ${p.moiChoAdmin ? 'font-bold text-slate-900' : 'font-semibold text-slate-800'}`}>{p.hoTen}</span>
                                            <span className="flex-none text-xs text-slate-400">{cuoi && gioNgan(cuoi.luc)}</span>
                                        </span>
                                        <span className={`block truncate text-xs ${p.moiChoAdmin ? 'text-red-700' : 'text-slate-500'}`}>
                                            {cuoi?.ai === 'admin' && !cuoi.heThong ? 'Bạn: ' : ''}
                                            {cuoi?.thuHoi ? 'Tin nhắn đã được thu hồi' : cuoi?.noiDung}
                                        </span>
                                    </span>
                                    {p.moiChoAdmin && <span className="mt-1.5 h-2 w-2 flex-none rounded-full bg-red-500" />}
                                </Link>
                            );
                        })}
                    </div>
                    <Link to="/admin/phieu-ho-tro" className="block border-t border-slate-200 px-4 py-3 text-center text-sm font-semibold text-blue-600 transition hover:bg-slate-100">
                        Xem tất cả tin nhắn
                    </Link>
                </div>
            )}
        </div>
    );
}

// 4. KHUNG TÀI KHOẢN
function MenuTaiKhoan({ user, onDangXuat }) {
    const { mo, setMo, vung } = useHopXo();
    return (
        <div ref={vung} className="relative">
            <button type="button" onClick={() => setMo(!mo)} aria-expanded={mo} aria-label="Menu tài khoản" className="nut-tren flex items-center gap-3 rounded-md py-1 pl-1 pr-2 transition hover:bg-white/10">
                <AnhDaiDien user={user} className="h-10 w-10 text-sm sm:h-11 sm:w-11" />
                <span className="hidden text-left leading-tight sm:block">
                    <span className="block text-sm font-bold text-white sm:text-base">{user.hoTen}</span>
                    <span className="block text-xs text-[#9ca0aa] sm:text-sm">Quản trị viên</span>
                </span>
                <Icon d="m6 9 6 6 6-6" className={`hidden h-4 w-4 text-[#9ca0aa] transition sm:block ${mo ? 'rotate-180' : ''}`} />
            </button>
            {mo && (
                // Cùng kiểu menu tài khoản trang bán hàng (Header.jsx): nền navy, vạch xanh ngọc trên, mục rê chuột nền xanh dương
                <div className="menu-tk tb-truot absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-xl border-t-2 border-cyan-400 bg-[#0b1f4d] py-1.5 shadow-xl shadow-black/30">
                    <div className="border-b border-white/10 px-4 pb-2.5 pt-1.5">
                        <p className="truncate text-sm font-bold text-white">{user.hoTen}</p>
                        <p className="truncate text-xs text-blue-200/70">{user.email}</p>
                    </div>
                    <Link to="/" className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-cyan-300 transition hover:bg-blue-600 hover:text-white">
                        <Icon d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10" className="h-4 w-4" />
                        Về trang chủ
                    </Link>
                    <button
                        type="button"
                        onClick={() => { setMo(false); onDangXuat(); }}
                        className="mt-1 flex w-full items-center gap-3 border-t border-white/10 px-4 pb-1.5 pt-2.5 text-sm font-semibold text-red-400 transition hover:text-red-300"
                    >
                        <Icon d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l4-4-4-4M14 12H4" className="h-4 w-4" />
                        Đăng xuất
                    </button>
                </div>
            )}
        </div>
    );
}

function ThanhTrenAdmin({ user, onDangXuat, toi = true, onDoiGiaoDien }) {
    return (
        <div className="relative ml-auto flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-3">
            <OTimAdmin />
            {/* Công tắc giao diện tối / sáng: núm tròn trượt, tối = mặt trăng, sáng = mặt trời */}
            <button
                type="button"
                role="switch"
                aria-checked={toi}
                onClick={onDoiGiaoDien}
                aria-label={toi ? 'Đang giao diện tối, bấm để chuyển sang sáng' : 'Đang giao diện sáng, bấm để chuyển sang tối'}
                title={toi ? 'Giao diện tối' : 'Giao diện sáng'}
                className={`cong-tac relative flex h-8 w-16 flex-none items-center rounded-full p-1 transition-colors duration-300 ${toi ? 'bg-[#1e3a8a]' : 'bg-[#fcd34d]'}`}
            >
                <span className={`flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300 ${toi ? 'translate-x-8' : 'translate-x-0'}`}>
                    {toi ? (
                        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#1e3a8a]" fill="currentColor" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" /></svg>
                    ) : (
                        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#f59e0b]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
                    )}
                </span>
            </button>
            <ChuongThongBao />
            <NutTinNhan />
            <span className="mx-1 hidden h-6 w-px bg-[#3a3d46] sm:block" aria-hidden="true" />
            <MenuTaiKhoan user={user} onDangXuat={onDangXuat} />
        </div>
    );
}

export default ThanhTrenAdmin;
