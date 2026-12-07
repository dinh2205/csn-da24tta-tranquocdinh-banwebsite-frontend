import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import Icon from '../../components/chung/Icon';
import { dichVuThem, ICON_HT, videoHuongDan } from '../../data/hoTro';
import HopDatDichVu from './HopDatDichVu';
import TieuDeHoTro from './TieuDeHoTro';
import { useDongBo } from '../../utils/useDongBo';
import { doc, ghi } from '../../utils/luuTru';
import { batNhacNen, tatNhacNen } from '../../utils/nhacNenVideo';
import { KHOA_YEU_CAU, SU_KIEN_DOI, cuaKhach, daChotGia, daXong, docYeuCau } from '../../utils/yeuCauDichVu';

const NUT_PLAY = 'M7 4.5v15l12-7.5-12-7.5Z';
// Tổng thời lượng các bài hướng dẫn (phút, làm tròn) từ thoiLuong 'mm:ss'
const TONG_PHUT = Math.round(videoHuongDan.reduce((t, v) => { const [p, g] = v.thoiLuong.split(':').map(Number); return t + p * 60 + g; }, 0) / 60);
const KHOA_NHAC = 'wd-nhac-nen-video'; // nhớ khách đã bật / tắt nhạc nền
const NOT_NHAC = 'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z';
const O_KHOA ='M7 11V8a5 5 0 0 1 10 0v3M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z';

