import { useState } from 'react';
import { Link } from 'react-router-dom';
import TheMau from '../../components/sanpham/TheMau';
import { loaiList } from '../../data/danhmuc';
import { useDonHang } from '../../context/DonHangContext';
import { laBlackFriday, laDacBiet, laFlashSale } from '../../utils/nhanMau';
import { docLuotXem, tinhLuotXem } from '../../utils/flashSale';
import { tongHopDanhGia } from '../../data/chiTietMau';
import nenMauNoiBat from '../../assets/nen-mau-noi-bat.webp';

// Con bạch tuộc nhỏ (SVG) trên nhãn "Mẫu nổi bật": tông xanh ngọc như tiêu đề, đầu tròn, 2 mắt to, má hồng, 6 xúc tu cong
function ConBachTuoc({ className = '' }) {
    return (
        <svg viewBox="0 0 120 110" className={className} aria-hidden="true">
            <defs>
                <radialGradient id="dau-bach-tuoc" cx="0.4" cy="0.3" r="0.75">
                    <stop offset="0" stopColor="#a5f0ff" />
                    <stop offset="0.55" stopColor="#4fd8ff" />
                    <stop offset="1" stopColor="#14a9d6" />
                </radialGradient>
            </defs>
            {/* Xúc tu (vẽ trước để nằm dưới đầu), mỗi cái cuộn đầu */}
            <g fill="none" stroke="#2cc3ee" strokeWidth="9" strokeLinecap="round">
                <path d="M34 62c-10 8-18 14-16 26 1 6 9 6 9 0" />
                <path d="M45 68c-4 10-8 18-4 28 3 5 10 3 8-3" />
                <path d="M56 70c0 10 0 22 6 30 4 4 10 0 6-5" />
                <path d="M66 70c2 10 6 20 14 25 5 2 9-4 3-7" />
                <path d="M77 66c6 8 14 13 22 14 6 0 6-8 0-7" />
                <path d="M86 58c8 4 16 4 22 0 4-4-2-9-5-4" />
            </g>
            {/* Giác hút nhỏ trên xúc tu */}
            <g fill="#bdf5ff">
                <circle cx="22" cy="84" r="2" />
                <circle cx="43" cy="88" r="2" />
                <circle cx="59" cy="93" r="2" />
                <circle cx="76" cy="90" r="2" />
                <circle cx="94" cy="77" r="2" />
            </g>
            {/* Đầu */}
            <path d="M60 6c22 0 36 16 36 36 0 16-10 28-36 28S24 58 24 42C24 22 38 6 60 6Z" fill="url(#dau-bach-tuoc)" stroke="#0e8fba" strokeWidth="2" />
            {/* Ánh sáng trên đầu */}
            <ellipse cx="48" cy="20" rx="8" ry="5" fill="#ffffff" opacity="0.55" transform="rotate(-20 48 20)" />
            {/* Mắt */}
            <circle cx="49" cy="44" r="8" fill="#fff" />
            <circle cx="71" cy="44" r="8" fill="#fff" />
            <circle cx="50.5" cy="45" r="4.2" fill="#031a5f" />
            <circle cx="69.5" cy="45" r="4.2" fill="#031a5f" />
            <circle cx="52" cy="43.5" r="1.4" fill="#fff" />
            <circle cx="71" cy="43.5" r="1.4" fill="#fff" />
            {/* Má hồng + miệng cười */}
            <circle cx="40" cy="54" r="4" fill="#ff8fb1" opacity="0.8" />
            <circle cx="80" cy="54" r="4" fill="#ff8fb1" opacity="0.8" />
            <path d="M55 56q5 5 10 0" stroke="#031a5f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
    );
}

