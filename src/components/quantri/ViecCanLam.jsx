import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../chung/Icon';
import logoZalo from '../../assets/ho-tro/logo-zalo.svg';
import { THE } from '../../pages/QuanTri/mauQuanTri';
import { useDongBo } from '../../utils/useDongBo';
import { KHOA_LIEN_HE, SU_KIEN_LIEN_HE, docLienHe, laGapLienHe } from '../../utils/lienHe';
import { KHOA_PHIEU, SU_KIEN_DOI_PHIEU, chuaTraLoi, docPhieu } from '../../utils/phieuHoTro';
import { KHOA_YEU_CAU, SU_KIEN_DOI, daXong, docYeuCau } from '../../utils/yeuCauDichVu';

// VIỆC CẦN LÀM (đầu trang Tổng quan quản trị): BẢN TÓM TẮT, không liệt kê lại từng dòng (chi tiết ở bảng / trang riêng).
//   Mỗi ô 1 loại việc: số việc, việc chờ lâu nhất, nút đi tới chỗ xử lý (Yêu cầu liên hệ thì cuộn xuống bảng bên dưới).
//   Yêu cầu liên hệ GẤP (khách đã mua mà gặp lỗi: không tải được, hết hạn link...) hiện riêng 1 dòng đỏ ở trên.
// Hết việc thì thu gọn còn 1 dòng.

// Đã chờ bao lâu: "25 phút", "5 giờ", "2 ngày"
const daCho = (luc) => {
    const ph = Math.max(0, Math.floor((Date.now() - new Date(luc)) / 60000));
    if (ph < 60) return `${Math.max(1, ph)} phút`;
    if (ph < 1440) return `${Math.floor(ph / 60)} giờ`;
    return `${Math.floor(ph / 1440)} ngày`;
};
// Icon đặc (tô kín) cho ô việc, kiểu bộ icon Heroicons Solid
const ICON_DAC = {
    dienThoai: 'M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z',
    the: 'M4.5 3.75a3 3 0 0 0-3 3v.75h21v-.75a3 3 0 0 0-3-3h-15ZM22.5 9.75h-21v7.5a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3v-7.5Zm-18 3.75a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 0 1.5h-6a.75.75 0 0 1-.75-.75Zm.75 2.25a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3Z',
    tinNhan: 'M4.804 21.644A6.707 6.707 0 0 0 6 21.75a6.721 6.721 0 0 0 3.583-1.029c.774.182 1.584.279 2.417.279 5.322 0 9.75-3.97 9.75-9 0-5.03-4.428-9-9.75-9s-9.75 3.97-9.75 9c0 2.409 1.025 4.587 2.674 6.192.232.226.277.428.254.543a3.73 3.73 0 0 1-.814 1.686.75.75 0 0 0 .44 1.223ZM8.25 10.875a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25ZM10.875 12a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Zm4.875-1.125a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25Z',
    capTap: 'M7.5 5.25a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v.205c.933.085 1.857.197 2.774.334 1.454.218 2.476 1.483 2.476 2.917v3.033c0 1.211-.734 2.352-1.936 2.752A24.726 24.726 0 0 1 12 15.75c-2.73 0-5.357-.442-7.814-1.259-1.202-.4-1.936-1.541-1.936-2.752V8.706c0-1.434 1.022-2.7 2.476-2.917A48.814 48.814 0 0 1 7.5 5.455V5.25Zm7.5 0v.09a49.488 49.488 0 0 0-6 0v-.09a1.5 1.5 0 0 1 1.5-1.5h3a1.5 1.5 0 0 1 1.5 1.5Zm-3 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM3 18.4v-2.796a4.3 4.3 0 0 0 .713.31A26.226 26.226 0 0 0 12 17.25c2.892 0 5.68-.468 8.287-1.335.252-.084.49-.189.713-.311V18.4c0 1.452-1.047 2.728-2.523 2.923-2.12.282-4.282.427-6.477.427a49.19 49.19 0 0 1-6.477-.427C4.047 21.128 3 19.852 3 18.4Z',
    canhBao: 'M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z',
};
const DONG_HO = 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2';
const MUI_PHAI = 'M9 6l6 6-6 6';
const MUI_XUONG = 'M6 9l6 6 6-6';
// IconDac: span bọc (className / style cho ô nền) + svg tô kín 55% ô; dùng làm icon nút thì className là cỡ icon
function IconDac({ d, className, style }) {
    return (
        <span className={className} style={style} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-[55%] w-[55%] min-h-4 min-w-4">
                <path fillRule="evenodd" clipRule="evenodd" d={d} />
            </svg>
        </span>
    );
}

