import banner from '../../assets/ho-tro/banner.webp';
import CauHoiThuongGap from './CauHoiThuongGap';
import DichVuHoTro from './DichVuHoTro';
import MeoHay from './MeoHay';
import DaiKhuyenMai from './DaiKhuyenMai';
import DoiTac from '../GioiThieu/DoiTac';
import { useHienKhiCuon } from '../../utils/useHienKhiCuon';

// Trang HỖ TRỢ (/ho-tro): banner, video hướng dẫn + dịch vụ làm thêm, góc mẹo hay, câu hỏi thường gặp, đối tác đồng hành.
// Liên hệ: khung chat góc dưới phải (components/chung/KhungChat.jsx)
function HoTro() {
    // Hiệu ứng hiện dần cho khung Đối tác (data-hien)
    useHienKhiCuon();

    return (
        // Nền trắng, tiêu đề chữ đậm; các khối nội dung giữ khung riêng
        <div className="overflow-x-clip bg-white">
            {/* 1. BANNER (chữ có sẵn trong ảnh); nút đặt dưới dòng tiêu đề, vị trí theo % ảnh, cỡ theo chiều rộng màn hình */}
            <div className="relative">
                <img src={banner} alt="Hỗ trợ tận tâm, đồng hành cùng bạn" className="block h-auto w-full" />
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
