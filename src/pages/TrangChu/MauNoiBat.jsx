import { useState } from 'react';
import { Link } from 'react-router-dom';
import TheMau from '../../components/sanpham/TheMau';
import { loaiList } from '../../data/mau/danhmuc';
import { useDonHang } from '../../context/DonHangContext';
import { laBlackFriday, laDacBiet, laFlashSale } from '../../utils/khuyenmai/nhanMau';
import { docLuotXem, tinhLuotXem } from '../../utils/khuyenmai/flashSale';
import { tongHopDanhGia } from '../../data/mau/chiTietMau';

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
        <section className="relative overflow-hidden khung-giap pb-8 pt-6 sm:pb-10 sm:pt-8">

            <div className="relative mx-auto max-w-trang px-trang">
                <div className="flex justify-center pt-4 sm:pt-6">
                    <div className="relative">
                        <h2 className="rounded-2xl bg-[#2cc3ee] px-6 py-2.5 text-2xl font-extrabold tracking-tight text-white sm:px-8 sm:py-3 sm:text-3xl">Mẫu nổi bật</h2>
                    </div>
                </div>

                <div className="mt-8">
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
                                <div key={m.id} className="[&_.the-mau]:ring-1 [&_.the-mau]:ring-slate-200">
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
