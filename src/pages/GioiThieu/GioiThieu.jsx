import LoiChao from './LoiChao';
import HinhThanh from './HinhThanh';
import SoLieu from './SoLieu';
import SuMenh from './SuMenh';
import ChungToiLaAi from './ChungToiLaAi';
import BanDo from './BanDo';
import DoiTac from './DoiTac';
import BatDau from './BatDau';
import { useHienKhiCuon } from '../../utils/useHienKhiCuon';

// Trang Giới thiệu: mỗi phần 1 file, dữ liệu ở data/gioiThieu.js
// Thứ tự: Hình thành và phát triển → Khung số liệu → Sứ mệnh & ước mơ → Chúng tôi là ai → Văn phòng → Đối tác đồng hành → Bắt đầu
// Bảng 3 tông màu phần đầu trang: xanh dương #2563EB · xanh nhạt #93C5FD / #F0F9FF · xanh than #1E293B
// (Không còn dùng: DauTrang.jsx đầu trang cũ nền navy; BannerGioiThieu.jsx banner hải đăng cũ;
//  LyDo.jsx "Vì sao chọn Website Design?" và QuyTrinh.jsx "Quy trình mua mẫu" đã bỏ khỏi trang)
// Hiệu ứng hiện dần khi cuộn: các phần tử có data-hien trong trang (xem utils/useHienKhiCuon.js)
function GioiThieu() {
    useHienKhiCuon();
    return (
        <div>
            {/* Đầu trang: khung poster lời chào */}
            <LoiChao />
            <HinhThanh />
            <SoLieu />
            <SuMenh />
            <ChungToiLaAi />
            <BanDo />
            <DoiTac />
            <BatDau />
        </div>
    );
}

export default GioiThieu;