const cuNhat = (ds, lay) => ds.reduce((c, x) => (!c || new Date(lay(x)) < new Date(lay(c)) ? x : c), null);

function ViecCanLam({ donChoXacNhan }) {
    const [lienHe, setLienHe] = useState(docLienHe);
    const [phieu, setPhieu] = useState(docPhieu);
    const [yeuCau, setYeuCau] = useState(docYeuCau);
    useDongBo(KHOA_LIEN_HE, SU_KIEN_LIEN_HE, () => setLienHe(docLienHe()));
    useDongBo(KHOA_PHIEU, SU_KIEN_DOI_PHIEU, () => setPhieu(docPhieu()));
    useDongBo(KHOA_YEU_CAU, SU_KIEN_DOI, () => setYeuCau(docYeuCau()));

    const lhCho = lienHe.filter((x) => x.trangThai !== 'da-lien-he');
    const lhGap = lhCho.filter(laGapLienHe);
    const phCho = phieu.filter(chuaTraLoi);
    const ycMoi = yeuCau.filter((y) => y.moiChoAdmin && !daXong(y));
    const lucPhieu = (p) => p.traoDoi.at(-1)?.luc ?? p.ngay;

    const nhom = [
        { id: 'lh', ten: 'Yêu cầu liên hệ chưa gọi', so: lhCho.length, cu: cuNhat(lhCho, (x) => x.luc), luc: (x) => x.luc, ma: (x) => x.ma, href: '#yeu-cau-lien-he', nut: 'Xem bảng', iconNut: MUI_XUONG, mau: '#f59e0b', icon: ICON_DAC.dienThoai },
        { id: 'don', ten: 'Đơn chờ xác nhận thanh toán', so: donChoXacNhan.length, cu: cuNhat(donChoXacNhan, (d) => d.lucDat ?? d.ngay), luc: (d) => d.lucDat ?? d.ngay, ma: (d) => d.ma, to: '/admin/don-hang', nut: 'Xác nhận', mau: '#f97316', icon: ICON_DAC.the },
        { id: 'ph', ten: 'Tin nhắn chưa trả lời', so: phCho.length, cu: cuNhat(phCho, lucPhieu), luc: lucPhieu, ma: (p) => p.hoTen, to: '/admin/phieu-ho-tro', nut: 'Trả lời', mau: '#0ea5e9', icon: ICON_DAC.tinNhan },
        { id: 'yc', ten: 'Yêu cầu dịch vụ mới', so: ycMoi.length, cu: cuNhat(ycMoi, (y) => y.ngay), luc: (y) => y.ngay, ma: (y) => y.ma, to: '/admin/yeu-cau-dich-vu', nut: 'Xem', mau: '#8b5cf6', icon: ICON_DAC.capTap },
    ].filter((n) => n.so > 0);
    const tong = nhom.reduce((t, n) => t + n.so, 0);

    if (tong === 0)
        return (
            <section className={`flex items-center gap-3 px-5 py-3.5 ${THE}`}>
                <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-500 text-white">
                    <Icon d="M5 12l5 5L20 7" className="h-4 w-4" strokeWidth={2.5} />
                </span>
                <p className="text-sm font-semibold text-slate-800">Không có việc tồn đọng</p>
            </section>
        );

    return (
        <section className={`p-5 ${THE}`}>
            <div className="mb-4 flex items-center gap-2.5">
                <h2 className="text-lg font-bold text-slate-900">Việc cần làm</h2>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">{tong}</span>
            </div>

            {/* Việc gấp: mỗi yêu cầu 1 dòng (khách đã mua mà gặp lỗi): gọi thẳng cho khách hoặc xem ở bảng */}
            {lhGap.map((x) => (
                <div key={x.ma} className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <IconDac d={ICON_DAC.canhBao} className="grid h-10 w-10 flex-none place-items-center rounded-lg bg-orange-500/15 text-orange-500" />
                    <div className="min-w-[14rem] flex-1">
                        <p className="text-sm font-bold text-slate-900">
                            Khách đã mua gặp lỗi <span className="font-semibold text-slate-500">· {x.ma} · {x.hoTen}</span>
                        </p>
                        <p className="mt-0.5 text-sm text-slate-600">{x.ghiChu || x.dichVu}</p>
                        <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-amber-600">
                            <Icon d={DONG_HO} className="h-3.5 w-3.5" />
                            Đã chờ {daCho(x.luc)}
                        </p>
                    </div>
                    <div className="flex max-w-full flex-wrap items-center gap-2">
                        <a href={`https://zalo.me/${String(x.sdt).replace(/\D/g, '')}`} target="_blank" rel="noreferrer" title={`Nhắn Zalo ${x.sdt}`} aria-label={`Nhắn Zalo cho ${x.hoTen}`} className="grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-white ring-1 ring-slate-200 transition hover:scale-105">
                            <img src={logoZalo} alt="" className="h-full w-full object-cover" />
                        </a>
                        <a href={`tel:${x.sdt}`} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600">
                            <IconDac d={ICON_DAC.dienThoai} className="h-4 w-4" />
                            Gọi {x.sdt}
                        </a>
                        <a href="#yeu-cau-lien-he" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100">
                            Xem chi tiết
                        </a>
                    </div>
                </div>
            ))}

            {/* Ô tóm tắt từng loại việc: icon đặc trên nền màu, số to, việc chờ lâu nhất, nút đi tới chỗ xử lý */}
            <div className="grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(15rem,1fr))]">
                {nhom.map((n) => {
                    const Nut = n.href ? 'a' : Link;
                    return (
                        <Nut key={n.id} {...(n.href ? { href: n.href } : { to: n.to })} className="group flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-slate-300 hover:bg-slate-100">
                            <span className="flex items-start justify-between gap-3">
                                <span>
                                    <span className="block text-2xl font-bold leading-none text-slate-900">{n.so}</span>
                                    <span className="mt-1.5 block text-sm font-medium text-slate-600">{n.ten}</span>
                                </span>
                                <IconDac d={n.icon} className="grid h-10 w-10 flex-none place-items-center rounded-lg text-white" style={{ background: n.mau }} />
                            </span>
                            <span className="mt-3 flex items-center justify-between gap-2 border-t border-slate-200 pt-3 text-xs">
                                {n.cu ? (
                                    <span className="flex min-w-0 items-center gap-1 text-slate-500">
                                        <Icon d={DONG_HO} className="h-3.5 w-3.5 flex-none" />
                                        <span className="truncate">
                                            {n.ma(n.cu)} chờ {daCho(n.luc(n.cu))}
                                        </span>
                                    </span>
                                ) : <span />}
                                <span className="inline-flex flex-none items-center gap-1 font-semibold" style={{ color: n.mau }}>
                                    {n.nut}
                                    <Icon d={n.iconNut ?? MUI_PHAI} className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                                </span>
                            </span>
                        </Nut>
                    );
                })}
            </div>
        </section>
    );
}

export default ViecCanLam;
