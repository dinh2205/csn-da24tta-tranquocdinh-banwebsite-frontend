import banner from '../../assets/ho-tro/banner.webp';
import CauHoiThuongGap from './CauHoiThuongGap';
import DichVuHoTro from './DichVuHoTro';
import MeoHay from './MeoHay';
import DaiKhuyenMai from './DaiKhuyenMai';
import { moChat } from '../../utils/phieuHoTro';
import DoiTac from '../GioiThieu/DoiTac';
import { useHienKhiCuon } from '../../utils/useHienKhiCuon';

// Trang HỖ TRỢ (/ho-tro): banner, video hướng dẫn + dịch vụ làm thêm, góc mẹo hay, câu hỏi thường gặp, đối tác đồng hành.
// Liên hệ: khung chat góc dưới phải (components/chung/KhungChat.jsx), nút trên banner mở khung chat
function HoTro() {
    // Hiệu ứng hiện dần cho khung Đối tác (data-hien)
    useHienKhiCuon();
    const toiKhungChat = (e) => {
        e.preventDefault();
        moChat();
    };

    return (
        // Nền trắng, tiêu đề chữ đậm; các khối nội dung giữ khung riêng
        <div className="overflow-x-clip bg-white">
            {/* 1. BANNER (chữ có sẵn trong ảnh); nút đặt dưới dòng tiêu đề, vị trí theo % ảnh, cỡ theo chiều rộng màn hình */}
            <div className="relative">
                <img src={banner} alt="Hỗ trợ tận tâm, đồng hành cùng bạn" className="block h-auto w-full" />
                <a
                    href="#lien-he"
                    onClick={toiKhungChat}
                    className="absolute left-[7%] top-[68%] inline-flex items-center gap-[0.6em] whitespace-nowrap rounded-full bg-cyan-400 px-[1.7em] py-[0.7em] text-[clamp(0.625rem,1.5vw,1.375rem)] font-bold leading-none text-blue-950 shadow-lg shadow-cyan-500/30 transition hover:bg-cyan-300 active:scale-95"
                >
                    Gửi yêu cầu hỗ trợ
                    <svg viewBox="0 0 24 24" className="h-[1.1em] w-[1.1em]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                </a>
            </div>

            <div className="mx-auto max-w-trang px-4 pb-16 sm:px-6 sm:pb-20">
                {/* 2. VIDEO HƯỚNG DẪN + DỊCH VỤ LÀM THÊM */}
                <DichVuHoTro />

                {/* Dải khuyến mãi tông xanh, tràn sát 2 mép màn hình */}
                <DaiKhuyenMai />

                {/* GÓC MẸO HAY: video mẹo thiết kế, thêm video ở meoHay (data/hoTro.js) */}
                <MeoHay />

                {/* 3. CÂU HỎI THƯỜNG GẶP */}
                <CauHoiThuongGap />
            </div>

            {/* 4. ĐỐI TÁC ĐỒNG HÀNH: dùng chung khung với trang Giới thiệu (GioiThieu/DoiTac.jsx), tràn hết bề ngang */}
            <DoiTac />

        </div>
    );
}

export default HoTro;
