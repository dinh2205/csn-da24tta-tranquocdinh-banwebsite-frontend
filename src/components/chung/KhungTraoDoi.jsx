import { useEffect, useRef, useState } from 'react';

const ngayGio = (iso) => new Date(iso).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const gio = (iso) => new Date(iso).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
const KHOANG_MOC = 15 * 60 * 1000; // cách tin trước hơn 15 phút thì hiện mốc giờ giữa khung
const SOAN_TIN = 1800; // ms hiện "đang soạn tin" (3 chấm nhảy) trước khi câu chào tự động hiện ra

// Mốc giờ kiểu Messenger: hôm nay chỉ giờ, ngày khác kèm ngày
function mocGio(iso) {
    const d = new Date(iso);
    const homNay = new Date().toDateString() === d.toDateString();
    return homNay ? gio(iso) : `${gio(iso)} · ${d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' })}`;
}

// Khung trao đổi kiểu Messenger: khách bên trái, admin bên phải.
// Tin liền nhau cùng 1 người gộp thành cụm (tên chỉ hiện ở đầu cụm, bo góc nối liền), giờ từng tin xem khi rê chuột;
// mốc giờ giữa khung chỉ hiện ở đầu cuộc hoặc khi cách nhau > 15 phút; dòng hệ thống là nhãn nhỏ.
// Dùng ở Quản trị → Tin nhắn hỗ trợ (nền tối) và khung chat của khách (sang = nền sáng)
//   toi: bên đang xem (tin của mình bên phải, nền xanh)
//   tuCuon: mở lên là cuộn xuống tin mới nhất. Có tin mới thì luôn cuộn tới
//   onThuHoi(chiSo): có thì tin của mình hiện nút "Thu hồi" khi rê chuột / chạm (hỏi lại trước khi thu hồi)
function KhungTraoDoi({ traoDoi, toi, tenKhach, sang = false, tuCuon = false, onThuHoi, zalo = false, messenger = false, avtKhach = null }) {
    const cuoi = useRef(null);
    const lanDau = useRef(true);
    const [dangHoi, setDangHoi] = useState(null);
    // Câu chào tự động vừa gửi: phía khách thấy 3 chấm "đang soạn tin" trước, hết SOAN_TIN mới hiện chữ
    const [bayGio, setBayGio] = useState(() => Date.now());
    const dangSoan = (t) => sang && t.tuDong && bayGio - new Date(t.luc) < SOAN_TIN;
    const conSoan = traoDoi.some(dangSoan);
    useEffect(() => {
        if (!conSoan) return;
        const h = setTimeout(() => setBayGio(Date.now()), 200);
        return () => clearTimeout(h);
    }, [conSoan, bayGio]);
    // Tin mới thêm vào thì lấy lại giờ hiện tại để xét có đang soạn không
    useEffect(() => setBayGio(Date.now()), [traoDoi.length]);
    useEffect(() => {
        if (lanDau.current) {
            lanDau.current = false;
            if (!tuCuon) return;
        }
        cuoi.current?.scrollIntoView({ block: 'nearest' });
    }, [traoDoi.length, tuCuon]);

    const mo = messenger ? "text-[var(--cp,#65676b)]" : sang ? 'text-slate-400' : 'text-[#5d6370]';
    const ten = (t) => (t.ai === 'admin' ? 'Đội ngũ hỗ trợ' : tenKhach) + (t.tuDong ? ' (tự động)' : '');

    return (
        <ol>
            {traoDoi.map((t, i) => {
                const truoc = traoDoi[i - 1];
                const sau = traoDoi[i + 1];
                const coMoc = !truoc || new Date(t.luc) - new Date(truoc.luc) > KHOANG_MOC;
                const moc = coMoc && (
                    <li key={`moc-${i}`} className={`pb-2 pt-3 text-center text-[11px] font-medium ${mo}`} aria-hidden={!!truoc}>
                        {mocGio(t.luc)}
                    </li>
                );

                if (t.heThong) {
                    // Nhiều dòng hệ thống liền nhau (giải quyết / mở lại bấm qua lại) chỉ giữ dòng cuối
                    if (sau?.heThong) return null;
                    return [
                        moc,
                        <li key={i} className="my-2 flex justify-center">
                            <span title={ngayGio(t.luc)} className={`rounded-full px-3 py-1 text-center text-[11px] ${messenger ? 'bg-[var(--co,#f0f2f5)] text-[var(--cp,#65676b)]' : sang ? 'bg-slate-200/70 text-slate-500' : 'bg-white/[0.06] text-[#8a909c]'}`}>
                                {t.noiDung}
                            </span>
                        </li>,
                    ];
                }

                const cuaToi = t.ai === toi;
                const cungNguoi = (a) => a && !a.heThong && a.ai === t.ai;
                const dauCum = coMoc || !cungNguoi(truoc);
                const sauMoc = sau && new Date(sau.luc) - new Date(t.luc) > KHOANG_MOC;
                const cuoiCum = !cungNguoi(sau) || sauMoc;
                // Bo góc nối liền trong cụm, giống Messenger
                const goc = cuaToi
                    ? `rounded-2xl ${dauCum ? '' : 'rounded-tr-md'} ${cuoiCum ? '' : 'rounded-br-md'}`
                    : `rounded-2xl ${dauCum ? '' : 'rounded-tl-md'} ${cuoiCum ? '' : 'rounded-bl-md'}`;
                const thuHoiDuoc = onThuHoi && cuaToi && !t.tuDong && !t.thuHoi;

                return [
                    moc,
                    <li key={i} className={`group flex ${cuaToi ? 'justify-end' : 'justify-start'} ${dauCum ? 'mt-2' : 'mt-0.5'}`}>
                        <div className="max-w-[85%]">
                            {dauCum && !cuaToi && !messenger && <p className={`mb-1 px-1 text-[11px] ${mo}`}>{ten(t)}</p>}
                            <div className={`flex items-center gap-2 ${cuaToi ? 'flex-row-reverse' : ''}`}>
                                {/* Messenger: ảnh khách nhỏ cạnh tin cuối của cụm */}
                                {messenger && !cuaToi && <span className="flex h-7 w-7 flex-none self-end">{cuoiCum && avtKhach}</span>}
                                {dangSoan(t) ? (
                                    <p className={`flex items-center gap-1 px-4 py-3 ${goc} bg-slate-200/70`} role="status" aria-label="Đội ngũ đang soạn tin">
                                        {[0, 1, 2].map((k) => (
                                            <span key={k} className="cham-soan h-2 w-2 rounded-full bg-slate-400" style={{ animationDelay: `${k * 0.16}s` }} />
                                        ))}
                                    </p>
                                ) : t.thuHoi ? (
                                    <p title={ngayGio(t.luc)} className={`rounded-2xl border border-dashed px-3.5 py-2 text-sm italic ${messenger ? 'border-[var(--cv,#ced0d4)] text-[var(--cp,#65676b)]' : sang ? 'border-slate-300 text-slate-400' : 'border-white/15 text-[#5d6370]'}`}>
                                        Tin nhắn đã được thu hồi
                                    </p>
                                ) : t.noiDung?.trim() === '👍' ? (
                                    // Tin chỉ có 👍: hiện ngón tay cái xanh cỡ lớn, không có bong bóng (kiểu nút like Messenger)
                                    <span title={ngayGio(t.luc)} className="px-1 text-[#0866ff]" role="img" aria-label="Thích">
                                        <svg viewBox="0 0 24 24" className="h-9 w-9" fill="currentColor" aria-hidden="true"><path d="M2 10h4v11H2V10Zm6 11V10l4.6-7.4c.4-.6 1.2-.8 1.8-.4.6.3.9 1 .7 1.7L14 9h6a2 2 0 0 1 2 2.3l-1.3 7.9A2.2 2.2 0 0 1 18.5 21H8Z" /></svg>
                                    </span>
                                ) : (
                                    <p
                                        title={ngayGio(t.luc)}
                                        className={`whitespace-pre-line break-words px-3.5 py-2 text-sm leading-relaxed ${goc} ${
                                            messenger ? (cuaToi ? 'bg-[#0866ff] text-[#ffffff] text-[15px]' : 'bg-[var(--co,#f0f0f0)] text-[var(--cc,#050505)] text-[15px]') : zalo ? (cuaToi ? 'bg-[#dbebff] text-[#081c36] shadow-sm ring-1 ring-[#c3dbfb]' : 'bg-[#ffffff] text-[#081c36] shadow-sm ring-1 ring-[#e1e4ea]') : cuaToi ? 'bg-blue-600 text-white' : sang ? 'bg-slate-200/70 text-slate-800' : 'bg-white/[0.07] text-[#e8eaf0]'
                                        }`}
                                    >
                                        {t.noiDung}
                                    </p>
                                )}
                                {/* Giờ gửi: hiện cạnh tin khi rê chuột */}
                                {!dangSoan(t) && <span className={`flex-none text-[10px] opacity-0 transition group-hover:opacity-100 ${mo}`}>{gio(t.luc)}</span>}
                                {thuHoiDuoc &&
                                    (dangHoi === i ? (
                                        <span className={`flex flex-none items-center gap-1 text-xs ${messenger ? 'text-[var(--cp,#65676b)]' : sang ? 'text-slate-500' : 'text-[#8a909c]'}`}>
                                            Thu hồi?
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    onThuHoi(i);
                                                    setDangHoi(null);
                                                }}
                                                className="rounded-md bg-red-500 px-2 py-0.5 font-semibold text-white hover:bg-red-600"
                                            >
                                                Có
                                            </button>
                                            <button type="button" onClick={() => setDangHoi(null)} className={`rounded-md px-2 py-0.5 font-semibold ${sang ? 'hover:bg-slate-200' : 'hover:bg-white/10'}`}>
                                                Không
                                            </button>
                                        </span>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={() => setDangHoi(i)}
                                            className={`flex-none rounded-md px-1.5 py-1 text-[11px] font-semibold opacity-0 transition focus:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100 ${messenger || sang ? 'text-[var(--cp,#65676b)] hover:bg-[var(--co,#f0f2f5)] hover:text-red-600' : 'text-[#5d6370] hover:bg-white/10 hover:text-red-300'}`}
                                        >
                                            Thu hồi
                                        </button>
                                    ))}
                            </div>
                        </div>
                    </li>,
                ];
            })}
            <li ref={cuoi} aria-hidden="true" />
        </ol>
    );
}

export default KhungTraoDoi;
