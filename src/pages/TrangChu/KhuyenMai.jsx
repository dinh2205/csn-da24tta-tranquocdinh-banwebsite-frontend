import { Fragment, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import bannerKhuyenMai from '../../assets/banner-khuyen-mai.webp';
import bannerBlackFriday from '../../assets/banner-black-friday-ngang.webp';
import TheMau from '../../components/sanpham/TheMau';
import { useDonHang } from '../../context/DonHangContext';
import { chuTren, docSuaGoc, moc, nenKhoi, useSuKienKM } from '../../data/suKienKM';
import { laBlackFriday, laDacBiet, soSanhBanChay, thoiGianBlackFriday, thoiGianSieuSale } from '../../utils/nhanMau';

// Các sự kiện có sẵn của khối: mỗi sự kiện có banner, thời gian, cách chọn mẫu và bộ màu riêng.
// Tính lại mỗi lần vẽ vì admin sửa được tên, banner, thời gian, tạm ẩn ở /admin/khuyen-mai (suaGoc: sieu-sale, black-friday)
const laySuKienCoSan = () => [
    {
        id: 'khuyen-mai',
        suaGoc: 'sieu-sale',
        ten: 'Khuyến mãi',
        anh: bannerKhuyenMai,
        altAnh: 'Siêu giảm giá mẫu website, ưu đãi đến 50%',
        rong: 2400,
        cao: 573,
        het: thoiGianSieuSale().ketThuc,
        link: '/mau-website?uudai=dacBiet',
        locMau: laDacBiet,
        mau: {
            khung: 'bg-[#41abff]',
            tabChon: 'bg-white text-[#0b57c7]',
            oSo: 'bg-white text-[#0b57c7] shadow-blue-950/30',
            nut: 'from-[#0f7ae5] to-[#0b57c7] text-white shadow-blue-950/30 hover:from-[#1a86ee] hover:to-[#0f63d6] hover:shadow-[0_8px_24px_rgba(11,87,199,0.55)]',
        },
    },
    {
        id: 'black-friday',
        suaGoc: 'black-friday',
        ten: 'Black Friday',
        anh: bannerBlackFriday,
        altAnh: 'Black Friday, siêu sale giảm giá mẫu website',
        rong: 2400,
        cao: 604,
        batDau: thoiGianBlackFriday().batDau,
        het: thoiGianBlackFriday().ketThuc,
        link: '/mau-website?uudai=blackFriday',
        locMau: laBlackFriday,
        blackFriday: true,
        mau: {
            khung: 'bg-gradient-to-b from-[#03185a] via-[#06308f] to-[#03185a]',
            tabChon: 'bg-[#22e3ff] text-[#03185a]',
            oSo: 'bg-[#22e3ff] text-[#03185a] shadow-cyan-400/30',
            nut: 'from-[#22e3ff] to-[#0aa6ff] text-[#03185a] shadow-cyan-400/30 hover:from-[#5aecff] hover:to-[#22b4ff] hover:shadow-[0_8px_24px_rgba(34,227,255,0.45)]',
        },
    },
]
    // Áp phần admin đã sửa: tên tab, banner (ảnh mới tỉ lệ 2400×573), bỏ sự kiện đang tạm ẩn
    .map((s) => {
        const sua = docSuaGoc(s.suaGoc);
        if (!sua) return s;
        return { ...s, ten: sua.ten || s.ten, tat: !!sua.tat, ...(sua.anh && { anh: sua.anh, rong: 2400, cao: 573, altAnh: `Banner sự kiện ${sua.ten || s.ten}` }) };
    })
    .filter((s) => !s.tat);

// Sự kiện admin tự tạo (data/suKienKM.js) đổi sang cùng dạng DS_SU_KIEN.
// Màu do admin chọn (mã hex) nên đi bằng style: nen (nền khối), chon (tab đang chọn, ô đếm ngược, nút)
const tuSuKienTuTao = (k) => {
    const { batDau, ketThuc } = moc(k);
    const chon = { background: k.mauNhan, color: chuTren(k.mauNhan) };
    return {
        id: k.id,
        ten: k.ten,
        anh: k.anh,
        altAnh: `Banner sự kiện ${k.ten}${k.giam ? `, giảm đến ${k.giam}%` : ''}`,
        rong: 2400,
        cao: 573,
        batDau,
        het: ketThuc,
        locMau: (m) => (k.dsMau ?? []).includes(m.id),
        tuTao: true,
        mau: { khung: '', tabChon: '', oSo: '', nut: '' },
        kieu: { khung: { background: nenKhoi(k.mauNen) }, chon, nut: chon },
    };
};

// Đồng hồ đếm ngược: tách riêng để mỗi giây chỉ vẽ lại phần này, không vẽ lại cả khối thẻ mẫu.
// Sự kiện chưa tới ngày thì đếm tới lúc bắt đầu, đang diễn ra thì đếm tới lúc kết thúc
function DemNguocSale({ suKien }) {
    const [bayGio, setBayGio] = useState(() => Date.now());
    useEffect(() => {
        const hen = setInterval(() => setBayGio(Date.now()), 1000);
        return () => clearInterval(hen);
    }, []);

    const chuaBatDau = suKien.batDau && bayGio < suKien.batDau;
    const giay = Math.max(0, Math.floor(((chuaBatDau ? suKien.batDau : suKien.het) - bayGio) / 1000));
    const oSo = [
        [Math.floor(giay / 86400), 'Ngày'],
        [Math.floor(giay / 3600) % 24, 'Giờ'],
        [Math.floor(giay / 60) % 60, 'Phút'],
        [giay % 60, 'Giây'],
    ];

    return (
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-5">
            <p className="flex items-center gap-2 whitespace-nowrap text-lg font-extrabold text-white sm:text-xl">
                <svg viewBox="0 0 24 24" className="h-6 w-6 flex-none text-white" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="13" r="8" />
                    <path d="M12 9v4l2.5 1.5M9.5 2.5h5" />
                </svg>
                {chuaBatDau ? 'Bắt đầu sau' : 'Hạn hết sự kiện'}
            </p>

            <div role="timer" className="flex items-start gap-1.5">
                {oSo.map(([so, nhan], i) => (
                    <Fragment key={nhan}>
                        {i > 0 && <span className="pt-1.5 text-xl font-black text-white" aria-hidden="true">:</span>}
                        <div className="text-center">
                            <span className={`flex h-11 w-12 items-center justify-center rounded-lg text-xl font-black tabular-nums shadow-md ${suKien.mau.oSo}`} style={suKien.kieu?.chon}>
                                {String(so).padStart(2, '0')}
                            </span>
                            <span className="mt-0.5 block text-xs font-semibold text-white">{nhan}</span>
                        </div>
                    </Fragment>
                ))}
            </div>
        </div>
    );
}

// KHUYẾN MÃI (ngay dưới banner đầu trang): tab sự kiện (2 sự kiện có sẵn + sự kiện admin tự tạo ở /admin/khuyen-mai), mỗi tab có đếm ngược + banner + tối đa 4 mẫu bán chạy nhất.
// Sự kiện nào hết hạn thì mất tab đó; hết cả 2 thì ẩn cả khối
// chon, onChon: tab đang mở (giữ ở TrangChu.jsx để banner ưu đãi bên phải đổi được); sự kiện đang chọn hết hạn thì tự về sự kiện còn lại
function KhuyenMai({ chon, onChon }) {
    const { mauCoLuotBan } = useDonHang();
    const [luc] = useState(() => Date.now());
    const suKienTuTao = useSuKienKM();
    const [moRong, setMoRong] = useState(false); // bấm "Xem tất cả" thì hiện hết mẫu ngay tại đây (bấm banner mới sang trang Mẫu website)

    const dsConHan = [...laySuKienCoSan(), ...suKienTuTao.filter((k) => !k.tat).map(tuSuKienTuTao)].filter((s) => luc <= s.het);
    if (dsConHan.length === 0) return null;
    const suKien = dsConHan.find((s) => s.id === chon) ?? dsConHan[0];

    const tatCaMau = mauCoLuotBan.filter(suKien.locMau).sort(soSanhBanChay);
    const mauHien = moRong ? tatCaMau : tatCaMau.slice(0, 4);

    return (
        <section id="khuyen-mai" className="scroll-mt-menu ">
            {/* Nền tràn sát hai mép màn hình, màu đổi theo sự kiện; nội dung bên trong thẳng hàng với cụm banner phía trên (max-w-trang + px-trang) */}
            <div className={`overflow-hidden pb-10 transition-colors duration-300 ${suKien.mau.khung}`} style={suKien.kieu?.khung}>
                {/* Dải tiêu đề: bóng ở đáy để tách khỏi banner. Tab sự kiện bên trái, đếm ngược bên phải (điện thoại thì xếp chồng) */}
                <div className="relative z-10 shadow-[0_8px_16px_rgba(11,31,77,0.45)]">
                    <div className="mx-auto max-w-trang px-trang">
                    <div className="flex flex-col items-center gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:justify-between">
                        <h2 className="sr-only">Sự kiện khuyến mãi</h2>
                        <div role="group" aria-label="Chọn sự kiện" className="flex rounded-full bg-black/25 p-1">
                            {dsConHan.map((s) => (
                                <button
                                    key={s.id}
                                    type="button"
                                    onClick={() => {
                                        onChon(s.id);
                                        setMoRong(false);
                                    }}
                                    aria-pressed={s.id === suKien.id}
                                    style={s.id === suKien.id ? s.kieu?.chon : undefined}
                                    className={`whitespace-nowrap rounded-full px-4 py-1.5 text-base font-extrabold uppercase tracking-wide transition sm:px-6 sm:py-2 sm:text-xl ${
                                        s.id === suKien.id ? `${s.mau.tabChon} shadow-md` : 'text-white hover:bg-white/15'
                                    }`}
                                >
                                    {s.ten}
                                </button>
                            ))}
                        </div>
                        <DemNguocSale suKien={suKien} />
                    </div>
                    </div>
                </div>

                {/* Khung banner cao bằng nhau ở mọi tab để chuyển tab không bị nhảy */}
                <div className="mx-auto max-w-trang px-trang">
                    {suKien.tuTao ? (
                        <div className="aspect-[2400/573] overflow-hidden">
                            <img src={suKien.anh} alt={suKien.altAnh} width={suKien.rong} height={suKien.cao} loading="lazy" className="block h-full w-full object-cover" />
                        </div>
                    ) : (
                        <Link to={suKien.link} className="block aspect-[2400/573] overflow-hidden">
                            <img src={suKien.anh} alt={suKien.altAnh} width={suKien.rong} height={suKien.cao} loading="lazy" className="block h-full w-full object-cover" />
                        </Link>
                    )}

                    {/* 4 thẻ kiểu nhỏ gọn: máy tính 1 hàng, màn nhỏ hơn 2 hàng */}
                    <div className="mx-auto mt-8 grid max-w-7xl grid-cols-2 gap-3 px-4 sm:gap-5 sm:px-8 lg:grid-cols-4">
                        {mauHien.map((m) => (
                            <TheMau key={m.id} mau={m} nho blackFriday={suKien.blackFriday} />
                        ))}
                    </div>
                </div>

                {/* Mọi sự kiện: bấm thì hiện hết mẫu ngay trong khung này, bấm lại để thu gọn */}
                {tatCaMau.length > 4 && (
                    <div className="mt-8 text-center">
                        <button
                            type="button"
                            onClick={() => setMoRong(!moRong)}
                            style={suKien.kieu?.nut}
                            className={`inline-flex items-center gap-2 rounded-xl px-10 py-3 font-bold shadow-md transition duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 ${suKien.tuTao ? 'hover:brightness-110' : `bg-gradient-to-r ${suKien.mau.nut}`}`}
                        >
                            {moRong ? 'Thu gọn' : `Xem tất cả ${tatCaMau.length} mẫu`}
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}

export default KhuyenMai;
