import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import KhungTraoDoi from '../../components/chung/KhungTraoDoi';
import ChamDo from '../../components/quantri/ChamDo';
import { boDau } from '../../utils/chuyenDoi';
import { KHOA_PHIEU, SU_KIEN_DOI_PHIEU, TRANG_THAI_PHIEU, capNhatPhieu, danhDauDaXemPhieu, docPhieu, layTrangThaiPhieu, thuHoiTin } from '../../utils/phieuHoTro';
import { useDongBo } from '../../utils/useDongBo';
import { O_NHAP, layMauTT } from './mauQuanTri';
import { anhKhachMau, themKhachMauMotLan } from '../../data/khachMau';
import { dichVuThem } from '../../data/hoTro';
import { themYeuCau } from '../../utils/yeuCauDichVu';

// Phân loại cuộc trò chuyện: "Trò chuyện" (chung) + 6 dịch vụ ở trang Hỗ trợ
const LOAI_DV = ['Trò chuyện', ...dichVuThem.map((d) => d.ten)];

// Quản trị – Tin nhắn hỗ trợ (/admin/phieu-ho-tro): các cuộc chat khách gửi từ khung chat góc dưới phải trang bán hàng.
// Dòng có chấm đỏ: khách vừa nhắn. Bấm 1 cuộc: đọc tin, trả lời (khách thấy ngay trong khung chat, nút chat có số đỏ),
// báo "đang xử lý", kết thúc khi đã giải quyết hoặc mở lại. Câu chào tự động đã gửi sẵn khi khách nhắn tin đầu tiên.

const NUT_PHU = 'rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50';

function Icon({ d, className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 24 24" className={`flex-none ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={d} />
        </svg>
    );
}

function NhanTT({ id, nho = false }) {
    return <span className={`inline-block flex-none whitespace-nowrap rounded-full font-bold ${nho ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs'} ${layMauTT(id).nhan}`}>{layTrangThaiPhieu(id).ten}</span>;
}

// Ảnh đại diện chữ cái đầu tên khách, màu cố định theo tên
const MAU_AVT = ['bg-cyan-500', 'bg-violet-500', 'bg-rose-500', 'bg-amber-500', 'bg-emerald-500', 'bg-blue-500', 'bg-indigo-500', 'bg-teal-500'];
function Avt({ ten = '', anh, className = 'h-11 w-11 text-base' }) {
    if (anh) return <img src={anh} alt="" className={`flex-none rounded-full object-cover ${className}`} />;
    const chu = ten.trim().split(/\s+/).pop()?.[0]?.toUpperCase() ?? '?';
    const mau = MAU_AVT[[...ten].reduce((t, c) => t + c.charCodeAt(0), 0) % MAU_AVT.length];
    return <span className={`flex flex-none items-center justify-center rounded-full font-bold text-slate-900 ${mau} ${className}`} aria-hidden="true">{chu}</span>;
}

// Giờ tin cuối: hôm nay hiện giờ:phút, ngày khác hiện ngày/tháng
const gioNgan = (iso) => {
    const d = new Date(iso);
    return d.toDateString() === new Date().toDateString()
        ? d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
        : d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
};

// Câu trả lời nhanh: bấm là gửi luôn
const TRA_LOI_NHANH = ['Chào bạn, mình hỗ trợ ngay nhé!', 'Bạn gửi giúp mình mã đơn hàng nhé.', 'Mình đã kiểm tra, đơn đã được xác nhận.'];