// 4. MẪU NỔI BẬT: 4 mẫu tốt nhất của danh mục, chấm điểm theo 3 tiêu chí:
//    mua nhiều (40%) + xem nhiều (30%) + đánh giá cao (30%, sao trung bình nhân độ tin cậy theo số lượt đánh giá).
//    Mẫu đang nằm ở khối khuyến mãi (Siêu sale, Flash sale, Black Friday, sự kiện admin tạo) KHÔNG hiện ở đây để khỏi lặp nhiều chỗ;
//    danh mục ít mẫu quá thì mới lấy thêm mẫu khuyến mãi cho đủ 4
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
        // Đệm dưới lớn: chừa khoảng trống dưới các thẻ để lộ đáy biển (đá, rong, sao biển) của ảnh nền
        <section className="relative overflow-hidden bg-slate-900 pb-24 pt-6 sm:pb-28 lg:pb-32">
            {/* Ảnh nền đáy biển: kéo dài xuống dưới khung 1.5rem (bị cắt) để bỏ dải cát trống ở đáy ảnh, đá + rong nằm sát mép dưới khối */}
            <div
                className="pointer-events-none absolute inset-x-0 -bottom-6 top-0 bg-cover bg-bottom"
                style={{ backgroundImage: `url(${nenMauNoiBat})` }}
                aria-hidden="true"
            />
            {/* Lớp nước xanh */}
            <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a2a6b]/30 via-[#0b4f8a]/25 to-[#0e6b9a]/15"
                aria-hidden="true"
            />
            {/* Đáy khối mờ dần sang đúng màu nền khối "Bộ sưu tập mới nhất" (#58707a) bên dưới, 2 khối hòa liền không thấy đường cắt */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-b from-transparent to-[#58707a]/80" aria-hidden="true" />
            {/* Phủ tối phần tiêu đề */}
            <div
                className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-[#001233]/70 to-transparent"
                aria-hidden="true"
            />

            <div className="relative mx-auto max-w-trang px-trang">
                {/* Tiêu đề dạng nhãn xanh ngọc (cùng tông tiêu đề cũ), con bạch tuộc ngồi trên mép phải nhãn, xúc tu thả xuống cạnh nhãn
                    (cùng kiểu nhãn + con cua ở "Bộ sưu tập mới nhất") */}
                <div className="flex justify-center pt-8 sm:pt-10">
                    <div className="relative">
                        <ConBachTuoc className="cua-ngo absolute -right-6 -top-12 h-16 w-auto drop-shadow-md sm:-right-8 sm:-top-14 sm:h-20" />
                        <h2 className="rounded-2xl bg-[#2cc3ee] px-6 py-2.5 text-2xl font-extrabold tracking-tight text-white sm:px-8 sm:py-3 sm:text-3xl">
                            Mẫu nổi bật
                        </h2>
                    </div>
                </div>

                {/* Hàng danh mục: thanh chọn danh mục ở giữa, nút "Xem thêm" ở góc phải cùng hàng (máy tính).
                    Màn hẹp: thanh danh mục kéo ngang, nút xuống dưới canh phải */}
                <div className="mt-8 flex flex-col items-end gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center">
                <span className="hidden lg:block" aria-hidden="true" />
                <div className="mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-black/30 p-1.5 ring-1 ring-white/10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {loaiList.map((l) => (
                        <button
                            key={l.id}
                            type="button"
                            onClick={() => setTabChon(l.id)}
                            aria-pressed={tabChon === l.id}
                            className={`flex-none whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold transition ${tabChon === l.id
                                ? 'bg-[#2cc3ee] font-bold text-white shadow-md'
                                : 'text-white/80 hover:bg-white/10 hover:text-white'
                                }`}
                        >
                            {l.ten}
                        </button>
                    ))}
                </div>
                <Link
                    to={`/mau-website?loai=${tabChon}#khu-loc`}
                    className="inline-flex items-center gap-1.5 justify-self-end rounded-xl bg-[#2cc3ee] px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-[#14a9d6] active:scale-95"
                >
                    Xem thêm
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                </Link>
                </div>

                {noiBat.length === 0 ? (
                    <p className="mt-12 text-center text-slate-200">Chưa có mẫu nào ở danh mục này.</p>
                ) : (
                    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {noiBat.map((m) => (
                            <div key={m.id} className="rounded-2xl shadow-[0_12px_32px_-8px_rgba(0,0,0,0.55)]">
                                <TheMau mau={m} />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

export default MauNoiBat;