// Biểu tượng thật cho từng bài (SVG có màu, vẽ trong khung 48x48), đặt trong ô vuông trên bìa video
const LOGO_BAI = {
    // 1. File .zip tải về: thư mục vàng có dây kéo
    zip: (
        <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M4 12a4 4 0 0 1 4-4h11l4 5h17a4 4 0 0 1 4 4v19a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z" fill="#f59e0b" />
            <path d="M4 18h40v18a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z" fill="#fbbf24" />
            <path d="M22 13h4v4h-4zM26 17h-4v4h4zM22 21h4v4h-4z" fill="#78350f" />
            <rect x="20.5" y="25" width="7" height="9" rx="2" fill="#78350f" />
            <rect x="22.5" y="28" width="3" height="3.5" rx="1" fill="#fbbf24" />
        </svg>
    ),
    // 2. Đăng nhập quản trị: khiên bảo vệ có ổ khóa
    quanTri: (
        <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M24 4 40 10v12c0 10-6.8 18.5-16 22C14.8 40.5 8 32 8 22V10Z" fill="#7c3aed" />
            <path d="M24 4v40c9.2-3.5 16-12 16-22V10Z" fill="#6d28d9" />
            <rect x="16" y="21" width="16" height="12" rx="2.5" fill="#fff" />
            <path d="M19 21v-3a5 5 0 0 1 10 0v3" fill="none" stroke="#fff" strokeWidth="3" />
            <circle cx="24" cy="26.5" r="2" fill="#7c3aed" />
        </svg>
    ),
    // 3. Chế độ chỉnh sửa: bút chì cam (giống nút Sửa màu cam trong mẫu)
    sua: (
        <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="m30.5 7.5 10 10L18 40H8V30Z" fill="#f97316" />
            <path d="m30.5 7.5 5-5a3 3 0 0 1 4.2 0l5.8 5.8a3 3 0 0 1 0 4.2l-5 5Z" fill="#fb7185" />
            <path d="M8 30v10h10Z" fill="#fde68a" />
            <path d="M8 36v4h4Z" fill="#1f2937" />
            <path d="m27 11 10 10" stroke="#ea580c" strokeWidth="2" />
        </svg>
    ),
    // 4. Thay chữ & hình ảnh: bức ảnh mặt trời, núi
    anh: (
        <svg viewBox="0 0 48 48" aria-hidden="true">
            <rect x="4" y="8" width="40" height="32" rx="5" fill="#0ea5e9" />
            <circle cx="33" cy="17" r="4" fill="#fde047" />
            <path d="m4 34 12-13 9 10 5-5 14 12v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z" fill="#22c55e" />
            <path d="m4 34 12-13 9 10-11 9H9a5 5 0 0 1-5-5Z" fill="#15803d" />
        </svg>
    ),
    // 5. Sao lưu & khôi phục: đám mây có mũi tên lên
    saoLuu: (
        <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M14 38a10 10 0 0 1-1.4-19.9A13 13 0 0 1 37.6 16 9 9 0 0 1 36 38Z" fill="#ec4899" />
            <path d="M24 34V22m-6 5 6-6 6 6" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    // 6. Logo Vercel: tam giác đen
    vercel: (
        <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M24 7 44 41H4Z" fill="#000" />
        </svg>
    ),
};

// Màu riêng cho từng bài (bìa video và ô số bài trong danh sách): tu → den là dải màu nền; logo: biểu tượng trong LOGO_BAI
const MAU_BAI = [
    { tu: '#3b82f6', den: '#1e3a8a', logo: 'zip' },
    { tu: '#8b5cf6', den: '#4c1d95', logo: 'quanTri' },
    { tu: '#f59e0b', den: '#c2410c', logo: 'sua' },
    { tu: '#10b981', den: '#115e59', logo: 'anh' },
    { tu: '#ec4899', den: '#9f1239', logo: 'saoLuu' },
    { tu: '#06b6d4', den: '#1e40af', logo: 'vercel' },
];
const mauBai = (i) => MAU_BAI[i % MAU_BAI.length];
const hai = (n) => String(n).padStart(2, '0');

// Màn hình tiêu đề (bìa) trước khi phát: nền dải màu riêng của bài, số bài to mờ phía sau, icon, tên bài, thời lượng, nút play lớn.
// Bấm vào đâu trên bìa cũng phát video
function BiaVideo({ so, tong, bai, onPhat }) {
    const m = mauBai(so - 1);
    return (
        <button
            type="button"
            onClick={onPhat}
            aria-label={`Phát bài ${so}: ${bai.ten}`}
            className="group absolute inset-0 overflow-hidden text-left text-white"
            style={{ background: `linear-gradient(135deg, ${m.tu} 0%, ${m.den} 100%)` }}
        >
            {/* Họa tiết: chấm lưới, 2 vầng sáng, số bài cỡ lớn mờ */}
            <span className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]" aria-hidden="true" />
            <span className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-white/20 blur-3xl" aria-hidden="true" />
            <span className="pointer-events-none absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-black/25 blur-3xl" aria-hidden="true" />
            <span className="pointer-events-none absolute -bottom-[0.18em] right-[3%] select-none font-black leading-none text-white/10 text-[clamp(7rem,24vw,20rem)]" aria-hidden="true">
                {hai(so)}
            </span>

            <span className="relative flex h-full flex-col justify-between p-[5%]">
                {/* Trên: nhãn bài */}
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[clamp(0.6rem,1.1vw,0.8rem)] font-bold uppercase tracking-[0.15em] ring-1 ring-white/30 backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    Bài {hai(so)} / {hai(tong)} · Video hướng dẫn
                </span>

                {/* Giữa: icon + tên bài */}
                <span className="flex max-w-[72%] items-center gap-[4%]">
                    <span className="flex aspect-square w-[clamp(2.75rem,7vw,5rem)] flex-none items-center justify-center rounded-2xl bg-white shadow-xl [&>svg]:h-[62%] [&>svg]:w-[62%]">
                        {LOGO_BAI[m.logo]}
                    </span>
                    <span className="text-[clamp(1.05rem,2.9vw,2.4rem)] font-extrabold leading-tight drop-shadow-md">{bai.ten}</span>
                </span>

                {/* Dưới: thời lượng + thương hiệu */}
                <span className="flex items-center gap-3 text-[clamp(0.65rem,1.2vw,0.9rem)] font-semibold">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/25 px-3 py-1">
                        <Icon d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2" className="h-[1.1em] w-[1.1em]" />
                        {bai.thoiLuong}
                    </span>
                    <span className="text-white/75">Website Design</span>
                </span>
            </span>

            {/* Nút play lớn bên phải, có vòng sóng lan ra */}
            <span className="absolute right-[9%] top-1/2 flex -translate-y-1/2 items-center justify-center">
                <span className="absolute h-full w-full animate-ping rounded-full bg-white/30" aria-hidden="true" />
                <span className="relative flex aspect-square w-[clamp(3.25rem,8vw,6rem)] items-center justify-center rounded-full bg-white shadow-2xl transition duration-300 group-hover:scale-110" style={{ color: m.tu }}>
                    <svg viewBox="0 0 24 24" className="ml-[8%] h-[40%] w-[40%] fill-current" aria-hidden="true">
                        <path d={NUT_PLAY} />
                    </svg>
                </span>
            </span>
        </button>
    );
}

