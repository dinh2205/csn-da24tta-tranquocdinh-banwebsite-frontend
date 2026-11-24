import { useEffect, useState } from 'react';
import bannerSieuSale from '../../assets/banner-sieu-sale-trang-chu.webp';
import bannerBlackFriday from '../../assets/banner-black-friday-ngang.webp';
import bannerFlashSale from '../../assets/banner-flash-sale.webp';
import mauWeb from '../../data/mauWeb';
import { chuTren, chuaKetThuc, docSuKien, luuSuaGoc, luuSuKien, nenAnh, nenKhoi } from '../../data/suKienKM';

// Sự kiện CÓ SẴN (suKien.coSan): banner gốc khi chưa đổi, và phần nào sửa được
//   thoiGian: chọn ngày giờ · mau: chọn mẫu + % giảm. Màu chủ đề / logo nhãn không áp cho sự kiện có sẵn (đã có giao diện riêng)
const BANNER_GOC = { 'sieu-sale': bannerSieuSale, 'black-friday': bannerBlackFriday, 'flash-sale': bannerFlashSale };
const SUA_DUOC = {
    'sieu-sale': { thoiGian: true, mau: false, ghiChu: 'Mẫu Siêu sale là các mẫu đang giảm đúng 50%. Muốn thêm / bớt mẫu thì sửa giá mẫu ở trang Mẫu website.' },
    'black-friday': { thoiGian: true, mau: true, ghiChu: 'Trong thời gian Black Friday, giá các mẫu đã chọn tự giảm đúng % ở trên so với giá gốc.' },
    'flash-sale': { thoiGian: false, mau: false, ghiChu: 'Flash sale tự chạy mỗi ngày và tự đổi 5 mẫu giảm giá (mẫu giảm từ 29% trở xuống), nên không chọn thời gian hay mẫu.' },
};
import { boDau, dinhDangGia } from '../../utils/chuyenDoi';
import ONgayGio from '../bieumau/ONgayGio';

// Hộp TẠO / SỬA SỰ KIỆN KHUYẾN MÃI theo chủ đề (trang /admin/khuyen-mai).
// Admin đặt tên, tải banner + logo nhãn, chọn ngày, % giảm (áp thẳng vào giá mẫu trong thời gian sự kiện),
// màu nền + màu nhấn của khối Khuyến mãi ở Trang chủ, màu khung thẻ mẫu, chọn các mẫu áp dụng. Có khung xem trước màu ngay trong hộp. Lưu xong Trang chủ đổi theo liền.
//   suKien: sự kiện đang sửa (null = tạo mới); onDong(thongBao?)

// Bộ màu gợi ý theo chủ đề: [tên, màu nền, màu nhấn, màu khung thẻ]
const BO_MAU = [
    ['Xanh dương', '#1d6fe0', '#ffffff', '#38bdf8'],
    ['Đêm Black Friday', '#05247a', '#22e3ff', '#0b47c4'],
    ['20/11 – Tri ân', '#0f766e', '#fde047', '#14b8a6'],
    ['Tết – Đỏ vàng', '#b91c1c', '#facc15', '#dc2626'],
    ['Noel', '#14532d', '#f87171', '#15803d'],
    ['Hồng ngọt', '#db2777', '#ffffff', '#f472b6'],
];

const homNay = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

