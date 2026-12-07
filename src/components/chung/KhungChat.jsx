import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { kenhNhanh } from '../../data/hoTro';
import {
    KHOA_PHIEU,
    SU_KIEN_DOI_PHIEU,
    SU_KIEN_MO_CHAT,
    danhDauDaXemPhieu,
    khachNhanTiep,
    layCuocCuaKhach,
    themPhieu,
    thuHoiTin,
    useSoPhieuMoi,
} from '../../utils/phieuHoTro';
import KhungTraoDoi from './KhungTraoDoi';

// KHUNG CHAT HỖ TRỢ (mọi trang bán hàng): nút tròn góc dưới phải, bấm mở khung trò chuyện với đội ngũ.
// Không phải bot: khách nhắn → hiện ngay câu chào tự động → admin trả lời thật ở Quản trị → Tin nhắn hỗ trợ.
// Phải đăng nhập mới chat được (dùng tài khoản); chưa đăng nhập thì khung chat mời Đăng nhập / Đăng ký.
// Nút có số đỏ khi admin vừa trả lời mà chưa xem. Link có #lien-he (footer, banner...) hoặc moChat() cũng mở khung này

const GOI_Y = ['Lỗi hiển thị trên mẫu website', 'Không dùng thử được bản demo', 'Lỗi tải mã nguồn hoặc cài đặt', 'Hỏi về thanh toán, đơn hàng', 'Tư vấn chọn mẫu'];

function Icon({ d, className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 24 24" className={`flex-none ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={d} />
        </svg>
    );
}
const ICON_CHAT = 'M8 10h8M8 14h5M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12Z';

