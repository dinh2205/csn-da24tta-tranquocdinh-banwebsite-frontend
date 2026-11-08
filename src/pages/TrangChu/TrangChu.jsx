import BannerTrangChu from './BannerTrangChu';
import BoSuuTapMoi from './BoSuuTapMoi';
import DaiTuVan from './DaiTuVan';
import DanhMucChinh from './DanhMucChinh';
import FlashSale from './FlashSale';
import KhoiBanChay from './KhoiBanChay';
import KhuyenMai from './KhuyenMai';
import MauNoiBat from './MauNoiBat';
import UuDaiNhanh from './UuDaiNhanh';

// Trang chủ: mỗi phần 1 file, dữ liệu ở data/trangChu.js
function TrangChu() {
    return (
        // Nền xám xanh rất nhạt cho cả trang chủ (Khuyến mãi, Mẫu nổi bật và dải tư vấn có màu nền riêng)
        <div className="bg-[#f5f6fa]">
            {/* Slider 2/3 bên trái (giữ nguyên tỉ lệ ảnh) + 3 dải ưu đãi 1/3 bên phải, cao bằng slider */}
            {/* Khung cha: sát thanh menu và sát hai mép màn hình, nền xanh navy */}
            <div className="bg-[#0b1f4d]">
                <div className="mx-auto grid max-w-trang gap-3 p-3 sm:p-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                    <BannerTrangChu />
                    <UuDaiNhanh />
                </div>
            </div>
            <KhuyenMai />
            <DanhMucChinh />
            <FlashSale />
            <KhoiBanChay />
            <MauNoiBat />
            <BoSuuTapMoi />
            <DaiTuVan />
        </div>
    );
}

export default TrangChu;
