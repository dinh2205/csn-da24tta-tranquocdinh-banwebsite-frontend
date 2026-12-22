import { useState } from 'react';
import { Link } from 'react-router-dom';
import TheMau from '../../components/sanpham/TheMau';
import { Choi, Hoa } from './GocMeoVideo';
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
        <section className="relative z-10 flow-root overflow-x-clip bg-linear-to-b from-[#86efac] via-[#4ade80] to-[#22c55e]">
            <Hoa className="left-[4%] top-[30%] h-6 w-6" />
            <Hoa className="right-[3%] top-[45%] h-5 w-5" mau="#fef9c3" />
            <Hoa className="bottom-10 left-[2%] h-5 w-5" mau="#fef9c3" />
            <Hoa className="bottom-16 right-[5%] h-6 w-6" />
            <Choi className="bottom-0 left-[3%] hidden h-20 w-20 lg:block" />
            <Choi className="bottom-0 right-[2%] hidden h-24 w-24 -scale-x-100 lg:block" />
            <div className="relative mx-auto max-w-trang px-trang pb-20 pt-0">
                <div className="relative mt-10 w-fit sm:mt-12">
                    <h2 className="rounded-2xl bg-white px-5 py-2.5 text-2xl font-extrabold tracking-tight text-[#15803d] ring-4 ring-[#bbf7d0] sm:px-7 sm:py-3 sm:text-3xl">Bộ sưu tập mới nhất</h2>
                </div>

                <div className="mt-5 rounded-3xl bg-white/85 p-4 ring-4 ring-white/70 backdrop-blur-sm sm:p-6 lg:p-7">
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
                        <li key={m.id}>
                            <TheMau mau={m} />
                        </li>
                    ))}
                </ul>
                </div>
            </div>
            <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-[calc(100%-1px)] h-8 w-full sm:h-12" aria-hidden="true">
                <path d="M0 0H1440V30C1320 54 1200 22 1080 38C960 54 840 26 720 42C600 58 480 24 360 40C240 56 120 28 0 44Z" fill="#16a34a" />
                <path d="M0 0H1440V18C1300 42 1180 10 1040 26C900 42 780 12 640 28C500 44 380 14 240 30C140 40 60 22 0 30Z" fill="#22c55e" />
            </svg>
        </section>
    );
}

export default BoSuuTapMoi;
