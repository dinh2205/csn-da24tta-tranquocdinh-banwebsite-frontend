import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HopXacNhan from '../../components/chung/HopXacNhan';
import HopSuKien from '../../components/quantri/HopSuKien';
import TheSuKien from '../../components/quantri/TheSuKien';
import { useDonHang } from '../../context/DonHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { KHOA_MA_GIAM, SU_KIEN_DOI_MA, batTatMaGiam, docMaGiam, hetHanMa, luuMaGiam, moTaMa, xoaMaGiam } from '../../data/maGiam';
import mauWeb from '../../data/mauWeb';
import { khoiPhucGoc, useSuKienKM, xoaSuKien } from '../../data/suKienKM';
import { layDonHang } from '../../data/thongKe';
import { layChuongTrinh } from '../../utils/chuongTrinhKM';
import { dinhDangGia } from '../../utils/chuyenDoi';
import { useDongBo } from '../../utils/useDongBo';
import { O_NHAP, THE } from './mauQuanTri';

// Quản trị – Khuyến mãi (/admin/khuyen-mai):
//  1. Số liệu: chương trình đang chạy, mã đang bật, lượt dùng mã, tiền đã giảm cho khách
//  2. Sự kiện khuyến mãi (Siêu sale, Black Friday, Flash sale + sự kiện tự tạo theo chủ đề): mỗi sự kiện 1 thẻ banner nhỏ + đếm ngược + mẫu áp dụng.
//     "Tạo sự kiện": tải banner, chọn ngày, màu nền / màu nhấn, mẫu áp dụng → hiện thành tab ở khối Khuyến mãi Trang chủ
//  3. Mã giảm giá: thêm / sửa / bật tắt / xóa (lưu ở data/maGiam.js, giỏ hàng dùng ngay)

function Icon({ d, className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 24 24" className={`flex-none ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={d} />
        </svg>
    );
}

const TT_CT = {
    'dang-chay': { ten: 'Đang chạy', mau: 'bg-emerald-100 text-emerald-700' },
    'sap-dien-ra': { ten: 'Sắp diễn ra', mau: 'bg-amber-100 text-amber-700' },
    'da-ket-thuc': { ten: 'Đã kết thúc', mau: 'bg-slate-100 text-slate-500' },
};
const ngay = (ms) => new Date(ms).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
const phanNghin = (chu) => {
    const so = String(chu ?? '').replace(/\D/g, '');
    return so ? Number(so).toLocaleString('vi-VN') : '';
};
const laySo = (chu) => Number(String(chu ?? '').replace(/\D/g, '')) || 0;