// KHUNG CHAT bên phải: đầu xanh (khách, trạng thái, gọi / email / giải quyết), trao đổi, trả lời nhanh + ô nhập
function KhungChatPhieu({ p, onDong, onDoi }) {
    const [traLoi, setTraLoi] = useState('');
    const [hoiDong, setHoiDong] = useState(false); // đang hỏi lại trước khi đánh dấu đã giải quyết
    const daDong = p.trangThai === 'da-dong';
    const gui = (noiDung) => {
        if (!noiDung.trim()) return;
        onDoi(p.ma, { trangThai: 'da-tra-loi' }, { noiDung: noiDung.trim() }, 'Đã gửi trả lời cho khách');
        setTraLoi('');
    };
    const nutDau = 'rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900';

    return (
        <div className="flex min-h-0 min-w-0 flex-col">
            {/* Đầu khung: nền xanh dương đặc */}
            <div className="flex items-center gap-3 border-b border-slate-200 bg-[#181c23] px-4 py-3.5 sm:px-5">
                <button type="button" onClick={onDong} aria-label="Quay lại danh sách" className={`${nutDau} lg:hidden`}>
                    <Icon d="M19 12H5M12 19l-7-7 7-7" />
                </button>
                <Avt ten={p.hoTen} anh={anhKhachMau(p.email)} className="h-11 w-11 text-base" />
                <div className="min-w-0 flex-1">
                    <p className="truncate text-base font-semibold text-slate-900 sm:text-lg">{p.hoTen}</p>
                    <p className="truncate text-xs text-slate-500 sm:text-sm">
                        {p.email || p.sdt || 'Khách chưa để lại liên hệ'} · {p.ma}
                    </p>
                    {/* Phân loại dịch vụ + CHỐT: trao đổi xong admin chọn dịch vụ rồi bấm "Chốt dịch vụ" →
                        tạo 1 yêu cầu mới ở trang Quản trị → Yêu cầu dịch vụ (lấy tên, email, SĐT của khách), ghi lại mã vào cuộc trò chuyện */}
                    <span className="mt-1 flex flex-wrap items-center gap-2">
                        <select
                            value={LOAI_DV.includes(p.loai) ? p.loai : 'Trò chuyện'}
                            disabled={!!p.maYeuCau}
                            onChange={(e) => onDoi(p.ma, { loai: e.target.value }, null, `Đã phân loại: ${e.target.value}`)}
                            aria-label="Phân loại dịch vụ"
                            className="max-w-full rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs font-semibold text-slate-700 outline-none focus:border-blue-500 disabled:opacity-70"
                        >
                            {LOAI_DV.map((l) => (
                                <option key={l} value={l}>{l}</option>
                            ))}
                        </select>
                        {p.maYeuCau ? (
                            <Link to="/admin/yeu-cau-dich-vu" className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700 transition hover:bg-emerald-200">
                                Đã chốt · {p.maYeuCau} →
                            </Link>
                        ) : (
                            LOAI_DV.includes(p.loai) && p.loai !== 'Trò chuyện' && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        const dv = dichVuThem.find((d) => d.ten === p.loai);
                                        const y = themYeuCau({ dichVu: p.loai, giaTu: dv?.gia, hoTen: p.hoTen, sdt: p.sdt ?? '', email: p.email, emailTaiKhoan: p.emailTaiKhoan ?? p.email, tuTinNhan: p.ma });
                                        if (!y) return;
                                        onDoi(p.ma, { maYeuCau: y.ma }, { noiDung: `Đã chốt dịch vụ "${p.loai}" (mã ${y.ma}). Đội ngũ sẽ báo giá và xử lý cho bạn.`, heThong: true }, `Đã chốt dịch vụ, tạo yêu cầu ${y.ma}`);
                                    }}
                                    className="rounded-md bg-blue-600 px-2.5 py-0.5 text-xs font-bold text-white transition hover:bg-blue-700"
                                >
                                    Chốt dịch vụ
                                </button>
                            )
                        )}
                    </span>
                </div>
                <span className="hidden flex-none sm:block"><NhanTT id={p.trangThai} /></span>
                {p.sdt && (
                    <a href={`tel:${p.sdt}`} title="Gọi khách" aria-label="Gọi khách" className={nutDau}>
                        <Icon d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                    </a>
                )}
                {p.email && (
                    <a href={`mailto:${p.email}?subject=${encodeURIComponent(`Hỗ trợ ${p.ma}: ${p.loai}`)}`} title="Gửi email" aria-label="Gửi email" className={nutDau}>
                        <Icon d="M4 6h16v12H4zM4 7l8 6 8-6" />
                    </a>
                )}
                {daDong ? (
                    <button type="button" onClick={() => onDoi(p.ma, { trangThai: 'dang-xu-ly' }, { noiDung: 'Cuộc trò chuyện được mở lại', heThong: true }, 'Đã mở lại')} className="flex-none rounded-lg bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-200 sm:text-sm">
                        Mở lại
                    </button>
                ) : (
                    <button type="button" onClick={() => setHoiDong(true)} title="Đánh dấu đã giải quyết" className="flex-none rounded-lg bg-[#0068ff] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#0055d4] sm:text-sm">
                        <span className="sm:hidden">✓</span>
                        <span className="hidden sm:inline">Đã giải quyết</span>
                    </button>
                )}
            </div>

            {/* Hỏi lại trước khi đánh dấu đã giải quyết */}
            {hoiDong && (
                <div className="flex flex-wrap items-center gap-3 border-b border-emerald-500/30 bg-emerald-500/10 px-5 py-3">
                    <p className="flex-1 text-sm text-emerald-100">Xác nhận vấn đề của khách đã được giải quyết?</p>
                    <button type="button" onClick={() => setHoiDong(false)} className={NUT_PHU}>Hủy</button>
                    <button
                        type="button"
                        onClick={() => {
                            setHoiDong(false);
                            onDoi(p.ma, { trangThai: 'da-dong' }, { noiDung: 'Vấn đề đã được giải quyết. Bạn cần hỗ trợ thêm cứ nhắn tiếp nhé', heThong: true }, 'Đã đánh dấu đã giải quyết');
                        }}
                        className="rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-400"
                    >
                        Xác nhận
                    </button>
                </div>
            )}

            {/* Trao đổi: nền tối như các khung khác */}
            <div className="min-h-0 flex-1 overflow-y-auto bg-[#0e1015] p-4 [scrollbar-width:none] sm:p-5 [&::-webkit-scrollbar]:hidden">
                <KhungTraoDoi traoDoi={p.traoDoi} toi="admin" tenKhach={p.hoTen} sang tuCuon onThuHoi={(i) => thuHoiTin(p.ma, i)} />
            </div>

            {/* Trả lời nhanh + ô nhập */}
            {daDong ? (
                <p className="border-t border-slate-200 px-5 py-4 text-sm text-slate-500">Vấn đề đã giải quyết. Khách nhắn tiếp sẽ tự mở lại cuộc trò chuyện này.</p>
            ) : (
                <div className="space-y-3 border-t border-slate-200 p-3 sm:p-4">
                    <div className="flex gap-2 overflow-x-auto [scrollbar-width:none]">
                        {TRA_LOI_NHANH.map((c) => (
                            <button key={c} type="button" onClick={() => gui(c)} className="flex-none whitespace-nowrap rounded-full border border-slate-200 px-3.5 py-1.5 text-xs text-slate-500 transition hover:border-blue-500/60 hover:text-slate-900 sm:text-sm">
                                {c}
                            </button>
                        ))}
                    </div>
                    <div className="flex gap-2">
                        <textarea
                            value={traLoi}
                            onChange={(e) => setTraLoi(e.target.value)}
                            onKeyDown={(e) => {
                                // Enter: gửi luôn; Shift + Enter: xuống dòng
                                if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                                    e.preventDefault();
                                    gui(traLoi);
                                }
                            }}
                            rows={1}
                            aria-label="Nội dung trả lời"
                            placeholder="Nhập tin nhắn..."
                            className={`min-h-12 flex-1 resize-none rounded-xl px-4 py-3 text-base ${O_NHAP}`}
                        />
                        <button type="button" disabled={!traLoi.trim()} onClick={() => gui(traLoi)} aria-label="Gửi" className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-500 disabled:opacity-40">
                            <Icon d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

function QuanLyPhieu() {
    // Thêm vài khách + cuộc trò chuyện mẫu (1 lần) để xem thử
    const [ds, setDs] = useState(() => {
        themKhachMauMotLan();
        return docPhieu();
    });
    // Khách nhắn (tab khác / cùng tab) thì danh sách và cuộc đang mở tự cập nhật
    useDongBo(KHOA_PHIEU, SU_KIEN_DOI_PHIEU, () => setDs(docPhieu()));
    const [loc, setLoc] = useState('');
    const [tim, setTim] = useState('');
    const [thuGon, setThuGon] = useState(false); // máy tính: thu khung danh sách bên trái chỉ còn ảnh đại diện
    const [thamSo, setThamSo] = useSearchParams();
    const [thongBao, setThongBao] = useState('');
    const maMo = thamSo.get('ma');
    const dangMo = ds.find((p) => p.ma === maMo);

    const tu = boDau(tim.trim());
    const hien = [...ds].reverse().filter((p) => (!loc || p.trangThai === loc) && (!tu || boDau(`${p.ma} ${p.hoTen} ${p.email} ${p.sdt} ${p.loai} ${p.moTa}`).includes(tu)));
    const dem = (id) => (id ? ds.filter((p) => p.trangThai === id).length : ds.length);

    // Đang mở 1 cuộc mà khách nhắn thêm: tính là đã xem luôn
    useEffect(() => {
        if (maMo && dangMo?.moiChoAdmin) danhDauDaXemPhieu([maMo], 'admin');
    }, [maMo, dangMo?.moiChoAdmin]);

    useEffect(() => {
        if (!thongBao) return;
        const h = setTimeout(() => setThongBao(''), 2500);
        return () => clearTimeout(h);
    }, [thongBao]);

    const mo = (ma) => setThamSo(ma ? { ma } : {});
    const doi = (ma, thayDoi, tinNhan, loiBao) => {
        capNhatPhieu(ma, thayDoi, 'admin', tinNhan);
        setDs(docPhieu());
        setThongBao(loiBao);
    };

    return (
        <div className="-m-4 sm:-m-6">
            <h1 className="sr-only">Tin nhắn hỗ trợ</h1>

            {/* 2. HAI KHUNG: danh sách cuộc trò chuyện bên trái, khung chat bên phải
                (điện thoại: chưa chọn thì hiện danh sách, chọn rồi thì hiện khung chat) */}
            <div className={`grid h-[calc(100dvh-5rem)] min-h-[32rem] lg:h-dvh grid-cols-1 overflow-hidden bg-linear-to-b from-[#181c23] to-[#0e1015] transition-[grid-template-columns] duration-300 ${thuGon ? 'lg:grid-cols-[4.5rem_1fr]' : 'lg:grid-cols-[22rem_1fr]'} bg-white`}>
                <div className={`min-h-0 min-w-0 flex-col border-slate-200 lg:flex lg:border-r ${dangMo ? 'hidden' : 'flex'}`}>
                    {/* Tìm + lọc trạng thái */}
                    {/* Nút mở lại khung (chỉ hiện khi đã thu gọn trên máy tính) */}
                    {thuGon && (
                        <div className="hidden justify-center border-b border-slate-200 py-3 lg:flex">
                            <button type="button" onClick={() => setThuGon(false)} aria-label="Mở rộng danh sách" title="Mở rộng danh sách" className="rounded-lg p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-blue-600">
                                <Icon d="m13 17 5-5-5-5M6 17l5-5-5-5" />
                            </button>
                        </div>
                    )}
                    <div className={`space-y-2.5 border-b border-slate-200 p-3 ${thuGon ? 'lg:hidden' : ''}`}>
                        <div className="flex items-center gap-2">
                        <label className="relative block min-w-0 flex-1">
                            <span className="sr-only">Tìm cuộc trò chuyện</span>
                            <Icon d="M21 21l-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <input type="search" value={tim} onChange={(e) => setTim(e.target.value)} placeholder="Tìm tên, email, nội dung..." className={`h-10 w-full pl-9 ${O_NHAP}`} />
                        </label>
                        <button type="button" onClick={() => setThuGon(true)} aria-label="Thu gọn danh sách" title="Thu gọn danh sách" className="hidden flex-none rounded-lg p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-blue-600 lg:block">
                            <Icon d="m11 17-5-5 5-5M18 17l-5-5 5-5" />
                        </button>
                        </div>
                        <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1 text-xs font-semibold">
                            {[{ id: '', ten: 'Tất cả' }, ...TRANG_THAI_PHIEU].map((t) => (
                                <button
                                    key={t.id || 'tat-ca'}
                                    type="button"
                                    aria-pressed={loc === t.id}
                                    onClick={() => setLoc(t.id)}
                                    className={`flex-none whitespace-nowrap rounded-md px-2.5 py-1.5 transition ${loc === t.id ? 'bg-white text-slate-900 shadow' : 'text-slate-500 hover:text-slate-900'}`}
                                >
                                    {t.ten} <span className="ml-0.5 text-slate-400">{dem(t.id)}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Danh sách */}
                    {hien.length === 0 ? (
                        <div className={`px-6 py-16 text-center ${thuGon ? 'lg:hidden' : ''}`}>
                            <p className="font-semibold text-slate-600">{ds.length === 0 ? 'Chưa có tin nhắn nào' : 'Không có cuộc trò chuyện phù hợp'}</p>
                            <p className="mt-1 text-sm text-slate-400">{ds.length === 0 ? 'Khách nhắn ở khung chat hỗ trợ sẽ hiện ở đây.' : 'Thử bỏ bộ lọc hoặc đổi từ khóa tìm.'}</p>
                        </div>
                    ) : (
                        <ul className="min-h-0 flex-1 space-y-1 overflow-y-auto p-2 [scrollbar-width:thin]">
                            {hien.map((p) => {
                                const cuoi = p.traoDoi.at(-1);
                                return (
                                    <li key={p.ma}>
                                        <button
                                            type="button"
                                            onClick={() => mo(p.ma)}
                                            aria-current={p.ma === maMo ? 'true' : undefined}
                                            title={thuGon ? p.hoTen : undefined}
                                            className={`flex w-full items-center gap-3.5 rounded-xl px-3 py-3 text-left transition ${thuGon ? 'lg:justify-center lg:px-0' : ''} ${p.ma === maMo ? 'bg-blue-500/10' : 'hover:bg-slate-50'}`}
                                        >
                                            <span className="relative">
                                                <Avt ten={p.hoTen} anh={anhKhachMau(p.email)} />
                                                {p.moiChoAdmin && <span className="absolute -right-0.5 -top-0.5 flex"><ChamDo /></span>}
                                            </span>
                                            <span className={`min-w-0 flex-1 ${thuGon ? 'lg:hidden' : ''}`}>
                                                <span className="flex items-baseline justify-between gap-2">
                                                    <span className={`truncate text-[15px] ${p.moiChoAdmin ? 'font-bold text-slate-900' : 'font-semibold text-slate-800'}`}>{p.hoTen}</span>
                                                    <span className="flex-none text-[11px] text-slate-400">{gioNgan(cuoi.luc)}</span>
                                                </span>
                                                <span className="mt-1 flex items-center gap-2">
                                                    <span className={`min-w-0 flex-1 truncate text-[13px] ${p.moiChoAdmin ? 'font-medium text-red-700' : 'text-slate-500'}`}>
                                                    {cuoi.ai === 'admin' && !cuoi.heThong ? 'Bạn: ' : ''}
                                                    {cuoi.thuHoi ? 'Tin nhắn đã được thu hồi' : cuoi.noiDung}
                                                    </span>
                                                    {/* Trạng thái: nhãn nhỏ gọn cuối dòng tin */}
                                                    <NhanTT id={p.trangThai} nho />
                                                </span>
                                            </span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>

                {dangMo ? (
                    <KhungChatPhieu key={dangMo.ma} p={dangMo} onDong={() => mo(null)} onDoi={doi} />
                ) : (
                    <div className="hidden flex-col items-center justify-center gap-3 text-center lg:flex">
                        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-700">
                            <Icon d="M8 10h8M8 14h5M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12Z" className="h-8 w-8" />
                        </span>
                        <p className="font-semibold text-slate-600">Chọn một cuộc trò chuyện</p>
                    </div>
                )}
            </div>

            {thongBao && (
                <p role="status" className="tb-truot fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-xl">
                    {thongBao}
                </p>
            )}
        </div>
    );
}

export default QuanLyPhieu;
