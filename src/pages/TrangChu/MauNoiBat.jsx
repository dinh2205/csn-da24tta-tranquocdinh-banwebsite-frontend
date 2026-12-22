import { useState } from 'react';
import { Link } from 'react-router-dom';
import TheMau from '../../components/sanpham/TheMau';
import { loaiList } from '../../data/danhmuc';
import { useDonHang } from '../../context/DonHangContext';
import { laBlackFriday, laDacBiet, laFlashSale } from '../../utils/nhanMau';
import { docLuotXem, tinhLuotXem } from '../../utils/flashSale';
import { tongHopDanhGia } from '../../data/chiTietMau';
import { May } from './GocMeoVideo';

const dangKhuyenMai = (m) => !!m.suKienTuTao || laDacBiet(m) || laFlashSale(m) || laBlackFriday(m);
function MauNoiBat() {

    const [tabChon, setTabChon] = useState(loaiList[0].id);

    const { mauCoLuotBan, danhGiaCuaMau } = useDonHang();
    const xemThat = docLuotXem();
    const trongLoai = mauCoLuotBan.filter((m) => m.loai === tabChon && !m.daAn);
    const chiSo = trongLoai.map((m) => {
        const dg = tongHopDanhGia(m, danhGiaCuaMau(m.id));
        return { m, ban: m.luotBan, xem: tinhLuotXem(m, xemThat), sao: (dg.diem / 5) * Math.min(1, dg.luot / 10) };
    });
    const lonNhat = (k) => Math.max(1, ...chiSo.map((x) => x[k]));
    const diem = (x) => 0.4 * (x.ban / lonNhat('ban')) + 0.3 * (x.xem / lonNhat('xem')) + 0.3 * x.sao;
    const xepHang = [...chiSo].sort((a, b) => diem(b) - diem(a)).map((x) => x.m);
    const noiBat = [...xepHang.filter((m) => !dangKhuyenMai(m)), ...xepHang.filter(dangKhuyenMai)].slice(0, 4);

    return (
        <section className="relative overflow-hidden bg-linear-to-b from-[#1d9bf0] via-[#6cc0f7] to-[#cdeeff] pb-14 pt-14 sm:pb-16 sm:pt-16">
            <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -top-px h-8 w-full sm:h-12" aria-hidden="true">
                <path d="M0 0H1440V30C1320 54 1200 22 1080 38C960 54 840 26 720 42C600 58 480 24 360 40C240 56 120 28 0 44Z" fill="#0a1d47" />
                <path d="M0 0H1440V18C1300 42 1180 10 1040 26C900 42 780 12 640 28C500 44 380 14 240 30C140 40 60 22 0 30Z" fill="#02123a" />
            </svg>
            <May className="left-[3%] top-14 w-32 opacity-90 sm:w-44" />
            <May className="right-[4%] top-16 w-36 opacity-90 sm:w-48" />
            <May className="right-[28%] top-[42%] hidden w-24 opacity-70 lg:block" />
            <May className="left-[22%] top-[55%] hidden w-28 opacity-60 lg:block" />
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full sm:h-14" aria-hidden="true">
                <path d="M0 50C260 10 520 30 760 45s440 5 680-25V80H0Z" fill="#bbf7d0" />
                <path d="M0 68C300 45 640 75 960 62s320-12 480-6V80H0Z" fill="#86efac" />
            </svg>

            <div className="relative mx-auto max-w-trang px-trang">
                <div className="flex justify-center pt-4 sm:pt-6">
                    <div className="relative">
                        <h2 className="rounded-2xl bg-[#2cc3ee] px-6 py-2.5 text-2xl font-extrabold tracking-tight text-white sm:px-8 sm:py-3 sm:text-3xl">Mẫu nổi bật</h2>
                    </div>
                </div>

                <div className="mt-8 rounded-3xl bg-[#e3f7fd] p-4 ring-4 ring-[#b8ecfb] sm:p-6 lg:p-7">
                    <div className="flex flex-col items-end gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center">
                        <span className="hidden lg:block" aria-hidden="true" />
                        <div className="mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1.5 ring-1 ring-[#b8ecfb] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            {loaiList.map((l) => (
                                <button
                                    key={l.id}
                                    type="button"
                                    onClick={() => setTabChon(l.id)}
                                    aria-pressed={tabChon === l.id}
                                    className={`flex-none whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold transition ${tabChon === l.id
 ? 'bg-[#2cc3ee] font-bold text-white '
 : 'text-[#0f1b45]/75 hover:bg-[#e3f7fd] hover:text-[#0f1b45]'
 }`}
                                >
                                    {l.ten}
                                </button>
                            ))}
                        </div>
                        <Link
                            to={`/mau-website?loai=${tabChon}#khu-loc`}
                            className="inline-flex items-center gap-1.5 justify-self-end rounded-xl bg-[#2cc3ee] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#14a9d6] active:scale-95"
                        >
                            Xem thêm
                            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        </Link>
                    </div>

                    {noiBat.length === 0 ? (
                        <p className="py-12 text-center text-slate-500">Chưa có mẫu nào ở danh mục này.</p>
                    ) : (
                        <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                            {noiBat.map((m) => (
                                <div key={m.id} className="rounded-2xl">
                                    <TheMau mau={m} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

export default MauNoiBat;
