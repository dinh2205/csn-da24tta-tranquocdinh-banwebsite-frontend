import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import logoZalo from '../../assets/ho-tro/logo-zalo.svg';
import Icon from '../../components/chung/Icon';
import IconDrive from '../../components/chung/IconDrive';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { dinhDangGia } from '../../utils/chuyenDoi';
import { useDongBo } from '../../utils/useDongBo';
import { KHOA_YEU_CAU, SU_KIEN_DOI, ZALO, cuaKhach, daChotGia, daXong, docYeuCau, khachDaXem, layTrangThai, tienYeuCau } from '../../utils/yeuCauDichVu';
import TieuDeTrang from './TieuDeTrang';

const ICON_PHIEU = 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 13l2 2 4-4';
const dinhDangNgay = (iso) => new Date(iso).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
const MOI_LAN = 5; // số yêu cầu hiện mỗi lần, bấm "Xem thêm" để hiện tiếp
const LOC = [
    { id: 'chua', ten: 'Đang xử lý' },
    { id: 'xong', ten: 'Đã hoàn thành' },
    { id: '', ten: 'Tất cả' },
];

// Tài khoản → Yêu cầu dịch vụ (/tai-khoan/yeu-cau-dich-vu): danh sách gọn các dịch vụ đã đặt và trạng thái
// (Đang xử lý / Đã hoàn thành), lọc theo trạng thái, hiện 5 dòng mỗi lần. Trao đổi chi tiết qua Zalo
function YeuCauDichVu() {
    const { user } = useTaiKhoan();
    const [ds, setDs] = useState(docYeuCau);
    const [loc, setLoc] = useState('chua');
    const [soHien, setSoHien] = useState(MOI_LAN);
    useDongBo(KHOA_YEU_CAU, SU_KIEN_DOI, () => setDs(docYeuCau()));
    // Giữ chấm đỏ các dòng vừa có cập nhật lúc mở trang, rồi tắt số đỏ trên menu
    const [moiLucMo] = useState(() => docYeuCau().filter((y) => y.moiChoKhach).map((y) => y.ma));
    useEffect(() => {
        khachDaXem(user.email);
    }, [ds, user.email]);
    // Chỉ hiện yêu cầu admin đã bấm "Chốt giá" hoặc đã hoàn thành. Yêu cầu mới đặt còn chờ chốt thì chỉ báo số lượng
    const tatCa = ds.filter((y) => cuaKhach(y, user.email)).reverse();
    const cuaToi = tatCa.filter(daChotGia);
    const soChoChot = tatCa.length - cuaToi.length;
    const dem = { chua: cuaToi.filter((y) => !daXong(y)).length, xong: cuaToi.filter(daXong).length, '': cuaToi.length };
    const loc1 = cuaToi.filter((y) => (loc === 'xong' ? daXong(y) : loc === 'chua' ? !daXong(y) : true));
    const hien = loc1.slice(0, soHien);

    if (cuaToi.length === 0)
        return (
            <div className="space-y-6">
                <TieuDeTrang mau="xam" ten="Yêu cầu dịch vụ" />
                <section className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-12">
                    <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                        <Icon d={ICON_PHIEU} className="h-8 w-8" strokeWidth={1.8} />
                    </span>
                    <h2 className="mt-5 text-2xl font-extrabold text-slate-900">{soChoChot ? 'Chưa có yêu cầu đã chốt giá' : 'Chưa có yêu cầu nào'}</h2>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-500">
                        Cần chỉnh sửa nội dung, thiết kế logo, banner hay đưa website lên mạng? Đặt dịch vụ rồi trao đổi với đội ngũ qua Zalo.
                    </p>
                    <Link to="/ho-tro#dich-vu" className="mt-7 inline-block rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-blue-950 shadow-md shadow-cyan-500/30 transition hover:bg-cyan-300">
                        Xem các dịch vụ
                    </Link>
                </section>
            </div>
        );

    return (
        <div className="space-y-5">
            <TieuDeTrang mau="xam" ten="Yêu cầu dịch vụ" />

            <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
                {/* Lọc theo trạng thái, kèm số lượng */}
                <div className="flex gap-1 border-b border-slate-100 p-2">
                    {LOC.map((t) => (
                        <button
                            key={t.id || 'tat-ca'}
                            type="button"
                            aria-pressed={loc === t.id}
                            onClick={() => {
                                setLoc(t.id);
                                setSoHien(MOI_LAN);
                            }}
                            className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${loc === t.id ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
                        >
                            {t.ten} <span className={loc === t.id ? 'text-white/80' : 'text-slate-400'}>({dem[t.id]})</span>
                        </button>
                    ))}
                </div>

                {hien.length === 0 ? (
                    <p className="px-5 py-10 text-center text-sm text-slate-500">Không có yêu cầu nào ở mục này.</p>
                ) : (
                    <ul className="divide-y divide-slate-100">
                        {hien.map((y) => {
                            const tt = layTrangThai(y);
                            const tien = tienYeuCau(y);
                            return (
                                <li key={y.ma} className="flex items-center gap-3 px-4 py-3 sm:px-5">
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate font-bold text-slate-900">
                                            {y.dichVu}
                                            {y.tenMau && <span className="font-semibold text-blue-600"> · {y.tenMau}</span>}
                                            {moiLucMo.includes(y.ma) && <span className="ml-1.5 inline-block h-2 w-2 rounded-full bg-red-500 align-middle" aria-label="Có cập nhật mới" />}
                                            <span className="ml-2 text-xs font-semibold text-slate-400">
                                                {y.ma} · {dinhDangNgay(y.ngay)}
                                            </span>
                                        </p>
                                        <p className="truncate text-sm text-slate-500">
                                            {tien ? (
                                                <>
                                                    Giá thỏa thuận: <b className="text-slate-800">{dinhDangGia(tien)}</b>
                                                </>
                                            ) : (
                                                `Giá từ ${y.giaTu ?? '—'}`
                                            )}
                                            {daXong(y) && y.ghiChuHoanThanh && <span className="text-emerald-700"> · Đã bàn giao: {y.ghiChuHoanThanh}</span>}
                                        </p>
                                    </div>
                                    <span className={`flex-none rounded-full px-2.5 py-1 text-xs font-bold ${tt.mau}`}>{tt.ten}</span>
                                    {/* Đội ngũ đã gửi link Google Drive chứa dự án: nút mở Drive (tab mới) */}
                                    {y.linkDrive && (
                                        <a
                                            href={y.linkDrive}
                                            target="_blank"
                                            rel="noreferrer"
                                            title="Mở thư mục Google Drive chứa dự án"
                                            className="flex flex-none items-center gap-1.5 rounded-lg border border-slate-200 bg-white py-1.5 pl-2 pr-3 text-xs font-bold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700"
                                        >
                                            <IconDrive className="h-4 w-4" />
                                            Tải dự án
                                        </a>
                                    )}
                                    {/* Đội ngũ đã gửi link website đang chạy: nút mở website (tab mới) */}
                                    {y.linkWeb && (
                                        <a
                                            href={y.linkWeb}
                                            target="_blank"
                                            rel="noreferrer"
                                            title="Mở website của bạn"
                                            className="flex flex-none items-center gap-1.5 rounded-lg bg-[#2563eb] py-1.5 pl-2 pr-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#1d4ed8]"
                                        >
                                            <span className="h-4 w-4"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg></span>
                                            Xem website
                                        </a>
                                    )}
                                    {!daXong(y) && (
                                        <a href={ZALO.link} target="_blank" rel="noreferrer" className="flex flex-none items-center gap-1.5 rounded-lg bg-[#0068ff] py-1.5 pl-1.5 pr-3 text-xs font-bold text-white transition hover:bg-[#0058d8]">
                                            {/* Logo Zalo (ô trắng bo góc cho nổi trên nền xanh của nút) */}
                                            <img src={logoZalo} alt="" className="h-5 w-5 rounded-md ring-1 ring-white/80" />
                                            Zalo
                                        </a>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                )}

                {loc1.length > soHien && (
                    <button type="button" onClick={() => setSoHien((s) => s + MOI_LAN)} className="w-full border-t border-slate-100 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-slate-50">
                        Xem thêm ({loc1.length - soHien})
                    </button>
                )}
            </section>
        </div>
    );
}

export default YeuCauDichVu;
