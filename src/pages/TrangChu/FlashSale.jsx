import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { dinhDangGia } from '../../utils/chuyenDoi';
import { anGoc, laFlashSale, phanTramGiam } from '../../utils/nhanMau';
import { docSuaGoc, useSuKienKM } from '../../data/suKienKM';

// Bộ lọc "Flash sale" ở trang Mẫu website: tất cả mẫu đang Flash Sale
const LINK_FLASH = '/mau-website?uudai=flashSale';

// Mốc 0 giờ của ngày kế tiếp (giờ máy người xem): đồng hồ đếm trong ngày, qua ngày mới thì đếm lại
const cuoiNgay = (luc) => {
    const d = new Date(luc);
    d.setHours(24, 0, 0, 0);
    return d.getTime();
};

// Tách riêng để mỗi giây chỉ vẽ lại đồng hồ, không vẽ lại cả dải thẻ
export function DemNguocTrongNgay() {
    const [bayGio, setBayGio] = useState(() => Date.now());
    useEffect(() => {
        const hen = setInterval(() => setBayGio(Date.now()), 1000);
        return () => clearInterval(hen);
    }, []);

    const giay = Math.ceil((cuoiNgay(bayGio) - bayGio) / 1000);
    const oSo = [
        [Math.floor(giay / 3600), 'Giờ'],
        [Math.floor(giay / 60) % 60, 'Phút'],
        [giay % 60, 'Giây'],
    ];

    return (
        <div className="flex items-center gap-3">
            <p className="whitespace-nowrap text-sm font-bold text-white sm:text-base">Kết thúc trong</p>
            <div role="timer" className="flex items-start gap-1.5">
                {oSo.map(([so, nhan], i) => (
                    <Fragment key={nhan}>
                        {i > 0 && <span className="pt-1 text-xl font-black text-[#fbd43b]" aria-hidden="true">:</span>}
                        <div className="text-center">
                            <span className="flex h-10 w-12 items-center justify-center rounded-lg bg-gradient-to-b from-[#3b82ff] to-[#1450d8] text-xl font-black tabular-nums text-white shadow-md shadow-black/30 ring-1 ring-white/25">
                                {String(so).padStart(2, '0')}
                            </span>
                            <span className="mt-0.5 block text-[11px] font-semibold leading-none text-white">{nhan}</span>
                        </div>
                    </Fragment>
                ))}
            </div>
        </div>
    );
}

// Thẻ gọn trong Flash Sale. Thanh "Đã bán" dài theo lượt bán so với mẫu bán nhiều nhất trong khối
function TheFlash({ mau, banNhieuNhat }) {
    const doDai = 55 + 45 * (mau.luotBan / (banNhieuNhat || 1));
    return (
        <Link to={`/mau-website/${mau.id}`} className="group flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <span className="block overflow-hidden">
                <img src={mau.anh[0]} alt={mau.ten} loading="lazy" className="block aspect-16/10 w-full object-cover object-top transition duration-300 group-hover:scale-105" />
            </span>
            <span className="flex flex-1 flex-col p-2.5">
                <span className="line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-slate-800 group-hover:text-blue-700">{mau.ten}</span>
                <span className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
                    <span className="font-extrabold text-red-600">{dinhDangGia(mau.gia)}</span>
                    <span className="text-xs text-slate-400 line-through">{dinhDangGia(mau.giaGoc)}</span>
                </span>
                <span className="mb-2 mt-1 w-fit rounded-md bg-red-500 px-2 py-0.5 text-sm font-bold text-white">-{phanTramGiam(mau)}%</span>
                <span className="relative mt-auto block h-5 overflow-hidden rounded-full bg-blue-100">
                    <span className="block h-full rounded-full bg-gradient-to-r from-sky-500 to-blue-600" style={{ width: `${doDai}%` }} />
                    <span className="absolute inset-y-0 left-2 flex items-center text-[11px] font-semibold text-white">Đã bán {mau.luotBan}</span>
                </span>
            </span>
        </Link>
    );
}

function NutCuon({ huong, onClick, an }) {
    const trai = huong === 'trai';
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={trai ? 'Xem mẫu trước' : 'Xem mẫu sau'}
            className={`absolute top-[28%] z-10 h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-800 shadow-lg ring-1 ring-black/5 transition hover:bg-blue-50 active:scale-90 ${trai ? '-left-2 sm:-left-3' : '-right-2 sm:-right-3'} ${an ? 'flex lg:hidden' : 'flex'}`}
        >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={trai ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'} />
            </svg>
        </button>
    );
}

