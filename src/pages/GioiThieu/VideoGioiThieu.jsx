import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mauGoc } from '../../data/mauWeb';

// Khung VIDEO GIỚI THIỆU nằm trong nền xanh đậm của phần "Chúng tôi là ai?" (ChungToiLaAi.jsx).
// Trái: video lớn đang chọn (bấm nút Play mới tải và chạy; cuộn qua thì dừng). Phải: danh sách video để đổi.
// Video quay màn hình thật của web: public/video/gioi-thieu/<ten>.mp4 (đã nén, không tiếng), ảnh bìa <ten>.webp
const VIDEO = [
    { ten: 'gioi-thieu-web', tieuDe: 'Giới thiệu Website Design', moTa: 'Trang chủ, ưu đãi, đăng nhập và trang tài khoản' },
    { ten: 'loc-mau', tieuDe: 'Tìm mẫu trong kho', moTa: 'Lọc mẫu theo danh mục, màu sắc, ưu đãi' },
    { ten: 'ho-tro', tieuDe: 'Trang Hỗ trợ có gì?', moTa: 'Video hướng dẫn, dịch vụ chỉnh sửa, câu hỏi thường gặp, chat' },
    { ten: 'mua-hang', tieuDe: 'Mua mẫu và thanh toán', moTa: 'Thêm vào giỏ, điền thông tin, quét mã QR thanh toán' },
];
// Dải ảnh mẫu dưới khung video: nắm kéo ngang để lướt xem mẫu khác. Mỗi cột 3 ảnh, cột lẻ so le xuống.
// 12 mẫu chính (đúng thứ tự trang Mẫu website) nằm giữa màn hình lúc đầu, trước có 1 cột mẫu phụ, sau là các mẫu còn lại
const ID_DAU = ['GTLumiSpa', 'BHShantiVeggie', 'BHGlowSkin'];
const ID_CHINH = [
    'LDBacSi1', 'PLBaoNgoc', 'GTVietRoof',
    'LDNoiThat', 'PLHiros', 'LDFashion',
    'GTLauAnVien', 'PLPortaFolio', 'PLQuocDinh',
    'GTHamsura', 'GTDaiKim', 'PLMinhChau',
];
const ANH_TUONG = [
    ...[...ID_DAU, ...ID_CHINH].map((id) => mauGoc.find((m) => m.id === id)).filter(Boolean),
    ...mauGoc.filter((m) => ![...ID_DAU, ...ID_CHINH].includes(m.id) && m.anh?.[0] && m.anh[0] !== '#'),
];
const COT_TUONG = Array.from({ length: Math.ceil(ANH_TUONG.length / 3) }, (_, c) => ANH_TUONG.slice(c * 3, c * 3 + 3));
// Dải chạy vòng: lặp lại các cột 2 lần, chạy hết nửa đầu thì nhảy về đầu (không thấy chỗ nối)
const COT_VONG = [...COT_TUONG, ...COT_TUONG];
const duongDan = (ten, duoi) => `/video/gioi-thieu/${ten}.${duoi}`;

