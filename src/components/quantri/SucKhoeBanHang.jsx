import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../chung/Icon';
import { THE } from '../../pages/QuanTri/mauQuanTri';
import { NGAY_MO_BAN } from '../../data/quantri/thongKe';
import { dinhDangGia } from '../../utils/chuyenDoi';
import { docLuotXem, luotXemQuanTri } from '../../utils/khuyenmai/flashSale';

const NGAY = 86400000;
const NGUONG_THAP = 1;

const ngayTruoc = (n) => {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

function AnhMau({ mau }) {
    return mau.anh?.[0] ? (
        <img src={mau.anh[0]} alt="" loading="lazy" className="h-10 w-16 flex-none rounded-md object-cover object-top ring-1 ring-slate-200" />
    ) : (
        <span className="h-10 w-16 flex-none rounded-md bg-slate-100" aria-hidden="true" />
    );
}

function OChiSo({ icon, ten, giaiThich, so, phu, mau, to, onClick, children }) {
    const Vo = onClick ? 'button' : Link;
    return (
        <Vo {...(onClick ? { type: 'button', onClick } : { to })} className={`group flex min-w-0 flex-col p-4 text-left transition hover:-translate-y-0.5 ${THE}`}>
            <span className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                <span className="grid h-7 w-7 flex-none place-items-center rounded-lg" style={{ background: `${mau}22`, color: mau }}>
                    <Icon d={icon} className="h-4 w-4" />
                </span>
                {ten}
                <span title={giaiThich} aria-label={giaiThich} className="ml-auto grid h-5 w-5 flex-none cursor-help place-items-center rounded-full text-slate-400 ring-1 ring-slate-300 transition hover:text-slate-700">
                    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden="true"><path d="M11 10h2v8h-2zM11 6h2v2h-2z" /></svg>
                </span>
            </span>
            <span className="so-bac mt-2 w-fit whitespace-nowrap bg-clip-text pr-1 text-2xl font-extrabold text-transparent" style={{ backgroundImage: 'linear-gradient(180deg, #ffffff 0%, #7cc4ff 100%)' }}>{so}</span>
            {children}
            <span className="mt-1 truncate text-xs text-slate-500">{phu}</span>
        </Vo>
    );
}

function SucKhoeBanHang({ donDaTra, thongKeMau }) {
    const donBan = donDaTra.filter((d) => !d.quaTang);
    const tongTien = donBan.reduce((t, d) => t + d.tong, 0);
    const tbDon = donBan.length ? Math.round(tongTien / donBan.length) : 0;
    const donTrong = (tu, den) => donBan.filter((d) => d.ngay.slice(0, 10) >= ngayTruoc(tu) && d.ngay.slice(0, 10) <= ngayTruoc(den));
    const thu30 = donTrong(29, 0).reduce((t, d) => t + d.tong, 0);
    const thu30Truoc = donTrong(59, 30).reduce((t, d) => t + d.tong, 0);
    const tang30 = thu30 >= thu30Truoc;
    const soDonCuaKhach = {};
    donBan.forEach((d) => (soDonCuaKhach[d.email] = (soDonCuaKhach[d.email] ?? 0) + 1));
    const soKhach = Object.keys(soDonCuaKhach).length;
    const khachMuaLai = Object.values(soDonCuaKhach).filter((n) => n >= 2).length;
    const thieuKyTruoc = ngayTruoc(59) < NGAY_MO_BAN;
    const [moDsKhongBan, setMoDsKhongBan] = useState(false);
    const banGanNhat = {};
    donBan.forEach((d) => {
        const t = new Date(d.lucDat ?? d.ngay).getTime();
        d.items.forEach((it) => (banGanNhat[it.id] = Math.max(banGanNhat[it.id] ?? 0, t)));
    });

    const moc = Date.now() - 30 * NGAY;
    const daBan30 = new Set(donBan.filter((d) => new Date(d.lucDat ?? d.ngay).getTime() >= moc).flatMap((d) => d.items.map((it) => it.id)));
    const khongBan = thongKeMau
        .filter((m) => !daBan30.has(m.mau.id))
        .sort((a, b) => a.luot - b.luot);

    const xemThat = docLuotXem();
    const chuyenDoi = thongKeMau
        .map((m) => {
            const xem = luotXemQuanTri(m.mau, xemThat, m.luot);
            return { mau: m.mau, luot: m.luot, xem, tyLe: xem ? (m.luot / xem) * 100 : 0 };
        })
        .filter((m) => m.xem > 0);
    const [xep, setXep] = useState('thap');
    const chuaBan = chuyenDoi.filter((m) => m.luot === 0).sort((a, b) => b.xem - a.xem);
    const dsCD = [...chuyenDoi]
        .filter((m) => m.luot > 0)
        .sort(xep === 'thap' ? (a, b) => a.tyLe - b.tyLe || b.xem - a.xem : (a, b) => b.xem - a.xem)
        .slice(0, 8);
    const tbCD = chuyenDoi.length ? chuyenDoi.reduce((t, m) => t + m.luot, 0) / chuyenDoi.reduce((t, m) => t + m.xem, 0) * 100 : 0;
    const tyLeMax = Math.max(1, ...dsCD.map((m) => m.tyLe));

    return (
        <div className="relative z-[1] space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <OChiSo
                    to="/admin/don-hang"
                    mau="#2563eb"
                    icon="M3 7h18v12H3zM3 7l2-3h14l2 3M16 13h2"
                    ten="Giá trị TB mỗi đơn"
                    giaiThich={`Tổng tiền các đơn đã thanh toán chia cho số đơn: ${dinhDangGia(tongTien)} / ${donBan.length} đơn. Không tính đơn quà tặng 0 đ.`}
                    so={dinhDangGia(tbDon)}
                    phu={`Tính trên ${donBan.length} đơn`}
                />
                <OChiSo
                    to="/admin/don-hang"
                    mau="#10b981"
                    icon="M3 17l6-6 4 4 8-8M15 7h6v6"
                    ten="Doanh thu 30 ngày"
                    giaiThich={`Tiền thu được trong 30 ngày qua (tính cả hôm nay). 30 ngày trước đó: ${dinhDangGia(thu30Truoc)}.${thieuKyTruoc ? ` Shop mở bán từ ${NGAY_MO_BAN.split('-').reverse().join('/')} nên kỳ trước chưa đủ 30 ngày, % chỉ để tham khảo.` : ''}`}
                    so={dinhDangGia(thu30)}
                    phu={
                        thu30Truoc ? (
                            <>
                                <b className={tang30 ? 'text-emerald-500' : 'text-rose-500'}>{tang30 ? '↑ +' : '↓ '}{Math.round(((thu30 - thu30Truoc) / thu30Truoc) * 100)}%</b> so với 30 ngày trước
                            </>
                        ) : (
                            '30 ngày trước chưa có đơn'
                        )
                    }
                />
                <OChiSo
                    to="/admin/khach-hang"
                    mau="#f59e0b"
                    icon="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"
                    ten="Khách mua lại"
                    giaiThich="Số khách đã mua từ 2 đơn trở lên. Càng nhiều thì khách càng hài lòng với mẫu của shop."
                    so={`${khachMuaLai} khách`}
                    phu={`Trong ${soKhach} khách đã mua, chiếm ${soKhach ? Math.round((khachMuaLai / soKhach) * 100) : 0}%`}
                />
                <OChiSo
                    onClick={() => setMoDsKhongBan(true)}
                    mau={khongBan.length ? '#a855f7' : '#64748b'}
                    icon="M4 4h16v16H4zM4 9h16M9 9v11"
                    ten="Mẫu 30 ngày chưa có đơn"
                    giaiThich="Mẫu không có đơn mới nào trên web trong 30 ngày qua. Nên làm mới ảnh / giá hoặc ẩn bớt. Bấm để xem danh sách."
                    so={`${khongBan.length} / ${thongKeMau.length} mẫu`}
                    phu="Bấm để xem danh sách"
                >
                    <span className="mt-2 flex h-1.5 overflow-hidden rounded-full bg-emerald-500/70" aria-hidden="true">
                        <span className="h-full bg-[#a855f7]" style={{ width: `${(khongBan.length / Math.max(1, thongKeMau.length)) * 100}%` }} />
                    </span>
                </OChiSo>
            </div>

            {moDsKhongBan && (
                <div className="fixed inset-0 z-80 flex items-center justify-center bg-slate-900/60 p-4" onMouseDown={(e) => e.target === e.currentTarget && setMoDsKhongBan(false)} role="dialog" aria-modal="true" aria-label="Mẫu 30 ngày chưa có đơn">
                    <div className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white text-slate-800 shadow-2xl">
                        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4">
                            <div>
                                <p className="text-lg font-bold text-slate-900">{khongBan.length} mẫu không có ai mua trong 30 ngày qua</p>
                                <p className="text-sm text-slate-500">Thử đổi ảnh demo, giảm giá hoặc ẩn bớt những mẫu này.</p>
                            </div>
                            <button type="button" onClick={() => setMoDsKhongBan(false)} aria-label="Đóng" className="rounded-full p-1.5 text-slate-500 transition hover:bg-slate-100">
                                <Icon d="M6 6l12 12M18 6 6 18" className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-4">
                            {[
                                { ten: 'Chưa từng bán', mo: 'Chưa có ai mua mẫu này', ds: khongBan.filter((m) => m.luot === 0), mau: 'bg-red-500' },
                                { ten: 'Từng bán, 30 ngày nay không ai mua', ds: khongBan.filter((m) => m.luot > 0), mau: 'bg-amber-500' },
                            ]
                                .filter((g) => g.ds.length)
                                .map((g) => (
                                    <div key={g.ten}>
                                        <p className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800">
                                            <span className={`h-2 w-2 rounded-full ${g.mau}`} />
                                            {g.ten} <span className="font-semibold text-slate-400">({g.ds.length})</span>
                                        </p>
                                        <ul className="space-y-1.5">
                                            {g.ds.map((m) => (
                                                <li key={m.mau.id} className="flex items-center gap-1">
                                                    <Link to={`/admin/mau-website?tim=${encodeURIComponent(m.mau.ten.split(' – ')[0])}`} title="Mở ở Quản lý mẫu để sửa / ẩn" className="flex min-w-0 flex-1 items-center gap-3 rounded-xl p-2 transition hover:bg-slate-100">
                                                        <AnhMau mau={m.mau} />
                                                        <span className="min-w-0 flex-1">
                                                            <span className="block truncate font-semibold text-slate-800">{m.mau.ten}</span>
                                                            <span className="block text-xs text-slate-500">
                                                                {m.luot === 0
                                                                    ? g.mo
                                                                    : `Đã bán ${m.luot} lượt${banGanNhat[m.mau.id] ? ` · lần cuối ${new Date(banGanNhat[m.mau.id]).toLocaleDateString('vi-VN')}` : ''}`}
                                                            </span>
                                                        </span>
                                                        <span className="flex-none rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white">Sửa / ẩn</span>
                                                    </Link>
                                                    <Link to={`/mau-website/${m.mau.id}`} target="_blank" title="Xem trang mẫu (tab mới)" aria-label={`Xem trang mẫu ${m.mau.ten}`} className="grid h-9 w-9 flex-none place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
                                                        <Icon d="M7 17 17 7M9 7h8v8" className="h-4 w-4" />
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                        </div>
                        <div className="flex justify-end border-t border-slate-200 px-5 py-3">
                            <Link to="/admin/mau-website" className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-500">Mở Quản lý mẫu</Link>
                        </div>
                    </div>
                </div>
            )}

            <section className={`min-w-0 p-5 ${THE}`}>
                <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                    <div>
                        <h2 className="font-bold text-slate-900">Tỷ lệ xem → mua</h2>
                        <p className="text-xs text-slate-500">
                            Trung bình {tbCD.toFixed(1).replace('.', ',')}% · dưới {NGUONG_THAP}% là nhiều người xem mà ít mua, nên xem lại giá hoặc ảnh demo
                        </p>
                    </div>
                    <div className="flex gap-1 rounded-lg bg-slate-100 p-0.5 text-xs font-semibold">
                        {[['thap', 'Thấp nhất'], ['xem', 'Xem nhiều']].map(([id, ten]) => (
                            <button key={id} type="button" onClick={() => setXep(id)} aria-pressed={xep === id} className={`rounded-md px-2.5 py-1 transition ${xep === id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
                                {ten}
                            </button>
                        ))}
                    </div>
                </div>
                <table className="w-full text-left text-sm">
                    <thead className="text-[11px] uppercase tracking-wider text-slate-400">
                        <tr>
                            <th className="pb-2 font-semibold">Mẫu</th>
                            <th className="pb-2 text-right font-semibold">Xem</th>
                            <th className="pb-2 text-right font-semibold">Bán</th>
                            <th className="w-[34%] pb-2 pl-3 font-semibold">Tỷ lệ</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {dsCD.map((m) => {
                            const thap = m.tyLe < NGUONG_THAP;
                            return (
                                <tr key={m.mau.id}>
                                    <td className="max-w-0 py-2 pr-2">
                                        <Link to={`/mau-website/${m.mau.id}`} target="_blank" className="flex items-center gap-3" title={m.mau.ten}>
                                            <AnhMau mau={m.mau} />
                                            <span className="min-w-0">
                                                <span className="block truncate font-semibold text-slate-800 hover:text-blue-600">{m.mau.ten}</span>
                                                <span className="block truncate font-mono text-[10px] text-slate-400">{m.mau.id}</span>
                                            </span>
                                        </Link>
                                    </td>
                                    <td className="whitespace-nowrap py-2 text-right text-slate-500">{m.xem.toLocaleString('vi-VN')}</td>
                                    <td className="whitespace-nowrap py-2 text-right text-slate-500">{m.luot.toLocaleString('vi-VN')}</td>
                                    <td className="py-2 pl-3">
                                        <span className="flex items-center gap-2">
                                            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
                                                <span className="block h-full rounded-full" style={{ width: `${(m.tyLe / tyLeMax) * 100}%`, background: thap ? '#ef4444' : '#10b981' }} />
                                            </span>
                                            <span className={`w-12 text-right text-xs font-bold ${thap ? 'text-red-500' : 'text-emerald-600'}`}>{m.tyLe.toFixed(1).replace('.', ',')}%</span>
                                        </span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {chuaBan.length > 0 && (
                    <p className="mt-3 rounded-lg bg-red-500/10 px-3 py-2 text-xs text-slate-600" title={chuaBan.map((m) => `${m.mau.ten} (${m.mau.id}): ${m.xem} lượt xem`).join(' · ')}>
                        <b className="text-red-500">{chuaBan.length} mẫu có lượt xem nhưng chưa bán</b> (0%):{' '}
                        {chuaBan.slice(0, 4).map((m) => m.mau.ten.split(' – ')[0]).join(', ')}
                        {chuaBan.length > 4 ? '…' : ''}
                    </p>
                )}
            </section>
        </div>
    );
}

export default SucKhoeBanHang;
