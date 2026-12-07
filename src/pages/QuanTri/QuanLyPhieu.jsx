import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import KhungTraoDoi from '../../components/chung/KhungTraoDoi';
import { boDau } from '../../utils/chuyenDoi';
import { KHOA_PHIEU, SU_KIEN_DOI_PHIEU, TRANG_THAI_PHIEU, capNhatPhieu, danhDauDaXemPhieu, docPhieu, layTrangThaiPhieu, thuHoiTin } from '../../utils/phieuHoTro';
import { useDongBo } from '../../utils/useDongBo';
import { anhKhachMau, themKhachMauMotLan } from '../../data/khachMau';
import { dichVuThem } from '../../data/hoTro';
import { themYeuCau } from '../../utils/yeuCauDichVu';

// Phân loại cuộc trò chuyện: "Trò chuyện" (chung) + 6 dịch vụ ở trang Hỗ trợ
const LOAI_DV = ['Trò chuyện', ...dichVuThem.map((d) => d.ten)];

// Quản trị – Tin nhắn hỗ trợ (/admin/phieu-ho-tro): các cuộc chat khách gửi từ khung chat góc dưới phải trang bán hàng.
// Giao diện kiểu ứng dụng nhắn tin: 2 khung trắng bo tròn (danh sách "Đoạn chat" bên trái, khung chat bên phải).
// Dòng in đậm + chấm xanh: khách vừa nhắn. Bấm 1 cuộc: đọc tin, trả lời (khách thấy ngay trong khung chat),
// kết thúc khi đã giải quyết hoặc mở lại. Màu viết bằng mã hex để không bị đổi theo nền tối của khu quản trị.

const XANH = '#0866ff';

function Icon({ d, className = 'h-5 w-5', day = 1.8 }) {
    return (
        <svg viewBox="0 0 24 24" className={`flex-none ${className}`} fill="none" stroke="currentColor" strokeWidth={day} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={d} />
        </svg>
    );
}

// Nhãn trạng thái màu nhạt (hex cố định)
const MAU_NHAN = {
    'cho-ho-tro': ['#fef3c7', '#b45309'],
    'dang-xu-ly': ['#ede9fe', '#6d28d9'],
    'da-tra-loi': ['#e0f2fe', '#0369a1'],
    'da-dong': ['#d1fae5', '#047857'],
};
function NhanTT({ id }) {
    const [nen, chu] = MAU_NHAN[id] ?? MAU_NHAN['cho-ho-tro'];
    return <span className="inline-block flex-none whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold" style={{ background: nen, color: chu }}>{layTrangThaiPhieu(id).ten}</span>;
}

// Ảnh đại diện chữ cái đầu tên khách, màu cố định theo tên
const MAU_AVT = ['#06b6d4', '#8b5cf6', '#f43f5e', '#f59e0b', '#10b981', '#3b82f6', '#6366f1', '#14b8a6'];
function Avt({ ten = '', anh, className = 'h-14 w-14 text-xl' }) {
    if (anh) return <img src={anh} alt="" className={`flex-none rounded-full object-cover ${className}`} />;
    const chu = ten.trim().split(/\s+/).pop()?.[0]?.toUpperCase() ?? '?';
    const mau = MAU_AVT[[...ten].reduce((t, c) => t + c.charCodeAt(0), 0) % MAU_AVT.length];
    return <span className={`flex flex-none items-center justify-center rounded-full font-bold ${className}`} style={{ background: mau, color: '#fff' }} aria-hidden="true">{chu}</span>;
}

// Thời gian tin cuối kiểu "5 phút", "2 ngày", "3 tuần"
const truoc = (iso) => {
    const phut = Math.max(0, Math.round((Date.now() - new Date(iso)) / 60000));
    if (phut < 1) return 'Vừa xong';
    if (phut < 60) return `${phut} phút`;
    if (phut < 1440) return `${Math.floor(phut / 60)} giờ`;
    if (phut < 10080) return `${Math.floor(phut / 1440)} ngày`;
    return `${Math.floor(phut / 10080)} tuần`;
};

