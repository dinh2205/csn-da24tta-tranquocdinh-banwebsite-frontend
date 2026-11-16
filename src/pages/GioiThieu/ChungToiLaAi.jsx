import { useState } from 'react';
import Icon from '../../components/chung/Icon';
import VideoGioiThieu from './VideoGioiThieu';
// Ảnh 5 nhân vật (nền trong suốt): hiện đang là bóng người tạm (nam, nữ xen kẽ).
// Có ảnh thật thì ghi đè đúng tên file nhan-vat-1.webp ... nhan-vat-5.webp trong assets/gioi-thieu
import nv1 from '../../assets/gioi-thieu/nhan-vat-1.webp';
import nv2 from '../../assets/gioi-thieu/nhan-vat-2.webp';
import nv3 from '../../assets/gioi-thieu/nhan-vat-3.webp';
import nv4 from '../../assets/gioi-thieu/nhan-vat-4.webp';
import nv5 from '../../assets/gioi-thieu/nhan-vat-5.webp';

// Đội ngũ (tên đặt tạm)
const doiNgu = [
    { anh: nv1, ten: 'Anh Quân', vaiTro: 'Trưởng nhóm', cauNoi: 'Mỗi mẫu website là một cam kết về chất lượng.' },
    { anh: nv2, ten: 'Chị Vy', vaiTro: 'Tư vấn', cauNoi: 'Gợi ý mẫu đúng nhu cầu và ngân sách.' },
    { anh: nv3, ten: 'Anh Khoa', vaiTro: 'Lập trình', cauNoi: 'Dựng mẫu chạy mượt trên mọi thiết bị.' },
    { anh: nv4, ten: 'Chị Minh', vaiTro: 'Thiết kế giao diện', cauNoi: 'Mỗi mẫu một phong cách, hợp từng ngành nghề.' },
    { anh: nv5, ten: 'Anh Huy', vaiTro: 'Hỗ trợ khách hàng', cauNoi: 'Có thắc mắc cứ gọi, mình luôn sẵn sàng.' },
];