function VideoGioiThieu() {
    const [chon, setChon] = useState(0);
    const khung = useRef(null);
    const video = useRef(null);
    // Chưa bấm Play: ảnh bìa phủ mờ + nút Play to ở giữa; bấm thì mới tải và chạy video
    const [dangPhat, setDangPhat] = useState(false);
    const dang = VIDEO[chon];

    // Đổi video: về lại màn chờ có nút Play
    const doiVideo = (i) => {
        setChon(i);
        setDangPhat(false);
    };
    useEffect(() => {
        if (dangPhat) video.current?.play().catch(() => {});
    }, [dangPhat, chon]);
    // Cuộn qua khỏi khung thì tạm dừng video đang chạy
    useEffect(() => {
        const el = khung.current;
        if (!el || !('IntersectionObserver' in window)) return;
        const quan = new IntersectionObserver(([e]) => !e.isIntersecting && video.current?.pause(), { threshold: 0.1 });
        quan.observe(el);
        return () => quan.disconnect();
    }, []);

    // Dải ảnh mẫu: lúc đầu cuộn sao cho 4 cột mẫu chính (cột 2-5) nằm giữa màn hình
    const dai = useRef(null);
    const keo = useRef(null);
    useEffect(() => {
        const el = dai.current;
        const c1 = el?.children[1], c4 = el?.children[4];
        if (c1 && c4) el.scrollLeft = (c1.offsetLeft + c4.offsetLeft + c4.offsetWidth) / 2 - el.clientWidth / 2;
    }, []);
    // Cuộn trang tới dải ảnh thì các cột lần lượt trượt từ trên xuống hiện ra
    const [hienDai, setHienDai] = useState(false);
    const [xongHien, setXongHien] = useState(false); // hiện xong thì bỏ độ trễ để rê chuột phóng to ngay
    useEffect(() => {
        const el = dai.current;
        if (!el || !('IntersectionObserver' in window)) return setHienDai(true);
        const quan = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setHienDai(true); setTimeout(() => setXongHien(true), 2200); quan.disconnect(); }
        }, { threshold: 0.2 });
        quan.observe(el);
        return () => quan.disconnect();
    }, []);
    // Tự chạy sang trái liên tục (~40px/giây), rê chuột KHÔNG dừng; chỉ tạm dừng lúc đang nắm kéo.
    // Chạy hết 1 vòng (nửa dải) thì lùi lại đúng 1 vòng nên trông như chạy mãi. Người dùng tắt chuyển động thì đứng yên
    useEffect(() => {
        const el = dai.current;
        if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let raf;
        let truoc = performance.now();
        let du = el.scrollLeft;
        const chay = (bayGio) => {
            const dt = Math.min(64, bayGio - truoc);
            truoc = bayGio;
            const n = COT_TUONG.length;
            const vong = el.children[n] ? el.children[n].offsetLeft - el.children[0].offsetLeft : 0;
            if (!keo.current && vong > 0) {
                du += (dt * 40) / 1000;
                if (du >= vong) du -= vong;
                el.scrollLeft = du;
            } else {
                du = el.scrollLeft % (vong || 1);
            }
            raf = requestAnimationFrame(chay);
        };
        raf = requestAnimationFrame(chay);
        return () => cancelAnimationFrame(raf);
    }, []);
    // Chuột: nắm kéo để lướt (điện thoại vuốt sẵn được)
    const batDauKeo = (e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        keo.current = { x: e.clientX, s: dai.current.scrollLeft };
        dai.current.setPointerCapture(e.pointerId);
    };
    const dangKeo = (e) => {
        if (keo.current) dai.current.scrollLeft = keo.current.s - (e.clientX - keo.current.x);
    };
    // Bấm (không kéo, lệch dưới 6px) vào ảnh mẫu → mở trang chi tiết mẫu đó. Chuột đang bị giữ (pointer capture) nên tìm ảnh dưới con trỏ
    const diToi = useNavigate();
    const moMau = (x, y) => {
        const id = document.elementFromPoint(x, y)?.closest('[data-mau]')?.dataset.mau;
        if (id) diToi(`/mau-website/${id}`);
    };
    const thaKeo = (e) => {
        const k = keo.current;
        keo.current = null;
        if (k && e?.type === 'pointerup' && Math.abs(e.clientX - k.x) < 6) moMau(e.clientX, e.clientY);
    };

    return (
        <div ref={khung} data-hien className="relative z-30 mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20">
            {/* Khung nền navy đậm đặc (không trong suốt), cùng tông với nền xanh phía sau, viền ánh xanh ngọc */}
            <div className="rounded-3xl bg-linear-to-b from-[#0e1d4d] to-[#081438] p-4 shadow-2xl shadow-[#020617]/60 ring-1 ring-cyan-300/20 sm:p-5 lg:p-6">
                <div className="mb-5 text-center lg:mb-6">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">Video giới thiệu</p>
                    <h3 className="mt-1.5 text-xl font-black uppercase tracking-tight text-white sm:text-2xl">
                        Xem Website Design <span className="text-cyan-300">hoạt động</span>
                    </h3>
                </div>

                <div className="grid gap-4 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-5">
                    {/* Video lớn (máy tính: danh sách bên phải cao đúng bằng khung video) */}
                    <div className="min-w-0">
                        <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#020b24] shadow-lg shadow-black/30 ring-1 ring-white/10">
                            {/* Video phóng vừa khín khung (cắt bớt mép nếu khác tỉ lệ) */}
                            <video
                                key={dang.ten}
                                ref={video}
                                src={dangPhat ? duongDan(dang.ten, 'mp4') : undefined}
                                poster={duongDan(dang.ten, 'webp')}
                                muted
                                loop
                                playsInline
                                controls={dangPhat}
                                preload="none"
                                className="h-full w-full object-cover object-top"
                                aria-label={dang.tieuDe}
                            />
                            {/* Màn chờ: ảnh bìa mờ tối + nút Play to ở giữa */}
                            {!dangPhat && (
                                <button
                                    type="button"
                                    onClick={() => setDangPhat(true)}
                                    aria-label={`Phát video: ${dang.tieuDe}`}
                                    className="absolute inset-0 flex items-center justify-center bg-[#020b24]/55 backdrop-blur-[3px]"
                                >
                                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-300 text-[#0a1d47] shadow-2xl shadow-cyan-500/50 sm:h-[4.5rem] sm:w-[4.5rem]">
                                        <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 sm:h-8 sm:w-8" fill="currentColor" aria-hidden="true">
                                            <path d="M8 5v14l11-7L8 5Z" />
                                        </svg>
                                    </span>
                                </button>
                            )}
                            <span className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur">
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" aria-hidden="true" />
                                Video {chon + 1}/{VIDEO.length}
                            </span>
                        </div>
                        {/* Điện thoại: tên video ngay dưới khung; máy tính: nằm dưới cả hàng (xem bên dưới) */}
                        <div className="lg:hidden">
                            <p className="mt-4 text-base font-extrabold text-white antialiased">{dang.tieuDe}</p>
                            <p className="mt-0.5 text-sm font-medium text-blue-100 antialiased">{dang.moTa}</p>
                        </div>
                    </div>

                    {/* Danh sách video: máy tính chia 4 hàng đều, tổng chiều cao = khung video */}
                    <div className="relative min-h-0">
                    <ul className="grid gap-2.5 sm:grid-cols-2 lg:absolute lg:inset-0 lg:grid-cols-1 lg:grid-rows-4">
                        {VIDEO.map((v, i) => (
                            <li key={v.ten} className="min-h-0">
                                <button
                                    type="button"
                                    onClick={() => doiVideo(i)}
                                    aria-pressed={i === chon}
                                    className={`flex h-full w-full group items-center gap-3 rounded-xl p-2 text-left transition hover:-translate-y-0.5 ${i === chon ? 'bg-[#1a3275] ring-2 ring-cyan-300 shadow-lg shadow-cyan-500/20' : 'bg-[#14265e] ring-1 ring-white/10 hover:bg-[#1a2f6e]'}`}
                                >
                                    <span className="relative aspect-video w-28 flex-none overflow-hidden rounded-lg bg-[#020b24] lg:h-full lg:w-auto">
                                        <img src={duongDan(v.ten, 'webp')} alt="" className="h-full w-full object-cover object-top" loading="lazy" />
                                        <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                                            {/* Nút phát luôn xanh; rê chuột: phóng to + vòng sóng lan ra */}
                                            <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-cyan-300 text-[#0a1d47] shadow-lg shadow-cyan-500/40 transition-transform duration-300 group-hover:scale-125">
                                                <span className="absolute inset-0 rounded-full bg-cyan-300/60 opacity-0 group-hover:animate-ping group-hover:opacity-100" />
                                                <svg viewBox="0 0 24 24" className="relative ml-0.5 h-4 w-4" fill="currentColor">
                                                    <path d="M8 5v14l11-7L8 5Z" />
                                                </svg>
                                            </span>
                                        </span>
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block text-sm font-bold leading-snug text-white">{v.tieuDe}</span>
                                        <span className="mt-0.5 line-clamp-2 block text-xs text-blue-100/60">{v.moTa}</span>
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>
                    </div>
                </div>
                {/* Máy tính: tên + mô tả video đang xem nằm dưới hàng video */}
                <div className="hidden lg:block">
                    <p className="mt-4 text-base font-extrabold text-white antialiased">{dang.tieuDe}</p>
                    <p className="mt-0.5 text-sm font-medium text-blue-100 antialiased">{dang.moTa}</p>
                </div>
            </div>

                {/* NỘI DUNG MỚI: dải ảnh mẫu tràn 2 mép màn hình (section cha overflow-hidden), nắm kéo / vuốt ngang để lướt */}
                <div className="relative left-1/2 mt-10 w-screen -translate-x-1/2 sm:mt-14 lg:mt-16">
                    <div
                        ref={dai}
                        onPointerDown={batDauKeo}
                        onPointerMove={dangKeo}
                        onPointerUp={thaKeo}
                        onPointerCancel={thaKeo}
                        className="flex cursor-grab select-none gap-2 overflow-x-auto px-2 pb-6 pt-3 active:cursor-grabbing sm:gap-3 sm:pb-8 lg:gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        aria-label="Một số mẫu website, kéo ngang để xem thêm"
                    >
                        {COT_VONG.map((cot, c) => (
                            <div key={c} className={'flex w-[46vw] flex-none flex-col gap-2 sm:w-[260px] sm:gap-3 lg:w-[300px] lg:gap-4 ' + ((c % COT_TUONG.length) % 2 ? 'mt-8 sm:mt-12' : '')}>
                                {cot.map((m, h) => (
                                    <img
                                        key={`${m.id}-${c}`}
                                        data-mau={m.id}
                                        role="link"
                                        tabIndex={0}
                                        title={`Xem mẫu ${m.ten}`}
                                        onClick={(e) => e.nativeEvent.pointerType !== 'mouse' && diToi(`/mau-website/${m.id}`)}
                                        onKeyDown={(e) => e.key === 'Enter' && diToi(`/mau-website/${m.id}`)}
                                        style={hienDai && !xongHien ? { transitionDelay: Math.min(c, 8) * 80 + h * 120 + 'ms' } : undefined}
                                        src={m.anh[0]}
                                        alt={m.ten}
                                        loading="lazy"
                                        draggable={false}
                                        className={'aspect-[16/10] w-full cursor-pointer rounded-lg object-cover object-top shadow-xl shadow-black/50 transition duration-700 ease-out hover:scale-105 hover:duration-300 sm:rounded-xl ' + (hienDai ? 'translate-y-0 opacity-100' : '-translate-y-16 opacity-0')}
                                    />
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
        </div>
    );
}

export default VideoGioiThieu;
