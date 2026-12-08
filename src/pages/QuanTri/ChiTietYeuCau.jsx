import { useEffect, useState } from 'react';
import { daChotGia, daXong, doiYeuCau, layTrangThai } from '../../utils/yeuCauDichVu';
import { O_NHAP } from './mauQuanTri';
import AnhKhach from '../../components/quantri/AnhKhach';
import IconDrive from '../../components/chung/IconDrive';

const ngayGio = (iso) => (iso ? new Date(iso).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '');
const phanNghin = (chuoi) => String(chuoi).replace(/\D/g, '').replace(/^0+(?=\d)/, '').replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// Khung chi tiết 1 yêu cầu dịch vụ (bấm vào dòng ở trang Quản trị → Yêu cầu dịch vụ).
// Admin ghi lại: thông tin khách, giá thỏa thuận (sau khi trao đổi Zalo), ghi chú công việc.
// Làm xong thì bấm "Hoàn thành đơn" kèm ghi chú đã bàn giao những gì. Đơn đã xong có thể mở lại
function ChiTietYeuCau({ yeuCau: y, onDong }) {
    const xong = daXong(y);
    const [hoTen, setHoTen] = useState(y.hoTen ?? '');
    const [sdt, setSdt] = useState(y.sdt ?? '');
    const [email, setEmail] = useState(y.email ?? '');
    // Giá gõ tới đâu chia dấu chấm hàng nghìn tới đó (300000 → 300.000), lưu kèm " đ"
    const [gia, setGia] = useState(phanNghin(y.giaThoaThuan ?? ''));
    const [ghiChu, setGhiChu] = useState(y.ghiChu ?? '');
    const [ghiChuXong, setGhiChuXong] = useState(y.ghiChuHoanThanh ?? '');
    // Link Google Drive chứa dự án đã làm xong: lưu vào yêu cầu, khách thấy nút "Mở Drive dự án" ở Tài khoản → Yêu cầu dịch vụ
    const [linkDrive, setLinkDrive] = useState(y.linkDrive ?? '');
    const [loiDrive, setLoiDrive] = useState('');
    // Link website đã đưa lên mạng (không bắt buộc): khách thấy nút "Xem website" ở Tài khoản → Yêu cầu dịch vụ
    const [linkWeb, setLinkWeb] = useState(y.linkWeb ?? '');
    const [loiWeb, setLoiWeb] = useState('');
    const linkHopLe = (s) => /^https?:\/\/\S+\.\S+/i.test(s.trim());
    const [dangChot, setDangChot] = useState(false); // đang mở ô ghi chú hoàn thành
    const [loi, setLoi] = useState('');
    const [loiGia, setLoiGia] = useState('');
    const chot = daChotGia(y);
    const [daLuu, setDaLuu] = useState(false);

    useEffect(() => {
        const nhanPhim = (e) => e.key === 'Escape' && onDong();
        document.addEventListener('keydown', nhanPhim);
        return () => document.removeEventListener('keydown', nhanPhim);
    }, [onDong]);

    const thongTin = () => ({ hoTen: hoTen.trim(), sdt: sdt.trim(), email: email.trim(), giaThoaThuan: gia ? `${gia} đ` : '', ghiChu: ghiChu.trim(), linkDrive: linkDrive.trim(), linkWeb: linkWeb.trim() });
    const luu = () => {
        if (linkDrive.trim() && !linkHopLe(linkDrive)) return setLoiDrive('Link chưa đúng, dán đầy đủ dạng https://drive.google.com/...');
        // Link website: không kiểm tra, nhập gì gửi nấy (kể cả localhost)
        // Đổi link Drive / link website thì báo khách có cập nhật mới (chấm đỏ ở tài khoản khách)
        const doiLink = linkDrive.trim() !== (y.linkDrive ?? '') || linkWeb.trim() !== (y.linkWeb ?? '');
        doiYeuCau(y.ma, { ...thongTin(), ...(doiLink && { moiChoKhach: true }) });
        setDaLuu(true);
        setTimeout(() => setDaLuu(false), 1500);
    };
    const hoanThanh = () => {
        if (!linkHopLe(linkDrive)) return setLoiDrive('Dán link Google Drive chứa dự án để gửi cho khách');
        if (!ghiChuXong.trim()) return setLoi('Ghi lại đã bàn giao những gì cho khách');
        doiYeuCau(y.ma, { ...thongTin(), trangThai: 'hoan-thanh', moiChoKhach: true, ngayXong: new Date().toISOString(), ghiChuHoanThanh: ghiChuXong.trim() });
        onDong();
    };
    // Chốt giá: bắt buộc có giá, chốt xong yêu cầu hiện trong tài khoản khách và mới được hoàn thành đơn
    const chotGia = () => {
        if (!gia) return setLoiGia('Nhập giá đã thỏa thuận với khách trước khi chốt');
        doiYeuCau(y.ma, { ...thongTin(), daChotGia: true, moiChoKhach: true, ngayChot: new Date().toISOString() });
    };
    const moLai = () => {
        doiYeuCau(y.ma, { ...thongTin(), trangThai: 'dang-xu-ly', ngayXong: null });
        onDong();
    };

    const nhan = 'mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onDong()}>
            <div role="dialog" aria-modal="true" aria-labelledby="ct-yc-tieu-de" className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
                <div className="flex items-start gap-3 border-b border-slate-200 px-5 py-4">
                    <AnhKhach email={y.emailTaiKhoan ?? y.email} ten={y.hoTen} className="h-12 w-12" />
                    <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-blue-700">
                            {y.ma} · đặt lúc {ngayGio(y.ngay)}
                        </p>
                        <h2 id="ct-yc-tieu-de" className="mt-0.5 text-lg font-extrabold text-slate-900">
                            {y.dichVu}
                            {y.tenMau && <span className="block text-sm font-semibold text-blue-500">Mẫu: {y.tenMau}</span>}
                        </h2>
                    </div>
                    <span className={`flex-none rounded-full px-3 py-1 text-xs font-bold ${xong ? 'bg-emerald-100 text-emerald-700' : chot ? 'bg-violet-100 text-violet-700' : 'bg-amber-100 text-amber-700'}`}>{chot ? layTrangThai(y).ten : 'Chờ chốt giá'}</span>
                    <button type="button" onClick={onDong} aria-label="Đóng" className="flex h-8 w-8 flex-none items-center justify-center rounded-lg text-slate-500 hover:bg-slate-50 hover:text-slate-900">
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                            <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                    </button>
                </div>

                <div className="space-y-4 px-5 py-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                        <label className="block">
                            <span className={nhan}>Họ tên khách</span>
                            <input value={hoTen} onChange={(e) => setHoTen(e.target.value)} className={`w-full ${O_NHAP}`} />
                        </label>
                        <label className="block">
                            <span className={nhan}>Số điện thoại</span>
                            <input value={sdt} onChange={(e) => setSdt(e.target.value.replace(/[^\d]/g, ''))} inputMode="numeric" className={`w-full ${O_NHAP}`} />
                        </label>
                        <label className="block sm:col-span-2">
                            <span className={nhan}>Email</span>
                            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className={`w-full ${O_NHAP}`} />
                        </label>
                        <label className="block sm:col-span-2">
                            <span className={nhan}>Giá thỏa thuận</span>
                            <span className="relative block">
                                <input
                                    value={gia}
                                    onChange={(e) => {
                                        setGia(phanNghin(e.target.value));
                                        setLoiGia('');
                                    }}
                                    inputMode="numeric"
                                    placeholder="vd 300.000"
                                    className={`w-full pr-9 ${O_NHAP}`}
                                />
                                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-500">đ</span>
                            </span>
                            {loiGia && <span className="mt-1 block text-xs text-red-600">{loiGia}</span>}
                        </label>
                        <label className="block sm:col-span-2">
                            <span className={nhan}>Ghi chú công việc</span>
                            <textarea value={ghiChu} onChange={(e) => setGhiChu(e.target.value)} rows={3} placeholder="Khách cần làm gì, hạn giao, đã nhận cọc chưa..." className={`w-full resize-y ${O_NHAP}`} />
                        </label>
                        {/* Link Drive bàn giao: bắt buộc khi hoàn thành đơn, khách mở được ngay trong tài khoản */}
                        <label className="block sm:col-span-2">
                            <span className={nhan}>Link Google Drive dự án (gửi cho khách){chot && !xong && dangChot && ' *'}</span>
                            <span className="relative block">
                                <IconDrive className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2" />
                                <input
                                    value={linkDrive}
                                    onChange={(e) => {
                                        setLinkDrive(e.target.value);
                                        setLoiDrive('');
                                    }}
                                    type="url"
                                    inputMode="url"
                                    placeholder="https://drive.google.com/drive/folders/..."
                                    className={`w-full pl-10 ${O_NHAP}`}
                                />
                            </span>
                            {loiDrive ? (
                                <span className="mt-1 block text-xs text-red-600">{loiDrive}</span>
                            ) : (
                                <span className="mt-1 block text-xs text-slate-400">Nhớ bật chia sẻ "Bất kỳ ai có đường liên kết" để khách mở được.</span>
                            )}
                            {linkHopLe(linkDrive) && (
                                <a href={linkDrive.trim()} target="_blank" rel="noreferrer" className="mt-1 inline-block text-xs font-semibold text-blue-600 hover:underline">
                                    Mở thử link
                                </a>
                            )}
                        </label>
                        {/* Link website đã chạy trên mạng (không bắt buộc) */}
                        <label className="block sm:col-span-2">
                            <span className={nhan}>Link website (gửi cho khách)</span>
                            <span className="relative block">
                                <span className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-blue-500"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg></span>
                                <input
                                    value={linkWeb}
                                    onChange={(e) => {
                                        setLinkWeb(e.target.value);
                                        setLoiWeb('');
                                    }}
                                    type="url"
                                    inputMode="url"
                                    placeholder="https://tencuahang.vercel.app"
                                    className={`w-full pl-10 ${O_NHAP}`}
                                />
                            </span>
                            {loiWeb ? (
                                <span className="mt-1 block text-xs text-red-600">{loiWeb}</span>
                            ) : (
                                <span className="mt-1 block text-xs text-slate-400">Không bắt buộc. Có link thì khách bấm "Xem website" để mở ngay.</span>
                            )}
                            {linkWeb.trim() && (
                                <a href={linkWeb.trim()} target="_blank" rel="noreferrer" className="mt-1 inline-block text-xs font-semibold text-blue-600 hover:underline">
                                    Mở thử link
                                </a>
                            )}
                        </label>
                    </div>

                    {xong ? (
                        <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4">
                            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Đã hoàn thành lúc {ngayGio(y.ngayXong)}</p>
                            <p className="mt-1.5 whitespace-pre-line text-sm text-slate-800">{y.ghiChuHoanThanh || 'Không có ghi chú'}</p>
                        </div>
                    ) : (
                        dangChot && (
                            <label className="block rounded-xl border border-emerald-400/20 bg-emerald-400/[0.04] p-4">
                                <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-emerald-700">Ghi chú hoàn thành *</span>
                                <textarea
                                    autoFocus
                                    value={ghiChuXong}
                                    onChange={(e) => {
                                        setGhiChuXong(e.target.value);
                                        setLoi('');
                                    }}
                                    rows={3}
                                    placeholder="Đã bàn giao gì: sửa 5 trang, gửi file banner PSD + PNG, đã nhận đủ tiền..."
                                    className={`w-full resize-y ${O_NHAP}`}
                                />
                                {loi && <p className="mt-1 text-xs text-red-600">{loi}</p>}
                            </label>
                        )
                    )}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-200 px-5 py-4">
                    <button type="button" onClick={luu} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">
                        {daLuu ? 'Đã lưu ✓' : 'Lưu thông tin'}
                    </button>
                    {xong ? (
                        <button type="button" onClick={moLai} className="rounded-lg bg-amber-400 px-4 py-2 text-sm font-bold text-black hover:bg-amber-300">
                            Mở lại đơn
                        </button>
                    ) : !chot ? (
                        <button type="button" onClick={chotGia} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-500">
                            Chốt giá
                        </button>
                    ) : dangChot ? (
                        <button type="button" onClick={hoanThanh} className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-600">
                            Xác nhận hoàn thành
                        </button>
                    ) : (
                        <button type="button" onClick={() => setDangChot(true)} className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-600">
                            Hoàn thành đơn
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ChiTietYeuCau;