// Thẻ thông tin bay lơ lửng 2 góc trên (chỉ màn rộng từ xl, màn nhỏ không đủ chỗ hai bên).
// viTri: chỗ đặt thẻ; tre: lệch nhịp nhấp nhô; nghieng: hơi xoay cho tự nhiên; mau: màu ô biểu tượng
const theBay = [
    { tieuDe: 'Nhận mã nguồn ngay', phu: 'Ngay sau khi thanh toán', icon: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z', mau: 'from-amber-300 to-orange-500', viTri: 'left-6 top-10', tre: '0s', nghieng: '-4deg' },
    { tieuDe: 'Xem demo thật', phu: 'Trên máy tính và điện thoại', icon: 'M7 2h10a2 2 0 012 2v16a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2zM11 18h2', mau: 'from-cyan-300 to-sky-500', viTri: 'left-24 top-48', tre: '-1.2s', nghieng: '3deg' },
    { tieuDe: 'Hỗ trợ 8:00 – 22:00', phu: 'Tất cả các ngày trong tuần', icon: 'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z', mau: 'from-emerald-300 to-teal-500', viTri: 'right-6 top-12', tre: '-0.6s', nghieng: '4deg', dangOnline: true },
    { tieuDe: 'Chỉnh sửa theo yêu cầu', phu: 'Đội ngũ làm giúp bạn', icon: 'M12 20h9M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4z', mau: 'from-fuchsia-300 to-indigo-500', viTri: 'right-28 top-52', tre: '-1.9s', nghieng: '-3deg' },
];

// Vị trí của nhân vật thứ k so với người đang chọn: 0 giữa, 1 phải, -1 trái, còn lại ẩn phía sau
const viTri = (k, chon, n) => {
    const d = (k - chon + n) % n;
    if (d === 0) return 0;
    if (d === 1) return 1;
    if (d === n - 1) return -1;
    return null;
};

// Kiểu theo vị trí: giữa to + sáng rõ; hai bên nhỏ + xám tối, mờ (không đổi màu da); còn lại ẩn
const KHOANG = 'min(240px, 30vw)';
const kieuViTri = (vt) => {
    if (vt === 0) return { transform: 'translateX(-50%) scale(1)', filter: 'none', opacity: 1, zIndex: 20 };
    if (vt === 1) return { transform: `translateX(calc(-50% + ${KHOANG})) scale(0.66)`, filter: 'grayscale(1) brightness(0.75)', opacity: 0.6, zIndex: 10 };
    if (vt === -1) return { transform: `translateX(calc(-50% - ${KHOANG})) scale(0.66)`, filter: 'grayscale(1) brightness(0.75)', opacity: 0.6, zIndex: 10 };
    return { transform: 'translateX(-50%) scale(0.4)', filter: 'brightness(0.3)', opacity: 0, zIndex: 0 };
};

// 2. CHÚNG TÔI LÀ AI: nền navy, tiêu đề + băng chuyền nhân vật.
// Người đang chọn đứng giữa, to và sáng; 2 người hai bên nhỏ và tối. Bấm người bên cạnh hoặc nút mũi tên để đổi
function ChungToiLaAi() {
    const [chon, setChon] = useState(0);
    const n = doiNgu.length;
    const dangChon = doiNgu[chon];
    const doi = (buoc) => setChon((c) => (c + buoc + n) % n);

    return (
        // Nền navy cùng tông khối Quy trình mua mẫu: lưới chấm mờ dần, 2 quầng sáng hai bên
        <section id="ve-chung-toi" className="relative scroll-mt-menu overflow-hidden bg-gradient-to-b from-[#0f2b66] via-[#0a1d47] to-[#02123a] ">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#3f62b8_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
            <div className="pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />
            <div className="pointer-events-none absolute -right-24 top-40 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="relative mx-auto max-w-trang px-4 pt-14 sm:px-6 sm:pt-20">
                {/* Thẻ thông tin bay 2 góc trên (trang trí, máy tính) */}
                <div className="pointer-events-none absolute inset-0 hidden xl:block" aria-hidden="true">
                    {theBay.map((t) => (
                        <div
                            key={t.tieuDe}
                            className={`troi-noi troi-noi-nhanh absolute flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 shadow-xl shadow-black/30 ring-1 ring-white/15 backdrop-blur-md ${t.viTri}`}
                            style={{ animationDelay: t.tre, '--nghieng': t.nghieng }}
                        >
                            <span className={`relative flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md ${t.mau}`}>
                                <Icon d={t.icon} className="h-5 w-5" strokeWidth={2.2} />
                                {t.dangOnline && (
                                    <span className="absolute -right-1 -top-1 flex h-3 w-3">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
                                        <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[#0a1d47]" />
                                    </span>
                                )}
                            </span>
                            <span className="text-left">
                                <span className="block whitespace-nowrap text-sm font-bold text-white">{t.tieuDe}</span>
                                <span className="block whitespace-nowrap text-xs text-blue-100/75">{t.phu}</span>
                            </span>
                        </div>
                    ))}
                </div>

                {/* Tiêu đề; khoảng trống bên dưới chừa rộng cho thoáng */}
                <div data-hien className="mx-auto max-w-3xl text-center">
                    <h2 className="text-3xl font-black uppercase leading-snug tracking-[0.06em] text-white drop-shadow-[0_4px_18px_rgba(34,211,238,0.25)] sm:text-4xl">Chúng tôi <span className="text-cyan-300">là ai?</span></h2>
                </div>

                {/* Sân khấu nhân vật */}
                <div className="relative mx-auto mt-40 h-72 max-w-4xl sm:mt-36 sm:h-80 lg:mt-32">
                    {/* Vầng sáng xanh sau sân khấu để bóng người màu tối vẫn nổi trên nền tối */}
                    <div className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[min(60rem,100vw)] -translate-x-1/2 -translate-y-[42%] bg-[radial-gradient(ellipse_at_center,rgb(125_211_252/0.85),rgb(56_189_248/0.45)_35%,rgb(37_99_235/0.2)_55%,transparent_72%)]" />
                    {doiNgu.map((nv, k) => {
                        const vt = viTri(k, chon, n);
                        return (
                            <button
                                key={nv.ten}
                                type="button"
                                onClick={() => vt !== null && vt !== 0 && doi(vt)}
                                tabIndex={vt === 1 || vt === -1 ? 0 : -1}
                                aria-label={vt === 0 ? undefined : `Xem ${nv.ten} - ${nv.vaiTro}`}
                                aria-hidden={vt === null}
                                className={`absolute bottom-0 left-1/2 h-full origin-bottom transition-all duration-500 ease-out ${
                                    vt === 0 ? 'cursor-default' : 'cursor-pointer hover:!opacity-90'
                                }`}
                                style={kieuViTri(vt)}
                            >
                                <img src={nv.anh} alt={vt === 0 ? `${nv.ten} - ${nv.vaiTro}` : ''} className="block h-full w-auto max-w-none select-none object-contain object-bottom" draggable="false" />
                            </button>
                        );
                    })}

                    {/* Nút mũi tên hai bên */}
                    {[
                        { buoc: -1, nhan: 'Người trước', d: 'M15 6l-6 6 6 6', viTri: 'left-0' },
                        { buoc: 1, nhan: 'Người sau', d: 'M9 6l6 6-6 6', viTri: 'right-0' },
                    ].map((m) => (
                        <button
                            key={m.buoc}
                            type="button"
                            onClick={() => doi(m.buoc)}
                            aria-label={m.nhan}
                            className={`absolute top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0a1d47] shadow-lg transition hover:bg-white active:scale-95 ${m.viTri}`}
                        >
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d={m.d} />
                            </svg>
                        </button>
                    ))}
                </div>
            </div>

            {/* Thẻ tên người đang chọn: rộng hơn và đè lên chân nhân vật (giữa + hai bên) để che đường cắt của ảnh */}
            <div className="relative z-30 mx-auto -mt-12 max-w-3xl px-4 pb-10 text-center sm:pb-14">
                <div key={chon} className="rounded-2xl bg-white px-6 py-5 shadow-xl shadow-black/30">
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-600">{dangChon.vaiTro}</p>
                    <p className="mt-0.5 text-xl font-extrabold text-slate-900">{dangChon.ten}</p>
                    <p className="mt-1 text-sm text-slate-500">"{dangChon.cauNoi}"</p>
                </div>
                {/* Chấm chỉ số */}
                <div className="mt-4 flex justify-center gap-2">
                    {doiNgu.map((nv, k) => (
                        <button
                            key={nv.ten}
                            type="button"
                            onClick={() => setChon(k)}
                            aria-label={`Xem ${nv.ten}`}
                            className={`h-2.5 rounded-full transition-all ${k === chon ? 'w-7 bg-cyan-300' : 'w-2.5 bg-white/40 hover:bg-white/70'}`}
                        />
                    ))}
                </div>
            </div>

            {/* Khung video giới thiệu (nền xanh kéo dài xuống chứa khung này) */}
            <VideoGioiThieu />
        </section>
    );
}

export default ChungToiLaAi;
