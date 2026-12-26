import { useState } from 'react';
import Icon from '../../components/chung/Icon';
import { dichVuThem, ICON_HT } from '../../data/noidung/hoTro';
import IconDichVu from './IconDichVu';
import { daChotGia } from '../../utils/hotro/yeuCauDichVu';
import { moChat } from '../../utils/hotro/phieuHoTro';
import anhTuVan from '../../assets/gioi-thieu/tu-van-vien-laptop.webp';

const ICON_CHAT = 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12ZM8 10h8M8 14h5';
const DAU_TICH = 'm5 13 4 4L19 7';

function CotViec({ tieuDe, ds }) {
    return (
        <div>
            <p className="font-bold">{tieuDe}</p>
            <ul className="mt-3 space-y-2.5">
                {ds.map((v) => (
                    <li key={v} className="flex gap-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                        <Icon d={DAU_TICH} className="mt-1 h-4 w-4 flex-none text-[#1863ff]" strokeWidth={2.6} />
                        {v}
                    </li>
                ))}
            </ul>
        </div>
    );
}

function ChiTietDichVu({ dv, yeuCau, onDat }) {
    return (
        <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-white text-[#0b1f4d] ring-1 ring-slate-200">
            <img src={dv.anh} alt={dv.moTaAnh} width="1600" height="700" loading="lazy" className="block h-auto w-full" />
            <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h3 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{dv.ten}</h3>
                {yeuCau && (
                    <p className="mt-4 flex items-center gap-2 text-sm font-semibold">
                        <span className={`h-2 w-2 rounded-full ${daChotGia(yeuCau) ? 'bg-amber-500' : 'bg-[#1863ff]'}`} aria-hidden="true" />
                        Yêu cầu {yeuCau.ma}: {daChotGia(yeuCau) ? 'Đang xử lý' : 'Chờ chốt giá'}
                    </p>
                )}
                <div className="my-6 grid gap-6 sm:grid-cols-2">
                    <CotViec tieuDe="Chúng tôi làm" ds={dv.lam} />
                    <CotViec tieuDe="Bạn chỉ cần gửi" ds={dv.canGui} />
                </div>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-slate-200 pt-6">
                    <p className="text-slate-500">
                        Giá từ <span className="block text-3xl font-extrabold tracking-tight text-[#0b1f4d]">{dv.gia}</span>
                    </p>
                    <button
                        type="button"
                        onClick={() => onDat(dv)}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#1863ff] px-6 py-3.5 font-bold text-white transition hover:bg-[#0f52e0] active:scale-[0.98]"
                    >
                        {yeuCau ? 'Xem yêu cầu' : 'Đặt dịch vụ này'}
                        <Icon d={ICON_HT.muiTen} />
                    </button>
                </div>
            </div>
        </div>
    );
}

function ChonDichVu({ timYeuCau, onDat }) {
    const [chon, setChon] = useState(0);
    const chiTiet = (dv) => <ChiTietDichVu dv={dv} yeuCau={timYeuCau(dv.ten)} onDat={onDat} />;
    return (
        <>
            <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <ul className="grid gap-2.5 max-lg:content-start lg:grid-rows-6">
                    {dichVuThem.map((d, i) => {
                        const dangChon = i === chon;
                        return (
                            <li key={d.ten}>
                                <button
                                    type="button"
                                    onClick={() => setChon(i)}
                                    aria-pressed={dangChon}
                                    className={`flex w-full items-center gap-4 lg:h-full rounded-2xl p-4 text-left ring-1 transition ${
                                        dangChon ? 'bg-linear-to-r from-[#0b46cf] to-[#2b8bff] text-white ring-transparent' : 'bg-white text-[#0b1f4d] ring-slate-200 hover:bg-blue-50 hover:ring-[#1863ff]/40'
                                    }`}
                                >
                                    <span className={`flex h-14 w-14 flex-none items-center justify-center rounded-2xl lg:h-16 lg:w-16 ${dangChon ? 'bg-white' : 'bg-[#eaf1ff]'}`}>
                                        <IconDichVu ten={d.ten} className="h-9 w-9 lg:h-10 lg:w-10" />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-balance font-bold leading-snug lg:text-lg">{d.nhuCau}</span>
                                        <span className={`mt-0.5 block text-sm ${dangChon ? 'text-blue-50' : 'text-slate-500'}`}>{d.ten}</span>
                                    </span>
                                    <Icon d="m9 6 6 6-6 6" className={`h-5 w-5 flex-none max-lg:rotate-90 ${dangChon ? '' : 'text-slate-300'}`} strokeWidth={2.4} />
                                </button>
                                {dangChon && <div className="mt-2.5 lg:hidden">{chiTiet(d)}</div>}
                            </li>
                        );
                    })}
                </ul>
                <div className="hidden lg:block" aria-live="polite">{chiTiet(dichVuThem[chon])}</div>
            </div>
            <div className="relative mt-14 flex flex-col gap-5 rounded-2xl bg-[#e3ecff] p-6 sm:mt-20 sm:py-7 sm:pl-60 sm:pr-8 lg:flex-row lg:items-center lg:justify-between">
                <img src={anhTuVan} alt="" width="865" height="873" loading="lazy" className="pointer-events-none absolute bottom-0 left-6 hidden h-48 w-auto sm:block" />
                <div>
                    <p className="text-balance text-xl font-extrabold leading-snug tracking-tight text-[#0b1f4d] sm:text-2xl">Chưa biết nên chọn dịch vụ nào?</p>
                    <p className="mt-1 text-slate-600">Kể tình trạng website của bạn, tư vấn viên sẽ gợi ý dịch vụ phù hợp.</p>
                </div>
                <div className="flex flex-none flex-wrap gap-3">
                    <button type="button" onClick={() => moChat()} className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#1863ff] px-6 py-3.5 font-bold text-white transition hover:bg-[#0f52e0] active:scale-[0.98]">
                        <Icon d={ICON_CHAT} className="h-5 w-5" strokeWidth={2} />
                        Chat ngay
                    </button>
                    <a href="tel:0989264583" className="inline-flex items-center whitespace-nowrap rounded-xl bg-white px-6 py-3.5 font-bold text-[#0b1f4d] transition hover:bg-blue-50 active:scale-[0.98]">
                        0989 264 583
                    </a>
                </div>
            </div>
        </>
    );
}

export default ChonDichVu;
