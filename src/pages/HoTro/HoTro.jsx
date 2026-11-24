import banner from '../../assets/ho-tro/banner.webp';
import CauHoiThuongGap from './CauHoiThuongGap';
import DichVuHoTro from './DichVuHoTro';
import GocMeoVideo from '../TrangChu/GocMeoVideo';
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

            </div>

            {/* GÓC MẸO LÀM WEB: poster video mẹo tràn 2 mép màn hình, thêm video ở meoHay (data/hoTro.js) */}
            <GocMeoVideo id="meo-hay" nutXemTatCa={false} chonChuDe />

            <div className="mx-auto max-w-trang px-4 pb-16 sm:px-6 sm:pb-20">
                {/* 3. CÂU HỎI THƯỜNG GẶP */}
                <CauHoiThuongGap />
            </div>

            {/* 4. ĐỐI TÁC ĐỒNG HÀNH: dùng chung khung với trang Giới thiệu (GioiThieu/DoiTac.jsx), tràn hết bề ngang */}
            <DoiTac />

        </div>
    );
}

export default HoTro;
