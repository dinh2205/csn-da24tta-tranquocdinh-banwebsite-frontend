import { useState } from 'react';
import { Link } from 'react-router-dom';
import TheMau from '../../components/sanpham/TheMau';
import { useDonHang } from '../../context/DonHangContext';

const SO_MAU = 12;
const MOI_TRANG = 8;

function BoSuuTapMoi() {
    const { mauCoLuotBan } = useDonHang();
    const mauMoi = mauCoLuotBan
        .filter((m) => !m.daAn)
        .sort((a, b) => (b.ngayTao ?? '').localeCompare(a.ngayTao ?? ''))
        .slice(0, SO_MAU);
    const [trang, setTrang] = useState(0);
    const soTrang = Math.max(1, Math.ceil(mauMoi.length / MOI_TRANG));
    const trangHien = Math.min(trang, soTrang - 1);
    const doiTrang = (huong) => setTrang((trangHien + huong + soTrang) % soTrang);
    if (mauMoi.length === 0) return null;

    return (
        <section className="relative z-10 -mt-px flow-root overflow-x-clip khung-giap">
            <div className="relative mx-auto max-w-trang px-trang pb-14 pt-2">
                <div className="relative mt-6 w-fit sm:mt-8">
                    <h2 className="rounded-2xl bg-[#16a34a] px-5 py-2.5 text-2xl font-extrabold tracking-tight text-white sm:px-7 sm:py-3 sm:text-3xl">Bộ sưu tập mới nhất</h2>
                </div>

                <div className="mt-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                        {soTrang > 1 &&
                            Array.from({ length: soTrang }, (_, i) => (
                                <button
                                    key={i}
                                    type="button"
                                    onClick={() => setTrang(i)}
                                    aria-label={`Trang ${i + 1}`}
                                    aria-current={i === trangHien}
                                    className={`h-2.5 rounded-full transition-all ${i === trangHien ? 'w-8 bg-[#16a34a]' : 'w-2.5 bg-[#16a34a]/30 hover:bg-[#16a34a]/60'}`}
                                />
                            ))}
                    </div>
                    <div className="flex items-center gap-2.5">
                        <Link to="/mau-website#khu-loc" className="inline-flex items-center gap-1.5 rounded-xl bg-[#16a34a] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#15803d] active:scale-95">
                            Xem tất cả
                            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        </Link>
                        {soTrang > 1 &&
                            [
                                { huong: -1, nhan: 'Trang trước', d: 'm15 18-6-6 6-6' },
                                { huong: 1, nhan: 'Trang sau', d: 'm9 18 6-6-6-6' },
                            ].map((n) => (
                                <button
                                    key={n.huong}
                                    type="button"
                                    onClick={() => doiTrang(n.huong)}
                                    aria-label={n.nhan}
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#16a34a] ring-1 ring-[#bbf7d0] transition hover:bg-[#16a34a] hover:text-white active:scale-90"
                                >
                                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d={n.d} />
                                    </svg>
                                </button>
                            ))}
                    </div>
                </div>

                <ul key={trangHien} className="hien-trang-bst grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                    {mauMoi.slice(trangHien * MOI_TRANG, (trangHien + 1) * MOI_TRANG).map((m) => (
                        <li key={m.id} className="[&_.the-mau]:ring-1 [&_.the-mau]:ring-slate-200">
                            <TheMau mau={m} />
                        </li>
                    ))}
                </ul>
                </div>
            </div>
        </section>
    );
}

export default BoSuuTapMoi;
