import { useRef } from 'react';
import { Link } from 'react-router-dom';
import DayThong from '../../components/giangsinh/DayThong';
import DayMai from '../../components/tet/DayMai';
import { LE_CUA_UU_DAI } from '../../utils/cheDoNoel';
import { docSuKien } from '../../data/suKienKM';
import TheMau from '../../components/sanpham/TheMau';
import { sapXepList } from '../../data/danhmuc';
import { MAU_CHON, MAU_THANH, MAU_THANH_UU_DAI } from './bannerDanhMuc';

// Tên ưu đãi hiện trên nhãn ở thanh kết quả (bấm ✕ để bỏ lọc ưu đãi)
const TEN_CO_DINH = { dacBiet: 'Siêu sale -50%', flashSale: 'Flash sale', blackFriday: 'Black Friday', giangSinh: 'Giáng Sinh', tet: 'Tết Đinh Mùi' };
// Sự kiện tự tạo (id sk-...): lấy tên sự kiện
const tenUuDai = (id) => TEN_CO_DINH[id] ?? docSuKien().find((k) => k.id === id)?.ten;

// Lần đầu hiện 9 mẫu (3 hàng x 3); ẩn bộ lọc thì 12 mẫu (3 hàng x 4).
// Mỗi lần bấm "Xem thêm" hiện thêm 24 mẫu (chia hết cho 3 và 4 nên luôn tròn hàng)
const SO_MAU_MOI_LAN = 9;
const SO_MAU_MOI_LAN_RONG = 12;
const SO_MAU_XEM_THEM = 24;

// Thanh trên: không bo góc. Máy tính: nền kéo tràn sang phải hết màn hình,
// bên trái kéo qua khe 32px cho sát khung Bộ lọc
// anLoc (bộ lọc đang ẩn): nền kéo tràn cả sang trái tới mép màn hình, giống bên phải
const thanhTran = (anLoc) => `relative isolate rounded-none lg:border-transparent lg:bg-transparent lg:before:absolute lg:before:-inset-y-px ${anLoc ? 'lg:before:-left-[100vw]' : 'lg:before:-left-8'} lg:before:-right-[100vw] lg:before:-z-10 lg:before:border-y lg:before:content-['']`;

