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

function TrangChu() {
    const [suKien, setSuKien] = useState('black-friday');

    return (
        <div className="bg-[#0f1b45]">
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