function HopSuKien({ suKien, onDong }) {
    const coSan = suKien?.coSan ? SUA_DUOC[suKien.id] : null;
    const [ten, setTen] = useState(suKien?.ten ?? '');
    const [anh, setAnh] = useState(suKien?.anh ?? (coSan ? BANNER_GOC[suKien.id] : ''));
    const [batDau, setBatDau] = useState(suKien?.batDau ?? homNay());
    const [ketThuc, setKetThuc] = useState(suKien?.ketThuc ?? homNay());
    const [gioBatDau, setGioBatDau] = useState(suKien?.gioBatDau || '00:00');
    const [gioKetThuc, setGioKetThuc] = useState(suKien?.gioKetThuc || '23:59');
    const [giam, setGiam] = useState(String(suKien?.giam ?? ''));
    const [mauNen, setMauNen] = useState(suKien?.mauNen ?? BO_MAU[0][1]);
    const [mauNhan, setMauNhan] = useState(suKien?.mauNhan ?? BO_MAU[0][2]);
    const [mauThe, setMauThe] = useState(suKien?.mauThe ?? BO_MAU[0][3]);
    const [anhNhan, setAnhNhan] = useState(suKien?.anhNhan ?? '');
    const [dsMau, setDsMau] = useState(suKien?.dsMau ?? []);
    // Mẫu đã thuộc sự kiện tự tạo khác (chưa kết thúc): không chọn được, mỗi mẫu chỉ ở 1 sự kiện
    const [mauSuKienKhac] = useState(() => {
        const bang = {};
        docSuKien()
            .filter((s) => s.id !== suKien?.id && chuaKetThuc(s))
            .forEach((s) => (s.dsMau ?? []).forEach((id) => (bang[id] ??= s.ten)));
        return bang;
    });
    const [tat, setTat] = useState(!!suKien?.tat);
    const [tim, setTim] = useState('');
    const [loi, setLoi] = useState('');
    const [dangNen, setDangNen] = useState(false);

    useEffect(() => {
        const phim = (e) => e.key === 'Escape' && onDong();
        document.addEventListener('keydown', phim);
        return () => document.removeEventListener('keydown', phim);
    }, [onDong]);

    // Chọn ảnh: banner (rộng tối đa 2400px) hoặc logo nhãn (tối đa 600px, giữ nền trong suốt)
    const chonAnh = (datAnh, rong) => async (e) => {
        const tep = e.target.files?.[0];
        e.target.value = '';
        if (!tep) return;
        setDangNen(true);
        setLoi('');
        try {
            datAnh((await nenAnh(tep, rong)).anh);
        } catch (l) {
            setLoi(l.message);
        }
        setDangNen(false);
    };

    const luu = () => {
        if (!ten.trim()) return setLoi('Nhập tên sự kiện');
        if (!anh) return setLoi('Tải banner cho sự kiện');
        // Sự kiện có sẵn: chỉ lưu phần sửa được, ghi đè lên bản gốc (banner gốc thì không lưu lại cho nhẹ bộ nhớ)
        if (coSan) {
            if (coSan.thoiGian && `${ketThuc}T${gioKetThuc}` <= `${batDau}T${gioBatDau}`) return setLoi('Thời gian kết thúc phải sau thời gian bắt đầu');
            if (coSan.mau && dsMau.length === 0) return setLoi('Chọn ít nhất 1 mẫu áp dụng');
            const sua = {
                ten: ten.trim(),
                ...(anh !== BANNER_GOC[suKien.id] && { anh }),
                ...(coSan.thoiGian && { batDau, gioBatDau, ketThuc, gioKetThuc }),
                ...(coSan.mau && { giam: Math.min(100, Number(giam) || 0), dsMau }),
                tat,
            };
            if (!luuSuaGoc(suKien.id, sua)) return setLoi('Không lưu được: ảnh banner quá nặng so với bộ nhớ trình duyệt. Thử ảnh nhỏ hơn.');
            return onDong('Đã lưu sự kiện, Trang chủ đã cập nhật');
        }
        if (!batDau || !ketThuc || !gioBatDau || !gioKetThuc) return setLoi('Chọn đủ ngày và giờ bắt đầu, kết thúc');
        if (`${ketThuc}T${gioKetThuc}` <= `${batDau}T${gioBatDau}`) return setLoi('Thời gian kết thúc phải sau thời gian bắt đầu');
        if (dsMau.length === 0) return setLoi('Chọn ít nhất 1 mẫu áp dụng');
        const moi = { id: suKien?.id ?? `sk-${Date.now().toString(36)}`, ten: ten.trim(), anh, batDau, gioBatDau, ketThuc, gioKetThuc, giam: Math.min(100, Number(giam) || 0), mauNen, mauNhan, mauThe, anhNhan, dsMau, tat };
        const ds = docSuKien();
        const ok = luuSuKien(suKien ? ds.map((s) => (s.id === suKien.id ? moi : s)) : [...ds, moi]);
        if (!ok) return setLoi('Không lưu được: ảnh banner quá nặng so với bộ nhớ trình duyệt. Thử ảnh nhỏ hơn.');
        onDong(suKien ? 'Đã lưu sự kiện' : 'Đã tạo sự kiện, Trang chủ đã cập nhật');
    };

    const tu = boDau(tim.trim());
    // Mẫu đã chọn (lúc mở hộp) xếp lên đầu danh sách cho dễ thấy; bấm chọn / bỏ chọn thì không nhảy chỗ
    const [daChonLucMo] = useState(() => new Set(suKien?.dsMau ?? []));
    const mauLoc = mauWeb.filter((m) => !tu || boDau(m.ten).includes(tu)).sort((a, b) => daChonLucMo.has(b.id) - daChonLucMo.has(a.id));
    const doiMau = (id) => setDsMau(dsMau.includes(id) ? dsMau.filter((x) => x !== id) : [...dsMau, id]);
    const chuNhan = chuTren(mauNhan);
    // Mẫu đầu tiên đã chọn để xem trước thẻ (giá đã giảm theo %)
    const mauVD = mauWeb.find((m) => m.id === dsMau[0]) ?? mauWeb[0];
    const giaGocVD = mauVD ? mauVD.giaGoc || mauVD.gia : 0;
    const soGiam = Math.min(100, Number(giam) || 0);
    const chuThe = chuTren(mauThe);
    const nhan = 'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500';
    const o = 'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onDong()}>
            <div role="dialog" aria-modal="true" aria-labelledby="tieu-de-sk" className={`tb-truot flex max-h-[94vh] w-full ${coSan ? 'max-w-5xl' : 'max-w-7xl'} flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl`}>
                <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                    <h2 id="tieu-de-sk" className="text-lg font-extrabold text-slate-900">
                        {suKien ? `Sửa sự kiện${coSan ? ' có sẵn' : ' khuyến mãi'}` : 'Tạo sự kiện khuyến mãi'}
                    </h2>
                    <button type="button" onClick={() => onDong()} aria-label="Đóng" className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900">
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                            <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                    </button>
                </div>

                <div className={`grid flex-1 gap-6 overflow-y-auto p-6 lg:grid-cols-2 ${coSan ? '' : 'xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,0.9fr)]'}`}>
                    {/* CỘT TRÁI: thông tin + màu */}
                    <div className="space-y-4">
                        <label className="block">
                            <span className={nhan}>Tên sự kiện (hiện trên tab)</span>
                            <input value={ten} onChange={(e) => setTen(e.target.value)} maxLength={30} placeholder="vd Tri ân 20/11" className={o} />
                        </label>

                        <div>
                            <span className={nhan}>Banner</span>
                            <label className={`relative flex aspect-[2400/573] cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed transition ${anh ? 'border-transparent' : 'border-slate-300 bg-slate-50 hover:border-blue-400'}`}>
                                {anh ? <img src={anh} alt="Banner sự kiện" className="h-full w-full object-cover" /> : <span className="text-sm font-semibold text-slate-500">{dangNen ? 'Đang xử lý ảnh...' : 'Bấm để chọn ảnh banner (ngang, nên 2400 × 573)'}</span>}
                                {anh && <span className="absolute bottom-2 right-2 rounded-lg bg-slate-900/70 px-2.5 py-1 text-xs font-semibold text-white">{dangNen ? 'Đang xử lý...' : 'Đổi ảnh'}</span>}
                                <input type="file" accept="image/*" onChange={chonAnh(setAnh, 2400)} className="sr-only" />
                            </label>
                        </div>

                        {/* Ngày + giờ bắt đầu / kết thúc (giờ theo máy người xem) */}
                        {(!coSan || coSan.thoiGian) && (
                        <div className="grid gap-3">
                            <div>
                                <span className={nhan}>Bắt đầu</span>
                                <div className="flex gap-2">
                                    <ONgayGio kieu="date" aria-label="Ngày bắt đầu" value={batDau} onChange={(e) => setBatDau(e.target.value)} className={`${o} min-w-0 flex-[3]`} />
                                    <ONgayGio kieu="time" aria-label="Giờ bắt đầu" value={gioBatDau} onChange={(e) => setGioBatDau(e.target.value)} className={`${o} min-w-0 flex-[2]`} />
                                </div>
                            </div>
                            <div>
                                <span className={nhan}>Kết thúc</span>
                                <div className="flex gap-2">
                                    <ONgayGio kieu="date" aria-label="Ngày kết thúc" value={ketThuc} min={batDau} onChange={(e) => setKetThuc(e.target.value)} className={`${o} min-w-0 flex-[3]`} />
                                    <ONgayGio kieu="time" aria-label="Giờ kết thúc" value={gioKetThuc} onChange={(e) => setGioKetThuc(e.target.value)} className={`${o} min-w-0 flex-[2]`} />
                                </div>
                            </div>
                        </div>
                        )}
                        {(!coSan || coSan.mau) && (
                            <label className="block">
                                <span className={nhan}>Giảm giá (%)</span>
                                <input value={giam} onChange={(e) => setGiam(e.target.value.replace(/\D/g, '').slice(0, 3))} inputMode="numeric" placeholder="vd 30" className={`${o} sm:w-40`} />
                            </label>
                        )}

                        {/* Sự kiện có sẵn: ghi rõ phần nào tự động, không sửa ở đây */}
                        {coSan && <p className="rounded-lg bg-amber-50 px-3 py-2.5 text-sm text-amber-800">{coSan.ghiChu}</p>}

                        {!coSan && (
                        <>
                        <div>
                            <span className={nhan}>Logo nhãn trên thẻ mẫu (nên ảnh PNG nền trong suốt)</span>
                            <div className="flex items-center gap-3">
                                <label className="flex h-16 w-40 flex-none cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-[repeating-conic-gradient(#e2e8f0_0_25%,#fff_0_50%)] bg-[length:14px_14px] transition hover:border-blue-400">
                                    {anhNhan ? <img src={anhNhan} alt="Logo nhãn" className="max-h-12 max-w-[9rem] object-contain" /> : <span className="rounded bg-white/90 px-2 text-xs font-semibold text-slate-500">Chọn logo</span>}
                                    <input type="file" accept="image/*" onChange={chonAnh(setAnhNhan, 600)} className="sr-only" />
                                </label>
                                <p className="text-xs text-slate-500">
                                    {anhNhan ? (
                                        <button type="button" onClick={() => setAnhNhan('')} className="font-semibold text-red-600 hover:underline">
                                            Bỏ logo
                                        </button>
                                    ) : (
                                        'Không có logo thì thẻ ghi tên sự kiện trên nền màu nhấn.'
                                    )}
                                </p>
                            </div>
                        </div>

                        <div>
                            <span className={nhan}>Màu chủ đề</span>
                            <div className="flex flex-wrap gap-2">
                                {BO_MAU.map(([tenBo, nen, nhanBo, the]) => (
                                    <button
                                        key={tenBo}
                                        type="button"
                                        title={tenBo}
                                        aria-label={`Bộ màu ${tenBo}`}
                                        onClick={() => {
                                            setMauNen(nen);
                                            setMauNhan(nhanBo);
                                            setMauThe(the);
                                        }}
                                        className={`flex h-9 w-16 overflow-hidden rounded-lg ring-2 transition ${mauNen === nen && mauNhan === nhanBo && mauThe === the ? 'ring-blue-500' : 'ring-slate-200 hover:ring-slate-300'}`}
                                    >
                                        <span className="flex-1" style={{ background: nen }} />
                                        <span className="w-3" style={{ background: nhanBo }} />
                                        <span className="w-3" style={{ background: the }} />
                                    </button>
                                ))}
                            </div>
                            <div className="mt-3 grid gap-3 sm:grid-cols-3">
                                <label className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 px-2.5 py-2 text-sm text-slate-700">
                                    <input type="color" value={mauNen} onChange={(e) => setMauNen(e.target.value)} className="h-7 w-9 cursor-pointer rounded border-0 bg-transparent p-0" />
                                    Màu nền
                                </label>
                                <label className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 px-2.5 py-2 text-sm text-slate-700">
                                    <input type="color" value={mauNhan} onChange={(e) => setMauNhan(e.target.value)} className="h-7 w-9 cursor-pointer rounded border-0 bg-transparent p-0" />
                                    Màu nhấn
                                </label>
                                <label className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 px-2.5 py-2 text-sm text-slate-700">
                                    <input type="color" value={mauThe} onChange={(e) => setMauThe(e.target.value)} className="h-7 w-9 cursor-pointer rounded border-0 bg-transparent p-0" />
                                    Khung thẻ
                                </label>
                            </div>
                        </div>
                        </>
                        )}

                        {/* Sự kiện có sẵn: tạm ẩn đặt ngay cột trái (không có cột xem trước màu) */}
                        {coSan && (
                            <label className="flex items-center gap-2.5 text-sm text-slate-700">
                                <input type="checkbox" checked={tat} onChange={(e) => setTat(e.target.checked)} className="h-4 w-4 rounded border-slate-300" />
                                Tạm ẩn khỏi Trang chủ
                            </label>
                        )}
                    </div>

                    {/* CỘT GIỮA: chọn mẫu áp dụng (sự kiện có sẵn mà mẫu tự động thì chỉ xem danh sách) */}
                    {coSan && !coSan.mau ? (
                        <div className="flex min-h-0 flex-col">
                            <span className={nhan}>Mẫu đang áp dụng ({dsMau.length})</span>
                            <ul className="max-h-[26rem] flex-1 space-y-1 overflow-y-auto rounded-xl border border-slate-200 p-1.5 xl:max-h-[34rem]">
                                {mauWeb.filter((m) => dsMau.includes(m.id)).map((m) => (
                                    <li key={m.id} className="flex items-center gap-3 rounded-lg p-1.5">
                                        <img src={m.anh?.[0]} alt="" className="h-9 w-14 flex-none rounded-md object-cover object-top ring-1 ring-slate-200" loading="lazy" />
                                        <span className="min-w-0 flex-1">
                                            <span className="block truncate text-sm font-semibold text-slate-800">{m.ten}</span>
                                            <span className="so-tien text-xs font-semibold text-red-600">{dinhDangGia(m.gia)}</span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ) : (
                    <div className="flex min-h-0 flex-col">
                        <span className={nhan}>Mẫu áp dụng ({dsMau.length} đã chọn)</span>
                        <input type="search" value={tim} onChange={(e) => setTim(e.target.value)} placeholder="Tìm mẫu..." className={o} />
                        <ul className="mt-2 max-h-[26rem] flex-1 space-y-1 overflow-y-auto rounded-xl border border-slate-200 p-1.5 xl:max-h-[34rem]">
                            {mauLoc.map((m) => {
                                const oSkKhac = mauSuKienKhac[m.id];
                                const khoa = !!oSkKhac && !dsMau.includes(m.id); // đã chọn từ trước thì vẫn cho bỏ chọn
                                return (
                                <li key={m.id}>
                                    <label className={`flex items-center gap-3 rounded-lg p-1.5 transition ${khoa ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} ${dsMau.includes(m.id) ? 'bg-blue-50' : khoa ? '' : 'hover:bg-slate-50'}`}>
                                        <input type="checkbox" checked={dsMau.includes(m.id)} disabled={khoa} onChange={() => doiMau(m.id)} className="h-4 w-4 flex-none rounded border-slate-300" />
                                        <img src={m.anh?.[0]} alt="" className="h-9 w-14 flex-none rounded-md object-cover object-top ring-1 ring-slate-200" loading="lazy" />
                                        <span className="min-w-0 flex-1">
                                            <span className="block truncate text-sm font-semibold text-slate-800">{m.ten}</span>
                                            {oSkKhac ? (
                                                <span className="block truncate text-xs font-semibold text-amber-600">Đang ở sự kiện "{oSkKhac}"</span>
                                            ) : (
                                                <span className="so-tien text-xs font-semibold text-red-600">{dinhDangGia(m.gia)}</span>
                                            )}
                                        </span>
                                    </label>
                                </li>
                                );
                            })}
                        </ul>
                    </div>
                    )}

                    {/* CỘT XEM TRƯỚC (bên phải, máy tính lớn dính trên cùng khi cuộn). Sự kiện có sẵn có giao diện riêng nên không xem trước màu */}
                    {!coSan && (
                    <div className="space-y-4 lg:col-span-2 xl:sticky xl:top-0 xl:col-span-1 xl:self-start">
                        {/* Xem trước khối Khuyến mãi ở Trang chủ */}
                        <div>
                            <span className={nhan}>Xem trước</span>
                            <div className="overflow-hidden rounded-xl" style={{ background: nenKhoi(mauNen) }}>
                                <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                                    <span className="flex rounded-full bg-black/25 p-0.5 text-[11px] font-extrabold uppercase">
                                        <span className="px-2.5 py-1 text-white">Khuyến mãi</span>
                                        <span className="rounded-full px-2.5 py-1 shadow" style={{ background: mauNhan, color: chuNhan }}>
                                            {ten.trim() || 'Sự kiện'}
                                        </span>
                                    </span>
                                    <span className="flex gap-1">
                                        {['06', '05', '49', '53'].map((s) => (
                                            <span key={s} className="rounded px-1.5 py-0.5 text-[11px] font-black" style={{ background: mauNhan, color: chuNhan }}>
                                                {s}
                                            </span>
                                        ))}
                                    </span>
                                </div>
                                <div className="mx-3 aspect-[2400/573] overflow-hidden rounded-md bg-black/15">{anh && <img src={anh} alt="" className="h-full w-full object-cover" />}</div>
                                {mauVD && (
                                    <div className="mx-auto my-3 w-44 overflow-hidden rounded-md bg-white shadow-md">
                                        <div className="relative">
                                            <img src={mauVD.anh?.[0]} alt="" className="aspect-[16/10] w-full object-cover object-top" />
                                            {soGiam > 0 && <span className="absolute left-1.5 top-1.5 rounded bg-red-500 px-1 text-[10px] font-bold text-white">-{soGiam}%</span>}
                                            {anhNhan ? (
                                                <img src={anhNhan} alt="" className="absolute right-1 top-1 h-6 w-auto max-w-[50%] object-contain drop-shadow" />
                                            ) : (
                                                <span className="absolute right-0 top-1.5 rounded-l px-1.5 text-[9px] font-black uppercase italic" style={{ background: mauNhan, color: chuNhan }}>
                                                    {ten.trim() || 'Sự kiện'}
                                                </span>
                                            )}
                                        </div>
                                        <div className="p-2" style={{ background: `linear-gradient(135deg, color-mix(in srgb, ${mauThe} 82%, white), ${mauThe})`, color: chuThe }}>
                                            <p className="truncate text-[11px] font-bold">{mauVD.ten}</p>
                                            <p className="mt-1 flex items-center gap-1 text-[10px]">
                                                <b className="so-tien rounded bg-white px-1 text-red-600">{dinhDangGia(Math.round((giaGocVD * (100 - soGiam)) / 100 / 1000) * 1000)}</b>
                                                {soGiam > 0 && <span className="line-through opacity-60">{dinhDangGia(giaGocVD)}</span>}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <p className="rounded-lg bg-blue-50 px-3 py-2 text-xs text-blue-800">
                            Trong thời gian sự kiện, giá các mẫu áp dụng tự giảm đúng {soGiam || 0}% so với giá gốc (khách thanh toán theo giá này). Hết sự kiện giá tự về như cũ.
                        </p>
                        <label className="flex items-center gap-2.5 text-sm text-slate-700">
                            <input type="checkbox" checked={tat} onChange={(e) => setTat(e.target.checked)} className="h-4 w-4 rounded border-slate-300" />
                            Tạm ẩn khỏi Trang chủ
                        </label>
                    </div>
                    )}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 px-6 py-4">
                    {loi && <p className="mr-auto text-sm font-semibold text-red-600">{loi}</p>}
                    <button type="button" onClick={() => onDong()} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">
                        Hủy
                    </button>
                    <button type="button" onClick={luu} disabled={dangNen} className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-50">
                        {suKien ? 'Lưu sự kiện' : 'Tạo sự kiện'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default HopSuKien;