// FLASH SALE 24H: đồng hồ đếm tới hết ngày + 5 mẫu của đợt này (qua ngày đổi đợt mới, xem utils/flashSale.js), kéo ngang bằng mũi tên
function FlashSale() {
    const { mauCoLuotBan } = useDonHang();
    const dai = useRef(null);
    useSuKienKM(); // vẽ lại khi admin sửa sự kiện (cả tab khác)
    const mauSale = mauCoLuotBan.filter((m) => !m.daAn && laFlashSale(m));
    // Admin bấm "Tạm ẩn khỏi Trang chủ" ở /admin/khuyen-mai thì ẩn cả khối; đổi tên thì tiêu đề đổi theo
    if (mauSale.length === 0 || anGoc('flash-sale')) return null;
    const tieuDe = docSuaGoc('flash-sale')?.ten || 'Flash sale 24h';

    const banNhieuNhat = Math.max(...mauSale.map((m) => m.luotBan));
    const giamNhieuNhat = Math.max(...mauSale.map(phanTramGiam));
    // Cuộn đúng 1 thẻ (chiều rộng thẻ + khoảng cách 12px)
    const cuon = (huong) => dai.current?.scrollBy({ left: huong * ((dai.current.firstElementChild?.offsetWidth ?? 0) + 12), behavior: 'smooth' });
    const itThe = mauSale.length <= 5; // máy tính vừa đủ 5 thẻ thì không cần mũi tên

    return (
        // scroll-mt-menu: bấm banner Flash Sale thì khung dừng ngay dưới thanh menu
        // Tông xanh đậm + vàng giống ảnh banner Flash Sale, nền sát hai mép màn hình
        <section id="flash-sale" className="relative scroll-mt-menu overflow-hidden bg-gradient-to-br from-[#2440aa] to-[#1f277d]">
            {/* Mảng vàng chéo góc phải (máy tính; màn nhỏ đồng hồ xuống hàng, vào mảng vàng sẽ khó đọc nên ẩn) */}
            <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-br from-[#fbd43b] to-[#f9ce16] [clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)] lg:block" aria-hidden="true" />

            {/* Nội dung giữ khung giữa như các khối khác */}
            <div className="relative mx-auto max-w-trang px-trang py-8 sm:py-12">
                {/* Máy tính: tên bên trái, đồng hồ chính giữa, nút bên phải. Màn nhỏ hơn: tự xuống hàng */}
                <div className="relative flex flex-wrap items-center gap-x-8 gap-y-2 lg:grid lg:grid-cols-[1fr_auto_1fr]">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                        <h2 className="w-fit rounded-xl bg-gradient-to-b from-[#faaa04] to-orange-500 px-4 py-1 text-2xl font-black uppercase italic tracking-tight text-white shadow-md shadow-black/30 sm:text-3xl">
                            {tieuDe}
                        </h2>
                        {/* Mức giảm cao nhất trong đợt, số to cho dễ nhớ */}
                        <p className="flex items-center gap-2 whitespace-nowrap text-white">
                            <span className="text-sm font-extrabold uppercase leading-tight sm:text-base">Giảm<br />đến</span>
                            <span className="text-5xl font-black italic leading-none tracking-tight text-[#fbd43b] drop-shadow-[0_3px_0_rgba(0,0,0,0.3)] sm:text-6xl">
                                {giamNhieuNhat}<span className="text-3xl sm:text-4xl">%</span>
                            </span>
                        </p>
                    </div>
                    <DemNguocTrongNgay />
                    <Link to={LINK_FLASH} className="ml-auto inline-flex items-center gap-1 justify-self-end rounded-lg bg-[#fbd43b] px-4 py-2 text-sm font-bold text-[#1f277d] shadow-sm transition hover:bg-amber-300 lg:bg-[#1f277d] lg:text-white lg:hover:bg-[#2440aa]">
                        Xem tất cả
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M9 6l6 6-6 6" />
                        </svg>
                    </Link>
                </div>

                <div className="relative mt-4">
                    {/* Điện thoại 2 thẻ, máy tính bảng 3 thẻ, máy tính 5 thẻ một lần nhìn; còn lại kéo ngang */}
                    <div ref={dai} className="flex snap-x gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {mauSale.map((m) => (
                            <div key={m.id} className="w-[calc((100%-0.75rem)/2)] flex-none snap-start sm:w-[calc((100%-1.5rem)/3)] lg:w-[calc((100%-3rem)/5)]">
                                <TheFlash mau={m} banNhieuNhat={banNhieuNhat} />
                            </div>
                        ))}
                    </div>
                    <NutCuon huong="trai" onClick={() => cuon(-1)} an={itThe} />
                    <NutCuon huong="phai" onClick={() => cuon(1)} an={itThe} />
                </div>
            </div>
        </section>
    );
}

export default FlashSale;
