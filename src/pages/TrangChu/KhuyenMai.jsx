import { Fragment, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import bannerBlackFriday from '../../assets/banner-black-friday-ngang.webp';
import TheMau from '../../components/sanpham/TheMau';
import BannerSieuSale from './BannerSieuSale';
import { chaoGiangSinh } from '../../utils/amthanh/amThanhGiangSinh';
import { LE_CUA_UU_DAI, UU_DAI_CUA_SU_KIEN } from '../../utils/ngayle/cheDoNoel';
import { useDonHang } from '../../context/DonHangContext';
import { chuTren, docSuaGoc, moc, nenKhoi, useSuKienKM } from '../../data/khuyenmai/suKienKM';
import { laBlackFriday, laDacBiet, soSanhBanChay, thoiGianBlackFriday, thoiGianSieuSale } from '../../utils/khuyenmai/nhanMau';

const laySuKienCoSan = () => [
    {
        id: 'khuyen-mai',
        suaGoc: 'sieu-sale',
        ten: 'Khuyến mãi',
        veBanner: true,
        altAnh: 'Siêu giảm giá mẫu website, ưu đãi đến 50%',
        rong: 2400,
        cao: 573,
        het: thoiGianSieuSale().ketThuc,
        link: '/mau-website?uudai=dacBiet',
        locMau: laDacBiet,
        mau: {
            khung: 'bg-gradient-to-b from-[#0f66e6] via-[#0c57d0] to-[#0a45ad]',
            tabChon: 'bg-white text-[#0b57c7]',
            oSo: 'bg-white text-[#0b57c7]',
            nut: 'from-[#a8ffc5] to-[#3fe08a] text-[#073a8c] hover:from-[#c2ffd7] hover:to-[#5cea9d]',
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
            oSo: 'bg-[#22e3ff] text-[#03185a]',
            nut: 'from-[#22e3ff] to-[#0aa6ff] text-[#03185a] hover:from-[#5aecff] hover:to-[#22b4ff]',
        },
    },
]
    .map((s) => {
        const sua = docSuaGoc(s.suaGoc);
        if (!sua) return s;
        return { ...s, ten: sua.ten || s.ten, tat: !!sua.tat, ...(sua.anh && { anh: sua.anh, veBanner: false, rong: 2400, cao: 573, altAnh: `Banner sự kiện ${sua.ten || s.ten}` }) };
    })
    .filter((s) => !s.tat);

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
        link: `/mau-website?uudai=${UU_DAI_CUA_SU_KIEN[k.id] ?? k.id}`,
        tuTao: true,
        mau: { khung: '', tabChon: '', oSo: '', nut: '' },
        kieu: { khung: { background: nenKhoi(k.mauNen) }, chon, nut: chon },
    };
};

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
                            <span className={`flex h-11 w-12 items-center justify-center rounded-lg text-xl font-black tabular-nums ${suKien.mau.oSo}`} style={suKien.kieu?.chon}>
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

function KhuyenMai({ chon, onChon }) {
    const { mauCoLuotBan } = useDonHang();
    const [luc] = useState(() => Date.now());
    const suKienTuTao = useSuKienKM();

    const dsConHan = [...laySuKienCoSan(), ...suKienTuTao.filter((k) => !k.tat).map(tuSuKienTuTao)].filter((s) => luc <= s.het);
    if (dsConHan.length === 0) return null;
    const suKien = dsConHan.find((s) => s.id === chon) ?? dsConHan[0];

    const tatCaMau = mauCoLuotBan.filter(suKien.locMau).sort(soSanhBanChay);
    const mauHien = tatCaMau.slice(0, 4);

    return (
        <section id="khuyen-mai" className="scroll-mt-menu">
            <div className={`overflow-hidden pb-10 transition-colors duration-300 ${suKien.mau.khung}`} style={suKien.kieu?.khung}>
                <div className="relative z-10">
                    <div className="mx-auto max-w-trang px-trang">
                    <div className="flex flex-col items-center gap-3 px-4 py-6 sm:px-6 lg:flex-row lg:justify-between">
                        <h2 className="sr-only">Sự kiện khuyến mãi</h2>
                        <div role="group" aria-label="Chọn sự kiện" className="flex flex-wrap justify-center rounded-3xl bg-black/25 p-1 lg:flex-nowrap lg:rounded-full">
                            {dsConHan.map((s) => (
                                <button
                                    key={s.id}
                                    type="button"
                                    onClick={() => {
                                        onChon(s.id);
                                    }}
                                    aria-pressed={s.id === suKien.id}
                                    style={s.id === suKien.id ? s.kieu?.chon : undefined}
                                    className={`whitespace-nowrap rounded-full px-4 py-1.5 text-base font-extrabold uppercase tracking-wide transition sm:py-2 2xl:px-6 2xl:text-xl ${
                                        s.id === suKien.id ? `${s.mau.tabChon}` : 'text-white hover:bg-white/15'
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

                <div className="mx-auto max-w-trang px-trang">
                    {suKien.tuTao ? (
                        <div className="aspect-[2400/573] overflow-hidden">
                            <img src={suKien.anh} alt={suKien.altAnh} width={suKien.rong} height={suKien.cao} loading="lazy" className="block h-full w-full object-cover" />
                        </div>
                    ) : (
                        <Link to={suKien.link} className="block aspect-[2400/573] overflow-hidden">
                            {suKien.veBanner ? (
                                <BannerSieuSale className="block h-full w-full" />
                            ) : (
                                <img src={suKien.anh} alt={suKien.altAnh} width={suKien.rong} height={suKien.cao} loading="lazy" className="block h-full w-full object-cover" />
                            )}
                        </Link>
                    )}

                    <div className="mx-auto mt-8 grid max-w-7xl grid-cols-2 gap-3 px-4 sm:gap-5 sm:px-8 lg:grid-cols-4">
                        {mauHien.map((m) => (
                            <TheMau key={m.id} mau={m} nho blackFriday={suKien.blackFriday} />
                        ))}
                    </div>
                </div>

                {tatCaMau.length > 4 && (
                    <div className="mt-8 text-center">
                        <Link
                            to={suKien.link ?? '/mau-website'}
                            onClick={() => UU_DAI_CUA_SU_KIEN[suKien.id] && chaoGiangSinh(LE_CUA_UU_DAI[UU_DAI_CUA_SU_KIEN[suKien.id]])}
                            style={suKien.kieu?.nut}
                            className={`inline-flex items-center gap-2 rounded-xl px-10 py-3 font-bold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 ${suKien.tuTao ? 'hover:brightness-110' : `bg-gradient-to-r ${suKien.mau.nut}`}`}
                        >
                            Xem tất cả {tatCaMau.length} mẫu
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
}

export default KhuyenMai;