// Hộp thêm / sửa mã giảm giá
function HopMa({ ma, onDong, onXong }) {
    const [f, setF] = useState(() => ({
        ma: ma?.ma ?? '',
        kieu: ma?.kieu ?? 'phan-tram',
        giaTri: ma ? (ma.kieu === 'tien' ? phanNghin(ma.giaTri) : String(ma.giaTri)) : '',
        giamToiDa: phanNghin(ma?.giamToiDa),
        donToiThieu: phanNghin(ma?.donToiThieu),
        soMauToiThieu: ma?.soMauToiThieu ? String(ma.soMauToiThieu) : '',
        hetHan: ma?.hetHan ?? '',
        moTa: ma?.moTa ?? '',
    }));
    const [loi, setLoi] = useState('');
    const doi = (k, v) => { setF({ ...f, [k]: v }); setLoi(''); };

    useEffect(() => {
        const phim = (e) => e.key === 'Escape' && onDong();
        window.addEventListener('keydown', phim);
        return () => window.removeEventListener('keydown', phim);
    }, [onDong]);

    const giaTri = laySo(f.giaTri);
    const du = {
        ma: f.ma.trim().toUpperCase(),
        kieu: f.kieu,
        giaTri,
        ...(f.kieu === 'phan-tram' && laySo(f.giamToiDa) && { giamToiDa: laySo(f.giamToiDa) }),
        ...(laySo(f.donToiThieu) && { donToiThieu: laySo(f.donToiThieu) }),
        ...(laySo(f.soMauToiThieu) && { soMauToiThieu: laySo(f.soMauToiThieu) }),
        ...(f.hetHan && { hetHan: f.hetHan }),
        ...(ma?.tat && { tat: true }),
        moTa: f.moTa.trim(),
    };
    const luu = (e) => {
        e.preventDefault();
        if (!/^[A-Z0-9]{3,20}$/.test(du.ma)) return setLoi('Mã gồm 3 – 20 chữ cái không dấu hoặc số, viết liền.');
        if (!giaTri) return setLoi('Nhập mức giảm.');
        if (f.kieu === 'phan-tram' && giaTri > 100) return setLoi('Giảm theo % tối đa 100%.');
        const kq = luuMaGiam(du, ma?.ma);
        if (kq) return setLoi(kq);
        onXong(ma ? `Đã lưu mã ${du.ma}` : `Đã tạo mã ${du.ma}`);
    };
    const o = `${O_NHAP} mt-1.5 w-full py-2.5`;

    return (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onDong()}>
            <form onSubmit={luu} role="dialog" aria-modal="true" aria-label={ma ? 'Sửa mã giảm giá' : 'Tạo mã giảm giá'} className="tb-truot max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-5 shadow-2xl sm:rounded-2xl sm:p-6">
                <div className="mb-5 flex items-center justify-between gap-3">
                    <h2 className="text-lg font-bold text-slate-900">{ma ? `Sửa mã ${ma.ma}` : 'Tạo mã giảm giá'}</h2>
                    <button type="button" onClick={onDong} aria-label="Đóng" className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
                        <Icon d="M6 6l12 12M18 6 6 18" />
                    </button>
                </div>
                <div className="space-y-4">
                    <label className="block text-sm font-semibold text-slate-700">
                        Mã giảm giá
                        <input value={f.ma} onChange={(e) => doi('ma', e.target.value.toUpperCase().replace(/\s/g, ''))} placeholder="VD: SALE20" className={`${o} font-mono uppercase tracking-wider`} />
                    </label>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block text-sm font-semibold text-slate-700">
                            Kiểu giảm
                            <select value={f.kieu} onChange={(e) => doi('kieu', e.target.value)} className={o}>
                                <option value="phan-tram">Theo phần trăm (%)</option>
                                <option value="tien">Số tiền cố định (đ)</option>
                            </select>
                        </label>
                        <label className="block text-sm font-semibold text-slate-700">
                            Mức giảm {f.kieu === 'phan-tram' ? '(%)' : '(đ)'}
                            <input inputMode="numeric" value={f.giaTri} onChange={(e) => doi('giaTri', f.kieu === 'tien' ? phanNghin(e.target.value) : e.target.value.replace(/\D/g, '').slice(0, 3))} placeholder={f.kieu === 'phan-tram' ? '10' : '50.000'} className={o} />
                        </label>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {f.kieu === 'phan-tram' && (
                            <label className="block text-sm font-semibold text-slate-700">
                                Giảm tối đa (đ)
                                <input inputMode="numeric" value={f.giamToiDa} onChange={(e) => doi('giamToiDa', phanNghin(e.target.value))} placeholder="Không giới hạn" className={o} />
                            </label>
                        )}
                        <label className="block text-sm font-semibold text-slate-700">
                            Đơn tối thiểu (đ)
                            <input inputMode="numeric" value={f.donToiThieu} onChange={(e) => doi('donToiThieu', phanNghin(e.target.value))} placeholder="Không yêu cầu" className={o} />
                        </label>
                        <label className="block text-sm font-semibold text-slate-700">
                            Mua từ (số mẫu)
                            <input inputMode="numeric" value={f.soMauToiThieu} onChange={(e) => doi('soMauToiThieu', e.target.value.replace(/\D/g, '').slice(0, 2))} placeholder="Không yêu cầu" className={o} />
                        </label>
                        <label className="block text-sm font-semibold text-slate-700">
                            Hết hạn
                            <input type="date" value={f.hetHan} onChange={(e) => doi('hetHan', e.target.value)} className={o} />
                        </label>
                    </div>
                    <label className="block text-sm font-semibold text-slate-700">
                        Mô tả hiện cho khách <span className="font-normal text-slate-400">(bỏ trống để tự tạo)</span>
                        <input value={f.moTa} onChange={(e) => doi('moTa', e.target.value)} placeholder={giaTri ? moTaMa(du) : 'VD: Giảm 10%, tối đa 100.000 đ'} className={o} />
                    </label>
                    {loi && <p className="text-sm font-semibold text-red-600">{loi}</p>}
                </div>
                <div className="mt-6 flex justify-end gap-2">
                    <button type="button" onClick={onDong} className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">
                        Hủy
                    </button>
                    <button type="submit" className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700">
                        {ma ? 'Lưu thay đổi' : 'Tạo mã'}
                    </button>
                </div>
            </form>
        </div>
    );
}