// Câu trả lời nhanh: bấm là gửi luôn
const TRA_LOI_NHANH = ['Chào bạn, mình hỗ trợ ngay nhé!', 'Bạn gửi giúp mình mã đơn hàng nhé.', 'Mình đã kiểm tra, đơn đã được xác nhận.'];

// Nút tròn icon xanh trên đầu khung chat
const NUT_XANH = 'flex h-10 w-10 flex-none items-center justify-center rounded-full text-[#0866ff] transition hover:bg-[var(--ch,#f0f2f5)]';

// KHUNG CHAT bên phải: đầu trắng (ảnh, tên, liên hệ, nút gọi / email / giải quyết / thông tin), tin nhắn, ô nhập bo tròn
function KhungChatPhieu({ p, onDong, onDoi }) {
    const [traLoi, setTraLoi] = useState('');
    const [hoiDong, setHoiDong] = useState(false); // đang hỏi lại trước khi đánh dấu đã giải quyết
    const [moTT, setMoTT] = useState(false); // thanh thông tin: phân loại dịch vụ, chốt dịch vụ
    const [nhanh, setNhanh] = useState(false); // hiện câu trả lời nhanh
    const daDong = p.trangThai === 'da-dong';
    const anh = anhKhachMau(p.email);
    const gui = (noiDung) => {
        if (!noiDung.trim()) return;
        onDoi(p.ma, { trangThai: 'da-tra-loi' }, { noiDung: noiDung.trim() }, 'Đã gửi trả lời cho khách');
        setTraLoi('');
        setNhanh(false);
    };
    const moLai = () => onDoi(p.ma, { trangThai: 'dang-xu-ly' }, { noiDung: 'Cuộc trò chuyện được mở lại', heThong: true }, 'Đã mở lại');

    return (
        <section className="flex min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl" style={{ background: 'var(--cn, #fff)' }}>
            {/* Đầu khung */}
            <div className="flex items-center gap-3 px-3 py-2.5 shadow-[0_1px_3px_rgb(0_0_0/0.08)] sm:px-4">
                <button type="button" onClick={onDong} aria-label="Quay lại danh sách" className={`${NUT_XANH} lg:hidden`}>
                    <Icon d="M19 12H5M12 19l-7-7 7-7" day={2.4} />
                </button>
                <Avt ten={p.hoTen} anh={anh} className="h-11 w-11 text-base" />
                <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2">
                        <span className="truncate text-[17px] font-semibold" style={{ color: 'var(--cc, #050505)' }}>{p.hoTen}</span>
                        <NhanTT id={p.trangThai} />
                    </p>
                    <p className="truncate text-[13px]" style={{ color: 'var(--cp, #65676b)' }}>
                        {p.email || p.sdt || 'Khách chưa để lại liên hệ'} · {p.ma}
                    </p>
                </div>
                {p.sdt && (
                    <a href={`tel:${p.sdt}`} title="Gọi khách" aria-label="Gọi khách" className={NUT_XANH}>
                        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" /></svg>
                    </a>
                )}
                {p.email && (
                    <a href={`mailto:${p.email}?subject=${encodeURIComponent(`Hỗ trợ ${p.ma}: ${p.loai}`)}`} title="Gửi email" aria-label="Gửi email" className={NUT_XANH}>
                        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.2L4.4 7H4v.6l8 5.4 8-5.4V7h-.4L12 12.2Z" /></svg>
                    </a>
                )}
                {!daDong && (
                    <button type="button" onClick={() => setHoiDong(true)} title="Đánh dấu đã giải quyết" aria-label="Đánh dấu đã giải quyết" className={NUT_XANH}>
                        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm4.3 6.3-5.6 5.6-2.9-2.9-1.4 1.4 4.3 4.3 7-7-1.4-1.4Z" /></svg>
                    </button>
                )}
                <button type="button" onClick={() => setMoTT(!moTT)} aria-pressed={moTT} title="Thông tin cuộc trò chuyện" aria-label="Thông tin cuộc trò chuyện" className={NUT_XANH}>
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm1 8h-2v7h2v-7Zm-1-4a1.3 1.3 0 1 0 0 2.6A1.3 1.3 0 0 0 12 6Z" /></svg>
                </button>
            </div>

            {/* Thanh thông tin: phân loại dịch vụ + CHỐT (tạo 1 yêu cầu mới ở Quản trị → Yêu cầu dịch vụ, ghi lại mã vào cuộc trò chuyện) */}
            {moTT && (
                <div className="flex flex-wrap items-center gap-2 px-4 py-2.5 text-[13px]" style={{ background: 'var(--cn2, #f7f8fa)', color: 'var(--cp, #65676b)' }}>
                    <span className="font-semibold">Phân loại:</span>
                    <select
                        value={LOAI_DV.includes(p.loai) ? p.loai : 'Trò chuyện'}
                        disabled={!!p.maYeuCau}
                        onChange={(e) => onDoi(p.ma, { loai: e.target.value }, null, `Đã phân loại: ${e.target.value}`)}
                        aria-label="Phân loại dịch vụ"
                        className="max-w-full rounded-full px-3 py-1 text-[13px] font-semibold outline-none disabled:opacity-70"
                        style={{ background: 'var(--cn, #fff)', color: 'var(--cc, #050505)', border: '1px solid var(--cv, #ced0d4)' }}
                    >
                        {LOAI_DV.map((l) => (
                            <option key={l} value={l}>{l}</option>
                        ))}
                    </select>
                    {p.maYeuCau ? (
                        <Link to="/admin/yeu-cau-dich-vu" className="rounded-full px-3 py-1 font-bold" style={{ background: '#d1fae5', color: '#047857' }}>
                            Đã chốt · {p.maYeuCau}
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
                                className="rounded-full px-3 py-1 font-bold transition hover:brightness-110"
                                style={{ background: XANH, color: '#fff' }}
                            >
                                Chốt dịch vụ
                            </button>
                        )
                    )}
                </div>
            )}

            {/* Hỏi lại trước khi đánh dấu đã giải quyết */}
            {hoiDong && (
                <div className="flex flex-wrap items-center gap-2 px-4 py-2.5" style={{ background: '#ecfdf5' }}>
                    <p className="flex-1 text-sm" style={{ color: '#065f46' }}>Xác nhận vấn đề của khách đã được giải quyết?</p>
                    <button type="button" onClick={() => setHoiDong(false)} className="rounded-full px-4 py-1.5 text-sm font-semibold transition hover:brightness-95" style={{ background: 'var(--co2, #e4e6eb)', color: 'var(--cc, #050505)' }}>Hủy</button>
                    <button
                        type="button"
                        onClick={() => {
                            setHoiDong(false);
                            onDoi(p.ma, { trangThai: 'da-dong' }, { noiDung: 'Vấn đề đã được giải quyết. Bạn cần hỗ trợ thêm cứ nhắn tiếp nhé', heThong: true }, 'Đã đánh dấu đã giải quyết');
                        }}
                        className="rounded-full px-4 py-1.5 text-sm font-bold transition hover:brightness-110"
                        style={{ background: '#10b981', color: '#fff' }}
                    >
                        Xác nhận
                    </button>
                </div>
            )}

            {/* Tin nhắn */}
            <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4 [scrollbar-width:thin] sm:px-4" style={{ background: 'var(--cn, #fff)' }}>
                <KhungTraoDoi
                    traoDoi={p.traoDoi}
                    toi="admin"
                    tenKhach={p.hoTen}
                    sang
                    messenger
                    avtKhach={<Avt ten={p.hoTen} anh={anh} className="h-7 w-7 text-xs" />}
                    tuCuon
                    onThuHoi={(i) => thuHoiTin(p.ma, i)}
                />
                {/* Đã giải quyết: thẻ xám giữa khung + nút mở lại */}
                {daDong && (
                    <div className="mx-auto mt-6 max-w-md rounded-3xl px-6 py-7 text-center" style={{ background: 'var(--co, #f0f2f5)' }}>
                        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full" style={{ color: XANH }}>
                            <svg viewBox="0 0 24 24" className="h-12 w-12" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm4.3 6.3-5.6 5.6-2.9-2.9-1.4 1.4 4.3 4.3 7-7-1.4-1.4Z" /></svg>
                        </span>
                        <p className="mt-2 text-xl font-bold" style={{ color: 'var(--cc, #050505)' }}>Đã giải quyết</p>
                        <p className="mt-1.5 text-sm" style={{ color: 'var(--cp, #65676b)' }}>Vấn đề của khách đã xong. Khách nhắn tiếp sẽ tự mở lại cuộc trò chuyện này.</p>
                        <button type="button" onClick={moLai} className="mt-5 w-full rounded-lg py-2.5 text-[15px] font-semibold transition hover:brightness-110" style={{ background: XANH, color: '#fff' }}>
                            Mở lại cuộc trò chuyện
                        </button>
                    </div>
                )}
            </div>

            {/* Ô nhập: nút trả lời nhanh bên trái, ô bo tròn "Aa", nút gửi (trống thì là nút like gửi 👍) */}
            {!daDong && (
                <div className="px-3 pb-3 pt-1 sm:px-4">
                    {nhanh && (
                        <div className="mb-2 flex gap-2 overflow-x-auto [scrollbar-width:none]">
                            {TRA_LOI_NHANH.map((c) => (
                                <button key={c} type="button" onClick={() => gui(c)} className="flex-none whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition hover:brightness-95" style={{ background: 'var(--cx, #e7f0ff)', color: XANH }}>
                                    {c}
                                </button>
                            ))}
                        </div>
                    )}
                    <div className="flex items-end gap-2">
                        <button type="button" onClick={() => setNhanh(!nhanh)} aria-pressed={nhanh} title="Trả lời nhanh" aria-label="Trả lời nhanh" className={`${NUT_XANH} h-9 w-9`}>
                            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></svg>
                        </button>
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
                            placeholder="Aa"
                            className="max-h-32 min-h-9 flex-1 resize-none rounded-[1.25rem] px-4 py-[7px] text-[15px] outline-none placeholder:text-[#65676b]"
                            style={{ background: 'var(--co, #f0f2f5)', color: 'var(--cc, #050505)', border: 0 }}
                        />
                        {traLoi.trim() ? (
                            <button type="button" onClick={() => gui(traLoi)} aria-label="Gửi" className={`${NUT_XANH} h-9 w-9`}>
                                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z" /></svg>
                            </button>
                        ) : (
                            <button type="button" onClick={() => gui('👍')} aria-label="Gửi like" title="Gửi like" className={`${NUT_XANH} h-9 w-9`}>
                                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M2 10h4v11H2V10Zm6 11V10l4.6-7.4c.4-.6 1.2-.8 1.8-.4.6.3.9 1 .7 1.7L14 9h6a2 2 0 0 1 2 2.3l-1.3 7.9A2.2 2.2 0 0 1 18.5 21H8Z" /></svg>
                            </button>
                        )}
                    </div>
                </div>
            )}
        </section>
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
    // Đoạn chat có tin nhắn mới nhất (của khách hoặc của mình) lên đầu, giống Messenger
    const lucCuoi = (p) => new Date(p.traoDoi?.at(-1)?.luc ?? p.ngay).getTime() || 0;
    const hien = [...ds].sort((a, b) => lucCuoi(b) - lucCuoi(a)).filter((p) => (!loc || p.trangThai === loc) && (!tu || boDau(`${p.ma} ${p.hoTen} ${p.email} ${p.sdt} ${p.loai} ${p.moTa}`).includes(tu)));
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
    const nutTron = 'flex h-9 w-9 flex-none items-center justify-center rounded-full transition hover:brightness-95';

    return (
        <div className="-m-4 sm:-m-6">
            <h1 className="sr-only">Tin nhắn hỗ trợ</h1>

            {/* HAI KHUNG TRẮNG BO TRÒN cách nhau: "Đoạn chat" bên trái, khung chat bên phải
                (điện thoại: chưa chọn thì hiện danh sách, chọn rồi thì hiện khung chat) */}
            <div className={`grid h-[calc(100dvh-5rem)] min-h-[32rem] grid-cols-1 gap-3 p-3 transition-[grid-template-columns] duration-300 lg:h-dvh ${thuGon ? 'lg:grid-cols-[5.5rem_1fr]' : 'lg:grid-cols-[23rem_1fr]'}`}>
                <section className={`min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl lg:flex ${dangMo ? 'hidden' : 'flex'}`} style={{ background: 'var(--cn, #fff)' }}>
                    {/* Tiêu đề "Đoạn chat" + nút thu gọn, ô tìm bo tròn, lọc trạng thái dạng viên */}
                    {thuGon ? (
                        <div className="hidden justify-center py-4 lg:flex">
                            <button type="button" onClick={() => setThuGon(false)} aria-label="Mở rộng danh sách" title="Mở rộng danh sách" className={nutTron} style={{ background: 'var(--co, #f0f2f5)', color: 'var(--cc, #050505)' }}>
                                <Icon d="m13 17 5-5-5-5M6 17l5-5-5-5" day={2.2} />
                            </button>
                        </div>
                    ) : null}
                    <div className={`space-y-3 px-4 pb-2 pt-4 ${thuGon ? 'lg:hidden' : ''}`}>
                        <div className="flex items-center justify-between gap-2">
                            <p className="text-2xl font-bold" style={{ color: 'var(--cc, #050505)' }}>Đoạn chat</p>
                            <button type="button" onClick={() => setThuGon(true)} aria-label="Thu gọn danh sách" title="Thu gọn danh sách" className={`${nutTron} hidden lg:flex`} style={{ background: 'var(--co, #f0f2f5)', color: 'var(--cc, #050505)' }}>
                                <Icon d="m11 17-5-5 5-5M18 17l-5-5 5-5" day={2.2} />
                            </button>
                        </div>
                        <label className="relative block">
                            <span className="sr-only">Tìm cuộc trò chuyện</span>
                            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--cp, #65676b)' }}>
                                <Icon d="M21 21l-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z" className="h-4 w-4" day={2.2} />
                            </span>
                            <input
                                type="search"
                                value={tim}
                                onChange={(e) => setTim(e.target.value)}
                                placeholder="Tìm kiếm đoạn chat"
                                className="h-10 w-full rounded-full pl-10 pr-4 text-[15px] outline-none placeholder:text-[#65676b]"
                                style={{ background: 'var(--co, #f0f2f5)', color: 'var(--cc, #050505)', border: 0 }}
                            />
                        </label>
                        {/* Viên lọc trạng thái: xuống dòng khi không đủ chỗ (không bị cắt mất "Đã trả lời", "Đã giải quyết") */}
                        <div className="flex flex-wrap gap-1.5 pb-1">
                            {[{ id: '', ten: 'Tất cả' }, ...TRANG_THAI_PHIEU].map((t) => (
                                <button
                                    key={t.id || 'tat-ca'}
                                    type="button"
                                    aria-pressed={loc === t.id}
                                    onClick={() => setLoc(t.id)}
                                    className="flex-none whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-semibold outline-none transition hover:brightness-95 focus-visible:ring-2 focus-visible:ring-[#0866ff]"
                                    style={loc === t.id ? { background: 'var(--cx, #e7f0ff)', color: XANH } : { background: 'var(--co, #f0f2f5)', color: 'var(--cc, #050505)' }}
                                >
                                    {t.ten} <span style={{ opacity: 0.6 }}>{dem(t.id)}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Danh sách đoạn chat */}
                    {hien.length === 0 ? (
                        <div className={`px-6 py-16 text-center ${thuGon ? 'lg:hidden' : ''}`}>
                            <p className="font-semibold" style={{ color: 'var(--cc, #050505)' }}>{ds.length === 0 ? 'Chưa có tin nhắn nào' : 'Không có đoạn chat phù hợp'}</p>
                            <p className="mt-1 text-sm" style={{ color: 'var(--cp, #65676b)' }}>{ds.length === 0 ? 'Khách nhắn ở khung chat hỗ trợ sẽ hiện ở đây.' : 'Thử bỏ bộ lọc hoặc đổi từ khóa tìm.'}</p>
                        </div>
                    ) : (
                        <ul className="min-h-0 flex-1 overflow-y-auto px-2 pb-2 [scrollbar-width:thin]">
                            {hien.map((p) => {
                                const cuoi = p.traoDoi.at(-1);
                                const moi = p.moiChoAdmin;
                                const dangChon = p.ma === maMo;
                                return (
                                    <li key={p.ma}>
                                        <button
                                            type="button"
                                            onClick={() => mo(p.ma)}
                                            aria-current={dangChon ? 'true' : undefined}
                                            title={thuGon ? p.hoTen : undefined}
                                            className={`flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transition hover:bg-[var(--ch,#f2f2f2)] ${thuGon ? 'lg:justify-center' : ''}`}
                                            style={dangChon ? { background: 'var(--cx2, #ebf5ff)' } : undefined}
                                        >
                                            <span className="relative flex-none">
                                                <Avt ten={p.hoTen} anh={anhKhachMau(p.email)} />
                                            </span>
                                            <span className={`min-w-0 flex-1 ${thuGon ? 'lg:hidden' : ''}`}>
                                                <span className="flex items-center gap-2">
                                                    <span className={`truncate text-[15px] ${moi ? 'font-bold' : 'font-medium'}`} style={{ color: 'var(--cc, #050505)' }}>{p.hoTen}</span>
                                                    <NhanTT id={p.trangThai} />
                                                </span>
                                                <span className="mt-0.5 flex items-center text-[13px]" style={{ color: moi ? 'var(--cc, #050505)' : 'var(--cp, #65676b)' }}>
                                                    <span className={`min-w-0 truncate ${moi ? 'font-bold' : ''}`}>
                                                        {cuoi.ai === 'admin' && !cuoi.heThong ? 'Bạn: ' : ''}
                                                        {cuoi.thuHoi ? 'Tin nhắn đã được thu hồi' : cuoi.noiDung}
                                                    </span>
                                                    <span className="flex-none whitespace-nowrap">&nbsp;· {truoc(cuoi.luc)}</span>
                                                </span>
                                            </span>
                                            {/* Chấm xanh: khách vừa nhắn, chưa đọc */}
                                            {moi && <span className={`h-3 w-3 flex-none rounded-full ${thuGon ? 'lg:absolute lg:hidden' : ''}`} style={{ background: XANH }} aria-label="Chưa đọc" />}
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </section>

                {dangMo ? (
                    <KhungChatPhieu key={dangMo.ma} p={dangMo} onDong={() => mo(null)} onDoi={doi} />
                ) : (
                    <section className="hidden flex-col items-center justify-center gap-3 rounded-2xl text-center lg:flex" style={{ background: 'var(--cn, #fff)' }}>
                        <span className="flex h-20 w-20 items-center justify-center rounded-full" style={{ background: 'var(--cx, #e7f0ff)', color: XANH }}>
                            <Icon d="M8 10h8M8 14h5M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12Z" className="h-10 w-10" />
                        </span>
                        <p className="text-lg font-semibold" style={{ color: 'var(--cc, #050505)' }}>Chọn một đoạn chat</p>
                        <p className="text-sm" style={{ color: 'var(--cp, #65676b)' }}>Tin nhắn khách gửi từ khung chat hỗ trợ sẽ hiện ở đây.</p>
                    </section>
                )}
            </div>

            {thongBao && (
                <p role="status" className="tb-truot fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-xl px-4 py-3 text-sm font-semibold shadow-xl" style={{ background: '#10b981', color: '#fff' }}>
                    {thongBao}
                </p>
            )}
        </div>
    );
}

export default QuanLyPhieu;