// 3. HỖ TRỢ SAU KHI MUA:
//  - Video hướng dẫn miễn phí đi kèm mọi mẫu: trái là khung video, phải là danh sách bài 1-6, bấm bài nào thì khung phát bài đó.
//    Chỉ tài khoản đã mua ít nhất 1 mẫu (hoặc admin) mới xem được; còn lại khung video bị khóa, mời đăng nhập / mua mẫu
//  - Dịch vụ làm thêm: không tự làm được thì đặt đội ngũ làm giúp (giá khởi điểm, bấm mở hộp đặt dịch vụ, theo dõi ở Tài khoản → Yêu cầu dịch vụ)
function DichVuHoTro() {
    const [baiChon, setBaiChon] = useState(0);
    const [dvDangDat, setDvDangDat] = useState(null); // dịch vụ đang mở hộp đặt
    const bai = videoHuongDan[baiChon];
    const { user, laAdmin } = useTaiKhoan();
    const { donCuaToi } = useDonHang();
    const duocXem = laAdmin || donCuaToi.length > 0;
    // Nhạc nền êm dịu: chỉ phát khi video (file mp4) đang chạy, tạm dừng / hết bài / rời trang thì nhỏ dần rồi tắt
    const [nhacBat, setNhacBat] = useState(() => doc(KHOA_NHAC, true));
    const [dangPhat, setDangPhat] = useState(false);
    useEffect(() => {
        if (nhacBat && dangPhat) batNhacNen();
        else tatNhacNen();
    }, [nhacBat, dangPhat]);
    useEffect(() => tatNhacNen, []);
    const doiNhac = () => {
        setNhacBat((b) => {
            ghi(KHOA_NHAC, !b);
            return !b;
        });
    };
    // Đã bấm bìa: ẩn màn hình tiêu đề, hiện video và tự phát. Đổi bài thì hiện lại bìa của bài mới
    const [daMoBia, setDaMoBia] = useState(false);
    const chonBai = (i) => {
        setDangPhat(false);
        setDaMoBia(false);
        setBaiChon(i);
    };
    // Yêu cầu chưa xong của khách theo từng dịch vụ: hiện nhãn trạng thái ngay trên thẻ dịch vụ đó
    const [dsYeuCau, setDsYeuCau] = useState(docYeuCau);
    useDongBo(KHOA_YEU_CAU, SU_KIEN_DOI, () => setDsYeuCau(docYeuCau()));
    const dangDat = (tenDV) => (user ? dsYeuCau.find((y) => cuaKhach(y, user.email) && !daXong(y) && y.dichVu === tenDV) : null);

    return (
        <>
            {/* 3.1 VIDEO HƯỚNG DẪN MIỄN PHÍ (id để nút "Video hướng dẫn" ở Lịch sử mua hàng cuộn tới) */}
            <section id="video-huong-dan" className="mt-8 scroll-mt-menu-ho sm:mt-10 rounded-3xl bg-[#f5f7fb] p-5 sm:p-8 lg:p-10">
                <TieuDeHoTro
                    iconDac={NUT_PLAY}
                    nhan="Miễn phí khi mua mẫu"
                    truoc="Video hướng dẫn"
                    nhanManh="tự đổi nội dung"
                    moTa={`${videoHuongDan.length} bài, khoảng ${TONG_PHUT} phút: xem từng bước cách đổi chữ, hình ảnh và đưa website lên mạng.`}
                />

                <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
                    {/* Khung video bài đang chọn */}
                    <div>
                        <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#0b1f4d] shadow-lg shadow-blue-950/20">
                            {!duocXem ? (
                                // Chưa mua mẫu: khóa video
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0b1f4d] p-6 text-center text-white">
                                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/25" aria-hidden="true">
                                        <Icon d={O_KHOA} className="h-7 w-7 text-white" />
                                    </span>
                                    <p className="mt-4 text-xl font-extrabold sm:text-2xl">Video dành cho khách đã mua mẫu</p>
                                    <p className="mt-2 max-w-md text-sm text-blue-100/80">
                                        {user ? 'Mua bất kỳ mẫu website nào để mở khóa toàn bộ video hướng dẫn.' : 'Đăng nhập tài khoản đã mua mẫu để xem video hướng dẫn.'}
                                    </p>
                                    <div className="mt-5 flex flex-wrap justify-center gap-3">
                                        {!user && (
                                            <Link
                                                to="/dang-nhap"
                                                state={{ from: '/ho-tro#video-huong-dan', thongBao: 'Đăng nhập tài khoản đã mua mẫu để xem video hướng dẫn.' }}
                                                className="rounded-xl bg-[#1863ff] px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-[#0f52e0]"
                                            >
                                                Đăng nhập
                                            </Link>
                                        )}
                                        <Link
                                            to="/mau-website"
                                            className={`rounded-xl px-5 py-2.5 text-sm font-bold transition ${user ? 'bg-[#1863ff] text-white shadow-md hover:bg-[#0f52e0]' : 'border border-white/40 text-white hover:bg-white/10'}`}
                                        >
                                            Xem mẫu website
                                        </Link>
                                    </div>
                                </div>
                            ) : bai.video && !daMoBia ? (
                                <BiaVideo so={baiChon + 1} tong={videoHuongDan.length} bai={bai} onPhat={() => setDaMoBia(true)} />
                            ) : bai.video ? (
                                <video
                                    autoPlay
                                    key={bai.video}
                                    src={bai.video}
                                    title={bai.ten}
                                    controls
                                    playsInline
                                    preload="metadata"
                                    onPlay={(e) => {
                                        e.currentTarget.volume = 1; // giọng nói to rõ, nhạc nền chỉ ~10%
                                        setDangPhat(true);
                                    }}
                                    // Còn 3 giây là hết video: nhạc nền giảm dần trước; tua lại thì nhạc tăng dần lại
                                    onTimeUpdate={(e) => {
                                        const v = e.currentTarget;
                                        setDangPhat(!v.paused && !(v.duration - v.currentTime <= 3));
                                    }}
                                    onPause={() => setDangPhat(false)}
                                    onEnded={() => setDangPhat(false)}
                                    className="absolute inset-0 h-full w-full bg-black object-contain"
                                />
                            ) : bai.youtube ? (
                                <iframe
                                    key={bai.youtube}
                                    src={`https://www.youtube-nocookie.com/embed/${bai.youtube}?rel=0`}
                                    title={bai.ten}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className="absolute inset-0 h-full w-full"
                                />
                            ) : (
                                // Chưa gắn video: màn hình chờ cùng tông xanh
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0b1f4d] p-6 text-center text-white">
                                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 shadow-xl" aria-hidden="true">
                                        <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-[#1863ff]">
                                            <path d={NUT_PLAY} />
                                        </svg>
                                    </span>
                                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-blue-200">Bài {baiChon + 1} · {bai.thoiLuong}</p>
                                    <p className="mt-1 text-xl font-extrabold sm:text-2xl">{bai.ten}</p>
                                    <p className="mt-2 text-sm text-blue-100/80">Video đang được cập nhật</p>
                                </div>
                            )}
                        </div>
                        <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
                            <h3 className="text-lg font-extrabold text-[#0b1f4d]">
                                Bài {baiChon + 1}: {bai.ten}
                            </h3>
                            {/* Bật / tắt nhạc nền (chỉ với video quay sẵn) */}
                            {duocXem && bai.video && (
                                <button
                                    type="button"
                                    onClick={doiNhac}
                                    aria-pressed={nhacBat}
                                    className={`inline-flex flex-none items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                                        nhacBat ? 'bg-[#1863ff]/10 text-[#1863ff] hover:bg-[#1863ff]/15' : 'bg-slate-200/70 text-slate-500 hover:bg-slate-200'
                                    }`}
                                >
                                    <Icon d={NOT_NHAC} className={`h-4 w-4 ${nhacBat && dangPhat ? 'animate-pulse' : ''}`} />
                                    Nhạc nền êm dịu: {nhacBat ? 'Bật' : 'Tắt'}
                                </button>
                            )}
                        </div>
                        <p className="mt-1 text-sm text-slate-500">{bai.moTa}</p>
                    </div>

                    {/* Danh sách bài: bấm để đổi video bên trái */}
                    <ol className="space-y-2.5">
                        {videoHuongDan.map((v, i) => {
                            const dangChon = i === baiChon;
                            const m = mauBai(i);
                            return (
                                <li key={v.ten}>
                                    <button
                                        type="button"
                                        onClick={() => chonBai(i)}
                                        aria-current={dangChon}
                                        className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left transition ${
                                            dangChon ? 'text-white shadow-md' : 'bg-white text-[#0b1f4d] ring-1 ring-slate-200 hover:-translate-y-0.5 hover:shadow-sm'
                                        }`}
                                        style={dangChon ? { background: `linear-gradient(135deg, ${m.tu}, ${m.den})`, boxShadow: `0 6px 16px -4px ${m.tu}80` } : undefined}
                                    >
                                        <span
                                            className={`flex h-10 w-10 flex-none items-center justify-center rounded-xl text-sm font-extrabold ${dangChon ? 'bg-white' : ''}`}
                                            style={dangChon ? { color: m.tu } : { background: `${m.tu}1f`, color: m.den }}
                                        >
                                            {/* Chưa mua: ổ khóa; đang chọn: nút play; còn lại: số bài */}
                                            {!duocXem ? (
                                                <Icon d={O_KHOA} className="h-4 w-4" />
                                            ) : dangChon ? (
                                                <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true">
                                                    <path d={NUT_PLAY} />
                                                </svg>
                                            ) : (
                                                i + 1
                                            )}
                                        </span>
                                        <span className="min-w-0 flex-1 text-sm font-semibold leading-snug">{v.ten}</span>
                                        <span className={`flex-none text-xs font-medium ${dangChon ? 'text-white/80' : 'text-slate-400'}`}>{v.thoiLuong}</span>
                                    </button>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </section>

            {/* 3.2 DỊCH VỤ LÀM THÊM */}
            <section id="dich-vu" className="mt-16 scroll-mt-menu-ho sm:mt-20">
                <TieuDeHoTro
                    giua
                    icon="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5Z"
                    nhan="Dịch vụ làm thêm"
                    truoc="Không có thời gian? Để chúng tôi"
                    nhanManh="làm giúp"
                    moTa="Chọn dịch vụ, gửi yêu cầu và theo dõi tiến độ ở Tài khoản → Yêu cầu dịch vụ."
                />

                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {/* Mỗi thẻ: ảnh nền vòng tròn phẳng tông tươi (assets/ho-tro/nen-*.svg), chữ trắng đậm, nút trắng chữ cùng màu thẻ */}
                    {dichVuThem.map((d) => {
                        const yc = dangDat(d.ten);
                        return (
                        <article
                            key={d.ten}
                            className="group relative flex flex-col overflow-hidden rounded-2xl p-6 text-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                        >
                            <img src={d.nen} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
                            {/* Phủ tối rất nhẹ phía dưới để giá + nút luôn rõ */}
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/15" aria-hidden="true" />

                            {/* Đã đặt dịch vụ này và chưa xong: nhãn mã yêu cầu + trạng thái ở góc thẻ */}
                            {yc && (
                                <span className="absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-800 shadow-lg shadow-black/20">
                                    <span className={`h-2 w-2 animate-pulse rounded-full ${daChotGia(yc) ? 'bg-amber-500' : 'bg-blue-500'}`} aria-hidden="true" />
                                    {yc.ma} · {daChotGia(yc) ? 'Đang xử lý' : 'Chờ chốt giá'}
                                </span>
                            )}
                            <div className="relative flex flex-1 flex-col">
                                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-lg shadow-black/15 ${d.chuNut}`}>
                                    <Icon d={d.icon} className="h-6 w-6" strokeWidth={1.8} />
                                </span>
                                <h3 className="mt-4 text-xl font-black tracking-tight [text-shadow:0_1px_2px_rgb(0_0_0/0.25)]">{d.ten}</h3>
                                <p className="mt-1.5 flex-1 text-sm font-medium leading-relaxed text-white/95 [text-shadow:0_1px_2px_rgb(0_0_0/0.2)]">{d.moTa}</p>
                                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/30 pt-4">
                                    <p className="text-sm font-medium text-white/90">
                                        Từ <span className="text-xl font-black text-white">{d.gia}</span>
                                    </p>
                                    {/* Mở hộp đặt dịch vụ (HopDatDichVu.jsx), dịch vụ chọn sẵn */}
                                    <button
                                        type="button"
                                        onClick={() => setDvDangDat(d)}
                                        className={`inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-sm font-bold shadow-sm transition hover:bg-white/90 active:scale-95 ${d.chuNut}`}
                                    >
                                        {yc ? 'Xem yêu cầu' : 'Đặt dịch vụ'}
                                        <Icon d={ICON_HT.muiTen} />
                                    </button>
                                </div>
                            </div>
                        </article>
                        );
                    })}
                </div>
                {dvDangDat && <HopDatDichVu dichVu={dvDangDat} onDong={() => setDvDangDat(null)} />}
            </section>
        </>
    );
}

export default DichVuHoTro;