function QuanLyKhuyenMai() {
    const { donHang } = useDonHang();
    const { taiKhoan } = useTaiKhoan();
    const [dsMa, setDsMa] = useState(docMaGiam);
    useDongBo(KHOA_MA_GIAM, SU_KIEN_DOI_MA, () => setDsMa(docMaGiam()));
    const [dangSua, setDangSua] = useState(null); // 'moi' | mã đang sửa
    const [canXoa, setCanXoa] = useState(null);
    const [thongBao, setThongBao] = useState('');
    // Sự kiện tự tạo: undefined = đóng hộp, null = tạo mới, object = đang sửa; skCanXoa: hỏi lại trước khi xóa
    const [suaSK, setSuaSK] = useState(undefined);
    const [skCanXoa, setSkCanXoa] = useState(null);
    const [skKhoiPhuc, setSkKhoiPhuc] = useState(null); // sự kiện có sẵn đang hỏi "trả về như ban đầu"
    useSuKienKM(); // vẽ lại khi sự kiện tự tạo đổi
    useEffect(() => {
        if (!thongBao) return undefined;
        const t = setTimeout(() => setThongBao(''), 2500);
        return () => clearTimeout(t);
    }, [thongBao]);

    const chuongTrinh = layChuongTrinh(mauWeb);
    // Lượt dùng và tiền đã giảm của từng mã (tính trên mọi đơn đã thanh toán)
    const don = layDonHang(donHang, taiKhoan);
    const dung = {};
    for (const d of don) if (d.maGiam) dung[d.maGiam] = { luot: (dung[d.maGiam]?.luot ?? 0) + 1, tien: (dung[d.maGiam]?.tien ?? 0) + (d.giamGia ?? 0) };
    const conHieuLuc = (m) => !m.tat && !hetHanMa(m);

    return (
        <div className="mx-auto max-w-7xl space-y-5">
            {/* 1. TIÊU ĐỀ */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Khuyến mãi</h1>
                </div>
                <button type="button" onClick={() => setDangSua('moi')} className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_-8px_rgb(37_99_235/0.8)] transition hover:bg-blue-700 active:scale-95">
                    <Icon d="M12 5v14M5 12h14" />
                    Tạo mã giảm giá
                </button>
            </div>

            {/* 2. SỐ LIỆU */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
                {[
                    ['Chương trình đang chạy', chuongTrinh.filter((c) => c.trangThai === 'dang-chay').length, 'M13 2 4 14h7l-1 8 9-12h-7l1-8Z'],
                    ['Mã đang bật', dsMa.filter(conHieuLuc).length, 'M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8ZM7.5 7.5h.01'],
                    ['Lượt dùng mã', Object.values(dung).reduce((t, x) => t + x.luot, 0), 'M6 3h12v18l-3-2-3 2-3-2-3 2V3ZM9 8h6M9 12h6'],
                    ['Tiền đã giảm cho khách', dinhDangGia(Object.values(dung).reduce((t, x) => t + x.tien, 0)), 'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6'],
                ].map(([ten, so, icon], i) => (
                    <div key={ten} className={`p-4 sm:p-5 ${i === 0 ? 'rounded-2xl bg-linear-to-br from-blue-600 to-sky-500 text-white shadow-[0_12px_28px_-12px_rgb(37_99_235/0.8)]' : THE}`}>
                        <p className={`flex items-center gap-2.5 text-sm font-semibold ${i === 0 ? 'text-blue-50' : 'text-slate-500'}`}>
                            <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${i === 0 ? 'bg-white/20' : 'bg-blue-50 text-blue-600'}`}>
                                <Icon d={icon} className="h-4.5 w-4.5" />
                            </span>
                            <span className="min-w-0">{ten}</span>
                        </p>
                        <p className={`mt-3 text-2xl font-extrabold sm:text-3xl ${i === 0 ? 'text-white' : i === 3 ? 'so-tien text-red-600' : 'text-slate-900'}`}>{so}</p>
                    </div>
                ))}
            </div>

            {/* 3. SỰ KIỆN KHUYẾN MÃI: mỗi sự kiện 1 thẻ có banner nhỏ, đếm ngược và các mẫu đang giảm giá */}
            <section>
                <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
                    <div>
                        <h2 className="tren-nen text-lg font-bold">Sự kiện khuyến mãi</h2>
                    </div>
                    <span className="flex items-center gap-4">
                        <Link to="/admin/mau-website" className="text-sm font-semibold text-blue-600 hover:text-blue-700">Sửa giá mẫu</Link>
                        <button type="button" onClick={() => setSuaSK(null)} className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-[0_8px_20px_-8px_rgb(37_99_235/0.8)] transition hover:bg-blue-700 active:scale-95">
                            <Icon d="M12 5v14M5 12h14" className="h-4 w-4" />
                            Tạo sự kiện
                        </button>
                    </span>
                </div>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {chuongTrinh.map((c) => <TheSuKien key={c.id} ct={c} onSua={setSuaSK} onXoa={setSkCanXoa} onKhoiPhuc={setSkKhoiPhuc} />)}
                </div>
            </section>

            {/* 4. MÃ GIẢM GIÁ */}
            <section className={`min-w-0 p-5 ${THE}`}>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">Mã giảm giá</h2>
                    </div>
                    <span className="text-sm text-slate-500">{dsMa.length} mã</span>
                </div>
                {dsMa.length === 0 ? (
                    <p className="rounded-xl bg-slate-50 py-10 text-center text-sm text-slate-500">Chưa có mã nào. Bấm "Tạo mã giảm giá" để thêm.</p>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {dsMa.map((m) => {
                            const het = hetHanMa(m);
                            const tt = m.tat ? ['Đang tắt', 'bg-slate-100 text-slate-500'] : het ? ['Hết hạn', 'bg-red-100 text-red-600'] : ['Đang áp dụng', 'bg-emerald-100 text-emerald-700'];
                            return (
                                <article key={m.ma} className={`flex flex-col rounded-2xl border border-slate-200 p-4 transition hover:border-blue-200 hover:shadow-md ${conHieuLuc(m) ? 'bg-white' : 'bg-slate-50'}`}>
                                    <div className="flex items-start justify-between gap-3">
                                        <span className="min-w-0">
                                            <span className="block rounded-lg border border-dashed border-blue-300 bg-blue-50 px-3 py-1.5 font-mono text-base font-extrabold tracking-wider text-blue-700">{m.ma}</span>
                                        </span>
                                        <span className={`flex-none rounded-full px-2.5 py-1 text-xs font-bold ${tt[1]}`}>{tt[0]}</span>
                                    </div>
                                    <p className="mt-3 font-semibold text-slate-900">{m.moTa || moTaMa(m)}</p>
                                    <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
                                        <div><dt className="text-xs text-slate-400">Mức giảm</dt><dd className="font-semibold text-slate-700">{m.kieu === 'phan-tram' ? `${m.giaTri}%` : dinhDangGia(m.giaTri)}</dd></div>
                                        <div><dt className="text-xs text-slate-400">Hết hạn</dt><dd className="font-semibold text-slate-700">{m.hetHan ? m.hetHan.split('-').reverse().join('/') : 'Không giới hạn'}</dd></div>
                                        <div><dt className="text-xs text-slate-400">Lượt dùng</dt><dd className="font-semibold text-slate-700">{dung[m.ma]?.luot ?? 0}</dd></div>
                                        <div><dt className="text-xs text-slate-400">Đã giảm</dt><dd className="so-tien font-semibold text-red-600">{dinhDangGia(dung[m.ma]?.tien ?? 0)}</dd></div>
                                    </dl>
                                    <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3">
                                        <button
                                            type="button"
                                            role="switch"
                                            aria-checked={!m.tat}
                                            aria-label={m.tat ? `Bật mã ${m.ma}` : `Tắt mã ${m.ma}`}
                                            onClick={() => { batTatMaGiam(m.ma); setThongBao(m.tat ? `Đã bật mã ${m.ma}` : `Đã tắt mã ${m.ma}`); }}
                                            className={`relative h-6 w-11 flex-none rounded-full transition ${m.tat ? 'bg-slate-300' : 'bg-blue-600'}`}
                                        >
                                            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${m.tat ? 'left-0.5' : 'left-[1.375rem]'}`} />
                                        </button>
                                        <span className="text-sm text-slate-500">{m.tat ? 'Đang tắt' : 'Đang bật'}</span>
                                        <button type="button" onClick={() => setDangSua(m)} title="Sửa mã" aria-label={`Sửa mã ${m.ma}`} className="ml-auto rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600">
                                            <Icon d="M16.9 3.6a2.1 2.1 0 0 1 3 3L8 18.5 4 19.5l1-4L16.9 3.6Z" className="h-4.5 w-4.5" />
                                        </button>
                                        <button type="button" onClick={() => setCanXoa(m)} title="Xóa mã" aria-label={`Xóa mã ${m.ma}`} className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600">
                                            <Icon d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" className="h-4.5 w-4.5" />
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>

            {dangSua && (
                <HopMa
                    ma={dangSua === 'moi' ? null : dangSua}
                    onDong={() => setDangSua(null)}
                    onXong={(cau) => {
                        setDangSua(null);
                        setThongBao(cau);
                    }}
                />
            )}
            {canXoa && (
                <HopXacNhan
                    tieuDe={`Xóa mã ${canXoa.ma}?`}
                    noiDung="Khách sẽ không dùng được mã này nữa. Đơn đã dùng mã vẫn giữ nguyên. Muốn tạm ngưng thì nên tắt mã thay vì xóa."
                    nutXacNhan="Xóa mã"
                    nguyHiem
                    onHuy={() => setCanXoa(null)}
                    onXacNhan={() => {
                        xoaMaGiam(canXoa.ma);
                        setThongBao(`Đã xóa mã ${canXoa.ma}`);
                        setCanXoa(null);
                    }}
                />
            )}
            {suaSK !== undefined && (
                <HopSuKien
                    suKien={suaSK}
                    onDong={(bao) => {
                        setSuaSK(undefined);
                        if (bao) setThongBao(bao);
                    }}
                />
            )}
            {skKhoiPhuc && (
                <HopXacNhan
                    tieuDe={`Khôi phục "${skKhoiPhuc.ten}"?`}
                    noiDung="Tên, banner, thời gian và mẫu áp dụng trở về như ban đầu. Những gì bạn đã sửa cho sự kiện này sẽ mất."
                    nutXacNhan="Khôi phục"
                    onHuy={() => setSkKhoiPhuc(null)}
                    onXacNhan={() => {
                        khoiPhucGoc(skKhoiPhuc.id);
                        setSkKhoiPhuc(null);
                        setThongBao('Đã khôi phục sự kiện');
                    }}
                />
            )}
            {skCanXoa && (
                <HopXacNhan
                    tieuDe={`Xóa sự kiện "${skCanXoa.ten}"?`}
                    noiDung="Sự kiện biến mất khỏi Trang chủ và trang quản trị. Giá các mẫu không đổi."
                    nutXacNhan="Xóa sự kiện"
                    nguyHiem
                    onXacNhan={() => {
                        xoaSuKien(skCanXoa.id);
                        setSkCanXoa(null);
                        setThongBao('Đã xóa sự kiện');
                    }}
                    onHuy={() => setSkCanXoa(null)}
                />
            )}
            {thongBao && (
                <p role="status" className="tb-truot fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-xl">
                    {thongBao}
                </p>
            )}
        </div>
    );
}

export default QuanLyKhuyenMai;
