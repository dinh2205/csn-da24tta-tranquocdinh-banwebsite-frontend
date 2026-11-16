import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import Icon from '../../components/chung/Icon';
import { dichVuThem, ICON_HT, videoHuongDan } from '../../data/hoTro';
import HopDatDichVu from './HopDatDichVu';
import TieuDeHoTro from './TieuDeHoTro';
import { useDongBo } from '../../utils/useDongBo';
import { KHOA_YEU_CAU, SU_KIEN_DOI, cuaKhach, daChotGia, daXong, docYeuCau } from '../../utils/yeuCauDichVu';

const NUT_PLAY = 'M7 4.5v15l12-7.5-12-7.5Z';
// Tổng thời lượng các bài hướng dẫn (phút, làm tròn) từ thoiLuong 'mm:ss'
const TONG_PHUT = Math.round(videoHuongDan.reduce((t, v) => { const [p, g] = v.thoiLuong.split(':').map(Number); return t + p * 60 + g; }, 0) / 60);
const O_KHOA ='M7 11V8a5 5 0 0 1 10 0v3M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z';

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
                        <h3 className="mt-4 text-lg font-extrabold text-[#0b1f4d]">
                            Bài {baiChon + 1}: {bai.ten}
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">{bai.moTa}</p>
                    </div>

                    {/* Danh sách bài: bấm để đổi video bên trái */}
                    <ol className="space-y-2.5">
                        {videoHuongDan.map((v, i) => {
                            const dangChon = i === baiChon;
                            return (
                                <li key={v.ten}>
                                    <button
                                        type="button"
                                        onClick={() => setBaiChon(i)}
                                        aria-current={dangChon}
                                        className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left transition ${
                                            dangChon ? 'bg-[#1863ff] text-white shadow-md shadow-blue-600/30' : 'bg-white text-[#0b1f4d] ring-1 ring-slate-200 hover:ring-[#1863ff]/40'
                                        }`}
                                    >
                                        <span
                                            className={`flex h-10 w-10 flex-none items-center justify-center rounded-xl text-sm font-extrabold ${
                                                dangChon ? 'bg-white text-[#1863ff]' : 'bg-[#0b1f4d]/5 text-[#0b1f4d]'
                                            }`}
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
                                        <span className={`flex-none text-xs font-medium ${dangChon ? 'text-blue-100' : 'text-slate-400'}`}>{v.thoiLuong}</span>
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
