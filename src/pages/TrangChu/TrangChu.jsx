import { useState } from 'react';
import BannerTrangChu from './BannerTrangChu';
import BoSuuTapMoi from './BoSuuTapMoi';
import DaiTuVan from './DaiTuVan';
import DanhMucChinh from './DanhMucChinh';
import FlashSale from './FlashSale';
import KhamPhaLinhVuc from './KhamPhaLinhVuc';
import KhoiBanChay from './KhoiBanChay';
import KhuyenMai from './KhuyenMai';
import MauNoiBat from './MauNoiBat';
import UuDaiNhanh from './UuDaiNhanh';

// Trang chủ: mỗi phần 1 file, dữ liệu ở data/trangChu.js
function TrangChu() {
    // Tab đang mở ở khung sự kiện: mới vào trang hiện Black Friday trước; bấm banner ưu đãi bên phải cũng đổi được
    const [suKien, setSuKien] = useState('black-friday');

    return (
        // Nền navy #0f1b45 cho cả trang chủ (Khuyến mãi, Flash Sale, Mẫu bán chạy, Mẫu nổi bật và dải tư vấn có màu nền riêng)
        <div className="bg-[#0f1b45]">
            {/* Slider bên trái (giữ nguyên tỉ lệ ảnh) + 3 dải ưu đãi bên phải. Tỉ lệ 2.41 : 1 để cột phải cao bằng slider mà 3 ảnh gần như không bị cắt */}
            {/* Khung cha: sát thanh menu và sát hai mép màn hình, nền xanh navy */}
            <div className="bg-[#0f1b45]">
                <div className="mx-auto grid max-w-trang gap-4 px-trang py-5 sm:py-7 lg:gap-5 lg:grid-cols-[minmax(0,2.41fr)_minmax(0,1fr)]">
                    <BannerTrangChu />
                    <UuDaiNhanh onChonSuKien={setSuKien} />
                </div>
            </div>
            <KhuyenMai chon={suKien} onChon={setSuKien} />
            <DanhMucChinh />
            <KhamPhaLinhVuc />
            <FlashSale />
            <KhoiBanChay />
            <MauNoiBat />
            <BoSuuTapMoi />
            <DaiTuVan />
        </div>
    );
}

export default TrangChu;
