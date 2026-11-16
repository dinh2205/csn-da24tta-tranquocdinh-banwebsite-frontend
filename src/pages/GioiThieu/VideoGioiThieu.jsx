import { useEffect, useRef, useState } from 'react';

// Khung VIDEO GIỚI THIỆU nằm trong nền xanh đậm của phần "Chúng tôi là ai?" (ChungToiLaAi.jsx).
// Trái: video lớn đang chọn (bấm nút Play mới tải và chạy; cuộn qua thì dừng). Phải: danh sách video để đổi.
// Video quay màn hình thật của web: public/video/gioi-thieu/<ten>.mp4 (đã nén, không tiếng), ảnh bìa <ten>.webp
const VIDEO = [
    { ten: 'gioi-thieu-web', tieuDe: 'Giới thiệu Website Design', moTa: 'Trang chủ, ưu đãi, đăng nhập và trang tài khoản' },
    { ten: 'loc-mau', tieuDe: 'Tìm mẫu trong kho', moTa: 'Lọc mẫu theo danh mục, màu sắc, ưu đãi' },
    { ten: 'ho-tro', tieuDe: 'Trang Hỗ trợ có gì?', moTa: 'Video hướng dẫn, dịch vụ chỉnh sửa, câu hỏi thường gặp, chat' },
    { ten: 'mua-hang', tieuDe: 'Mua mẫu và thanh toán', moTa: 'Thêm vào giỏ, điền thông tin, quét mã QR thanh toán' },
];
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

    return (
        <div ref={khung} data-hien className="relative z-30 mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20">
            <div className="rounded-3xl bg-white/6 p-4 ring-1 ring-white/15 backdrop-blur-md sm:p-5 lg:p-6">
                <div className="mb-5 text-center lg:mb-6">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">Video giới thiệu</p>
                    <h3 className="mt-1.5 text-xl font-black uppercase tracking-tight text-white sm:text-2xl">
                        Xem Website Design <span className="text-cyan-300">hoạt động</span>
                    </h3>
                </div>

                <div className="grid gap-4 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-5">
                    {/* Video lớn (máy tính: danh sách bên phải cao đúng bằng khung video) */}
                    <div className="min-w-0">
                        <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#020b24] shadow-2xl shadow-black/40 ring-1 ring-white/10">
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
                            <p className="mt-3 text-base font-extrabold text-white">{dang.tieuDe}</p>
                            <p className="text-sm text-blue-100/70">{dang.moTa}</p>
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
                                    className={`flex h-full w-full group items-center gap-3 rounded-xl p-2 text-left transition hover:-translate-y-0.5 ${i === chon ? 'bg-white/15 ring-2 ring-cyan-300' : 'bg-white/5 ring-1 ring-white/10 hover:bg-white/10'}`}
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
                    <p className="mt-3 text-base font-extrabold text-white">{dang.tieuDe}</p>
                    <p className="text-sm text-blue-100/70">{dang.moTa}</p>
                </div>
            </div>
        </div>
    );
}

export default VideoGioiThieu;