// 5. DANH SÁCH MẪU
// dsMau: mẫu chưa mua (đã bỏ mẫu tài khoản đã mua), soDaMua: số mẫu bị ẩn vì đã mua
// uuDai: ưu đãi đang lọc ('' = không), onBoUuDai: bỏ lọc ưu đãi
function DanhSachMau({ ketQua, uuDai, onBoUuDai, tuKhoa, onXoaTuKhoa, sapXep, setSapXep, soLocDangBat, onBatTatBoLoc, onXoaTatCa, dsMau, soDaMua, trang, setTrang, anLoc, onHienLoc }) {
    const dauDanhSach = useRef(null);
    const le = LE_CUA_UU_DAI[uuDai]; // đang ở chế độ Noel / Tết
    const moiLan = anLoc ? SO_MAU_MOI_LAN_RONG : SO_MAU_MOI_LAN;
    // Ẩn bộ lọc: máy tính lớn 4 mẫu / hàng
    const luoi = `grid gap-x-8 gap-y-10 sm:grid-cols-2 ${anLoc ? 'lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-6' : 'xl:grid-cols-3'}`;
    // Đang lọc ưu đãi thì thanh kết quả đổi màu theo sự kiện, còn lại giữ màu xanh mặc định
    const mauThanh = MAU_THANH_UU_DAI[uuDai] ?? MAU_THANH;
    // Không có kết quả thì gợi ý 3 mẫu bán chạy (trong số mẫu chưa mua)
    const goiY = [...dsMau].sort((a, b) => b.luotBan - a.luotBan).slice(0, 3);

    // "trang" = số lần đã hiện (lần đầu 9 / 12 mẫu, mỗi lần sau thêm 24); bấm Xem thêm thì cộng 1, đổi bộ lọc thì về 1
    const mauHienThi = ketQua.slice(0, moiLan + (Math.max(1, trang) - 1) * SO_MAU_XEM_THEM);
    const conLai = ketQua.length - mauHienThi.length;

    return (
        <div ref={dauDanhSach} className="min-w-0 scroll-mt-24 pb-8">
            {/* 5.1 Thanh trên: khung ngang mỏng viền xanh, số kết quả bên trái, sắp xếp bên phải */}
            <div className={`thanh-ket-qua mb-4 flex ${le ? 'mt-8 sm:mt-10' : ''} flex-wrap items-center justify-between gap-x-3 gap-y-2 border px-3 py-2 ${mauThanh} ${thanhTran(anLoc)}`}>
                {le && (le === 'tet' ? <DayMai /> : <DayThong />)}
                <div className="flex flex-wrap items-center gap-2 text-sm">
                    {/* Bộ lọc đang ẩn (máy tính): nút hiện lại, nằm bên trái đúng chỗ bộ lọc cũ */}
                    {anLoc && (
                        <button
                            type="button"
                            onClick={onHienLoc}
                            className="hidden items-center gap-2 rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 lg:mr-2 lg:flex"
                        >
                            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-4 w-4" aria-hidden="true">
                                <path d="M3 5h14M6 10h8M8.5 15h3" />
                            </svg>
                            Hiện bộ lọc
                            {soLocDangBat > 0 && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-xs text-white">{soLocDangBat}</span>}
                        </button>
                    )}
                    <span>
                        Tìm thấy <strong className="font-extrabold">{ketQua.length}</strong> mẫu website
                    </span>
                    {/* Nhãn ưu đãi đang lọc, bấm để bỏ */}
                    {tenUuDai(uuDai) && (
                        <button
                            type="button"
                            onClick={onBoUuDai}
                            className={`rounded-full border px-3 py-1 text-xs font-medium transition ${uuDai === 'flashSale' ? 'border-[#fbd43b] bg-[#fbd43b] font-bold text-[#1f277d] hover:border-amber-300 hover:bg-amber-300' : uuDai === 'blackFriday' ? 'border-[#22e3ff] bg-[#22e3ff] font-bold text-[#03185a] hover:border-[#5aecff] hover:bg-[#5aecff]' : 'border-slate-300 bg-white text-slate-600 hover:border-red-300 hover:text-red-600'}`}
                        >
                            Ưu đãi: {tenUuDai(uuDai)} ✕
                        </button>
                    )}
                    {/* Nhãn từ khóa, bấm để bỏ */}
                    {tuKhoa && (
                        <button
                            type="button"
                            onClick={onXoaTuKhoa}
                            className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-red-300 hover:text-red-600"
                        >
                            Từ khóa: "{tuKhoa}" ✕
                        </button>
                    )}
                    {/* Có mẫu bị ẩn vì đã mua thì nói rõ, kèm link tới nơi xem lại các mẫu đó */}
                    {soDaMua > 0 && (
                        <span className="text-xs opacity-80">
                            · Đã ẩn {soDaMua} mẫu bạn đã mua{' '}
                            <Link to="/tai-khoan/don-hang" className="font-semibold underline underline-offset-2 hover:no-underline">
                                Xem đơn hàng
                            </Link>
                        </span>
                    )}
                </div>

                <div className="flex w-full items-center gap-2 sm:w-auto">
                    {/* Nút Bộ lọc (điện thoại, máy tính bảng) */}
                    <button
                        type="button"
                        onClick={onBatTatBoLoc}
                        className="flex items-center gap-2 rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 lg:hidden"
                    >
                        Bộ lọc
                        {soLocDangBat > 0 && (
                            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-xs text-white">
                                {soLocDangBat}
                            </span>
                        )}
                    </button>

                    <label className="ml-auto flex items-center gap-2 text-sm">
                        <span className="hidden sm:inline">Sắp xếp:</span>
                        {/* Ô chọn: bỏ mũi tên mặc định của trình duyệt, thay bằng mũi tên tròn nhỏ bên phải cho gọn đẹp */}
                        <span className="relative">
                            <select
                                value={sapXep}
                                onChange={(e) => setSapXep(e.target.value)}
                                className="min-w-44 cursor-pointer appearance-none rounded-full bg-white py-1.5 pl-4 pr-10 text-sm font-semibold text-slate-800 shadow-sm shadow-blue-950/15 outline-none ring-1 ring-black/5 transition hover:shadow-md focus:ring-2 focus:ring-blue-950/30"
                            >
                                {sapXepList.filter((s) => tuKhoa || s.id !== 'phu-hop').map((s) => (
                                    <option key={s.id} value={s.id}>
                                        {s.ten}
                                    </option>
                                ))}
                            </select>
                            <span className="pointer-events-none absolute right-1.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-blue-100 text-blue-700" aria-hidden="true">
                                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                                    <path d="m5.5 8 4.5 4.5L14.5 8" />
                                </svg>
                            </span>
                        </span>
                    </label>
                </div>
            </div>

            {/* 5.2 Lưới mẫu, rỗng thì báo + gợi ý */}
            {ketQua.length === 0 ? (
                <div>
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-12 text-center">
                        <p className="font-medium text-slate-700">Không tìm thấy mẫu phù hợp</p>
                        <p className="mt-1 text-sm text-slate-500">Thử từ khóa ngắn hơn (ví dụ "bán hàng", "y tế") hoặc xóa bớt bộ lọc.</p>
                        <button
                            type="button"
                            onClick={onXoaTatCa}
                            className={`mt-4 rounded-lg px-4 py-2 text-sm font-bold shadow-md transition hover:brightness-110 active:scale-95 ${MAU_CHON}`}
                        >
                            Xóa tất cả bộ lọc
                        </button>
                    </div>

                    <h3 className="mb-3 mt-8 text-base font-bold text-slate-900">Có thể bạn quan tâm</h3>
                    <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                        {goiY.map((m) => (
                            <TheMau key={m.id} mau={m} />
                        ))}
                    </div>
                </div>
            ) : (
                <>
                    <div className={luoi}>
                        {mauHienThi.map((m) => (
                            <TheMau key={m.id} mau={m} blackFriday={uuDai === 'blackFriday'} />
                        ))}
                    </div>

                    {/* 5.3 Cuối danh sách: số mẫu đang hiện + thanh tiến độ, nút Xem thêm / Thu gọn;
                        banner "Chưa tìm được mẫu ưng ý?" ở BannerCuoi.jsx (rộng hết màn hình) */}
                    <div className="mt-12 mb-4">
                    <div className="flex flex-col items-center gap-3">
                        <p className="text-sm text-slate-500">
                            Đang hiện <strong className="text-slate-800">{mauHienThi.length}</strong> / {ketQua.length} mẫu
                        </p>
                        <span className="h-1.5 w-56 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
                            <span className="block h-full rounded-full bg-[#e8443a] transition-[width] duration-500" style={{ width: `${(mauHienThi.length / Math.max(1, ketQua.length)) * 100}%` }} />
                        </span>
                        {conLai > 0 && (
                            <button
                                type="button"
                                onClick={() => setTrang(Math.max(1, trang) + 1)}
                                className="flex items-center gap-2 rounded-full border-[3px] border-white bg-[#e8443a] px-7 py-3 text-sm font-bold text-white shadow-md shadow-red-600/30 transition hover:-translate-y-0.5 hover:shadow-lg hover:bg-[#d63a30] hover:shadow-red-600/40 active:scale-95"
                            >
                                Xem thêm {Math.min(conLai, SO_MAU_XEM_THEM)} mẫu
                                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                                    <path d="m5.5 8 4.5 4.5L14.5 8" />
                                </svg>
                            </button>
                        )}
                        {conLai === 0 && ketQua.length > moiLan && (
                            <button
                                type="button"
                                onClick={() => {
                                    setTrang(1);
                                    dauDanhSach.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                }}
                                className="flex items-center gap-2 rounded-full border-[3px] border-white bg-[#e8443a] px-7 py-3 text-sm font-bold text-white shadow-md shadow-red-600/30 transition hover:-translate-y-0.5 hover:shadow-lg hover:bg-[#d63a30] hover:shadow-red-600/40 active:scale-95"
                            >
                                Thu gọn
                                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                                    <path d="m5.5 12 4.5-4.5 4.5 4.5" />
                                </svg>
                            </button>
                        )}
                    </div>
                    </div>
                </>
            )}
        </div>
    );
}

export default DanhSachMau;