// Phong cách trời xanh: nền trời, mép sóng xanh dương ở đáy
const NEN_TROI = 'linear-gradient(180deg,#1d9bf0 0%,#5cb8f5 60%,#9fd9fb 100%)';
function DoiCo({ className = '' }) {
    return (
        <svg viewBox="0 0 100 20" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 bottom-0 w-full ${className}`} aria-hidden="true">
            <path d="M0 10C25 2 50 6 70 10s22 2 30-2V20H0Z" fill="#bfdbfe" />
            <path d="M0 15C30 9 60 16 100 11V20H0Z" fill="#3b82f6" />
        </svg>
    );
}
// Biểu tượng chat: 2 bong bóng chồng nhau (bong bóng sau xanh nhạt, bong bóng trước trắng bo tròn có đuôi + 3 chấm xanh). Không còn chồi lá
export function IconChatLa({ className = 'h-7 w-7' }) {
    return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <path d="M13 4h12.5A4.5 4.5 0 0 1 30 8.5v6a4.5 4.5 0 0 1-4.5 4.5H25l.4 3.2-3.6-3.2H13a4.5 4.5 0 0 1-4.5-4.5v-6A4.5 4.5 0 0 1 13 4Z" fill="#93c5fd" />
            <path d="M6.5 10h13A4.5 4.5 0 0 1 24 14.5v7a4.5 4.5 0 0 1-4.5 4.5h-8l-4.7 3.8.6-3.8h-.9A4.5 4.5 0 0 1 2 21.5v-7A4.5 4.5 0 0 1 6.5 10Z" fill="#fff" />
            <circle cx="8.2" cy="18" r="1.6" fill="#2563eb" />
            <circle cx="13" cy="18" r="1.6" fill="#2563eb" />
            <circle cx="17.8" cy="18" r="1.6" fill="#2563eb" />
        </svg>
    );
}

// Chưa đăng nhập: mời đăng nhập / đăng ký để bắt đầu chat (xong quay lại đúng trang, khung chat tự mở)
function MoiDangNhap({ quayLai }) {
    const state = { from: quayLai, thongBao: 'Đăng nhập để trò chuyện với đội ngũ hỗ trợ' };
    return (
        <div className="flex flex-1 flex-col items-center justify-center px-6 py-8 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#dbeafe] text-[#2563eb]">
                <Icon d="M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4.5 20a7.5 7.5 0 0 1 15 0" className="h-7 w-7" />
            </span>
            <p className="mt-4 font-bold text-slate-900">Đăng nhập để bắt đầu trò chuyện</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-500">Đội ngũ sẽ trả lời ngay trong khung chat và bạn xem lại được lịch sử trò chuyện bất cứ lúc nào.</p>
            <div className="mt-5 grid w-full gap-2">
                <Link to="/dang-nhap" state={state} className="rounded-xl bg-[#2563eb] py-2.5 text-sm font-bold text-white transition hover:bg-[#1d4ed8]">
                    Đăng nhập
                </Link>
                <Link to="/dang-ky" state={state} className="rounded-xl border border-slate-300 py-2.5 text-sm font-bold text-slate-700 transition hover:border-[#3b82f6] hover:text-[#1d4ed8]">
                    Tạo tài khoản mới
                </Link>
            </div>
            <p className="mt-4 text-xs text-slate-400">Cần gấp? Gọi hoặc nhắn Zalo ở góc trên khung chat.</p>
        </div>
    );
}

function KhungChat() {
    const { user } = useTaiKhoan();
    const { hash, pathname, search } = useLocation();
    const [mo, setMo] = useState(false);
    const [noiDung, setNoiDung] = useState('');
    const [, setLanDoi] = useState(0);
    const oNhap = useRef(null);

    // Người đang chat: tài khoản (email) hoặc khách vãng lai đã nhập tên
    const nguoi = user ? { maKhach: user.email, hoTen: user.hoTen, email: user.email, sdt: user.sdt ?? '', emailTaiKhoan: user.email } : null;
    const maKhach = nguoi?.maKhach;
    // Mỗi khách 1 cuộc trò chuyện duy nhất, giữ lịch sử kể cả khi đã giải quyết
    const cuoc = maKhach ? layCuocCuaKhach(maKhach) : null;
    const soMoi = useSoPhieuMoi('khach', maKhach);

    // Có tin mới (admin trả lời ở tab khác / trang khác) thì vẽ lại
    useEffect(() => {
        const ve = () => setLanDoi((n) => n + 1);
        const doiTab = (e) => e.key === KHOA_PHIEU && ve();
        // Mở khung; có câu nhắn điền sẵn thì đưa vào ô nhập và đặt con trỏ ở cuối để khách bấm Gửi luôn
        const moRa = (e) => {
            setMo(true);
            const tin = e.detail;
            if (!tin) return;
            setNoiDung(tin);
            setTimeout(() => {
                const o = oNhap.current;
                if (!o) return;
                o.focus();
                o.setSelectionRange(tin.length, tin.length);
            }, 80);
        };
        window.addEventListener(SU_KIEN_DOI_PHIEU, ve);
        window.addEventListener('storage', doiTab);
        window.addEventListener(SU_KIEN_MO_CHAT, moRa);
        return () => {
            window.removeEventListener(SU_KIEN_DOI_PHIEU, ve);
            window.removeEventListener('storage', doiTab);
            window.removeEventListener(SU_KIEN_MO_CHAT, moRa);
        };
    }, []);

    // Link .../#lien-he (footer, banner, trang Hỗ trợ) thì mở khung chat
    useEffect(() => {
        if (hash === '#lien-he') setMo(true);
    }, [hash]);

    // Đang mở khung + có trả lời mới: tính là đã xem (tắt số đỏ)
    useEffect(() => {
        if (mo && cuoc?.moiChoKhach) danhDauDaXemPhieu([cuoc.ma], 'khach');
    }, [mo, cuoc?.moiChoKhach, cuoc?.ma]);

    // Esc để đóng
    useEffect(() => {
        if (!mo) return;
        const dong = (e) => e.key === 'Escape' && setMo(false);
        window.addEventListener('keydown', dong);
        return () => window.removeEventListener('keydown', dong);
    }, [mo]);


    // Ô nhập tự giãn theo số dòng (tối đa max-h-32), gửi xong thì thu lại 1 dòng
    useEffect(() => {
        const o = oNhap.current;
        if (!o) return;
        o.style.height = 'auto';
        o.style.height = `${o.scrollHeight + 2}px`; // +2: viền trên dưới
    }, [noiDung, mo]);

    const gui = (chu) => {
        const tin = (chu ?? noiDung).trim();
        if (!tin || !nguoi) return;
        if (cuoc) khachNhanTiep(cuoc, tin);
        else themPhieu({ maKhach, hoTen: nguoi.hoTen, email: nguoi.email, sdt: nguoi.sdt, emailTaiKhoan: nguoi.emailTaiKhoan ?? null, moTa: tin });
        setNoiDung('');
        setLanDoi((n) => n + 1);
    };


    return (
        <>
            {/* Nút mở chat */}
            <button
                type="button"
                onClick={() => setMo(!mo)}
                aria-label={mo ? 'Đóng khung chat hỗ trợ' : 'Mở chat hỗ trợ'}
                aria-expanded={mo}
                className={`nut-chat ${mo ? '' : 'chat-song'} fixed bottom-5 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-[1.1rem] rounded-br-[0.35rem] bg-linear-to-br from-[#3b82f6] to-[#1d4ed8] text-white transition hover:scale-105 active:scale-95 sm:bottom-6 sm:right-6`}
            >
                {/* Khi đóng: sóng sáng lan ra quanh nút + biểu tượng lắc nhẹ định kỳ cho sinh động (index.css: .chat-song, .chat-lac) */}
                <span className={`relative ${mo ? '' : 'chat-lac'}`}>
                    {mo ? <Icon d="M6 6l12 12M18 6 6 18" className="relative h-6 w-6" /> : <IconChatLa className="relative -mt-1 h-8 w-8 drop-shadow-sm" />}
                </span>
                {!mo && soMoi > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white ring-2 ring-white" aria-label={`${soMoi} tin nhắn mới`}>
                        {soMoi}
                    </span>
                )}
            </button>

            {/* Khung trò chuyện */}
            {mo && (
                <div
                    role="dialog"
                    aria-label="Chat với đội ngũ hỗ trợ"
                    className="tb-truot fixed bottom-24 right-4 z-[60] flex h-[min(36rem,calc(100dvh-8rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl shadow-sky-900/30 ring-1 ring-sky-200 sm:right-6"
                >
                    {/* Đầu khung */}
                    <div className="relative flex items-center gap-3 overflow-hidden px-4 pb-5 pt-3 text-white" style={{ background: NEN_TROI }}>
                        <DoiCo className="h-4" />
                        <span aria-hidden="true" className="pointer-events-none absolute -top-6 right-16 h-16 w-16 rounded-full bg-white/40 blur-xl" />
                        <span className="relative flex h-10 w-10 flex-none items-center justify-center rounded-full bg-white/25 ring-2 ring-white/60">
                            <IconChatLa className="h-7 w-7" />
                            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-[#22c55e] ring-2 ring-white" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                            <p className="truncate font-sticker text-lg font-extrabold leading-tight [text-shadow:0_1px_0_#1d4ed8]">Hỗ trợ trực tuyến</p>
                            <p className="truncate text-xs text-white/90">Trả lời trong vài phút · 8h – 22h</p>
                        </div>
                        {kenhNhanh.slice(0, 2).map((k) => (
                            <a key={k.ten} href={k.href} target={k.ngoai ? '_blank' : undefined} rel={k.ngoai ? 'noreferrer' : undefined} title={k.ten} className="relative rounded-full p-1.5 transition hover:bg-white/25">
                                <img src={k.logo} alt={k.ten} className="h-6 w-6 rounded-md object-contain" />
                            </a>
                        ))}
                        <button type="button" onClick={() => setMo(false)} aria-label="Đóng" className="relative rounded-full p-1.5 transition hover:bg-white/25">
                            <Icon d="M6 6l12 12M18 6 6 18" />
                        </button>
                    </div>

                    {!nguoi ? (
                        <MoiDangNhap quayLai={`${pathname}${search}#lien-he`} />
                    ) : (
                        <>
                            <div className="flex-1 overflow-y-auto bg-[#eef8ff] p-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                                {cuoc ? (
                                    <KhungTraoDoi traoDoi={cuoc.traoDoi} toi="khach" tenKhach="Bạn" sang tuCuon onThuHoi={(i) => thuHoiTin(cuoc.ma, i)} />
                                ) : (
                                    <div className="space-y-3">
                                        <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-white px-4 py-2.5 text-sm text-slate-800 shadow-sm">
                                            Xin chào {nguoi.hoTen}! Bạn cần hỗ trợ gì? Nhắn cho đội ngũ hoặc chọn nhanh một chủ đề bên dưới.
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {GOI_Y.map((g) => (
                                                <button key={g} type="button" onClick={() => gui(g)} className="rounded-full border border-[#bfdbfe] bg-white px-3 py-1.5 text-xs font-semibold text-[#1d4ed8] transition hover:bg-[#dbeafe]">
                                                    {g}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    gui();
                                }}
                                className="flex items-end gap-2 border-t border-slate-200 bg-white p-3"
                            >
                                <textarea
                                    ref={oNhap}
                                    value={noiDung}
                                    onChange={(e) => setNoiDung(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && !e.shiftKey) {
                                            e.preventDefault();
                                            gui();
                                        }
                                    }}
                                    rows={1}
                                    maxLength={1000}
                                    placeholder="Nhập tin nhắn..."
                                    aria-label="Tin nhắn"
                                    className="max-h-32 min-h-10 flex-1 resize-none overflow-y-auto rounded-xl leading-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-[#3b82f6] focus:ring-4 focus:ring-[#dbeafe]"
                                />
                                {/* Có chữ: nút gửi; ô trống: nút like gửi 👍 (giống Messenger) */}
                                {noiDung.trim() ? (
                                    <button type="submit" aria-label="Gửi" className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-[#2563eb] text-white transition hover:bg-[#1d4ed8]">
                                        <Icon d="M4 12 20 4l-6 16-3-7-7-1Z" />
                                    </button>
                                ) : (
                                    <button type="button" onClick={() => gui('👍')} aria-label="Gửi like" title="Gửi like" className="flex h-10 w-10 flex-none items-center justify-center rounded-full text-[#0866ff] transition hover:bg-[#eef4ff] active:scale-90">
                                        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true"><path d="M2 10h4v11H2V10Zm6 11V10l4.6-7.4c.4-.6 1.2-.8 1.8-.4.6.3.9 1 .7 1.7L14 9h6a2 2 0 0 1 2 2.3l-1.3 7.9A2.2 2.2 0 0 1 18.5 21H8Z" /></svg>
                                    </button>
                                )}
                            </form>
                        </>
                    )}
                </div>
            )}
        </>
    );
}

export default KhungChat;
