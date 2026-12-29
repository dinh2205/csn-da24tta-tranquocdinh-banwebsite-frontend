import banner from '../../assets/ho-tro/banner-nen.avif';
import CauHoiThuongGap from './CauHoiThuongGap';
import DichVuHoTro from './DichVuHoTro';
import GocMeoVideo from '../TrangChu/GocMeoVideo';
import DaiKhuyenMai from './DaiKhuyenMai';
import DoiTac from '../GioiThieu/DoiTac';
import { TIEU_DE } from '../../data/kieuChuBanner';
import { useHienKhiCuon } from '../../utils/hooks/useHienKhiCuon';

function HoTro() {
    useHienKhiCuon();

    return (
        <div className="overflow-x-clip bg-white">
            <div className="@container relative">
                <img src={banner} alt="Nhân viên tư vấn đang hỗ trợ khách hàng" width={2560} height={801} className="block h-auto w-full" />
                <h1 className={`absolute left-[7.4%] top-[27%] text-white ${TIEU_DE}`}>
                    <span className="block">Hỗ trợ tận tâm</span>
                    <span className="block text-[#b5f3ff]">
                        Đồng hành cùng <span className="text-[#3df5ff]">bạn</span>
                    </span>
                </h1>
            </div>

            <div className="mx-auto max-w-trang px-4 pb-16 sm:px-6 sm:pb-20">
                <DichVuHoTro />

                <DaiKhuyenMai />

            </div>

            <GocMeoVideo id="meo-hay" nutXemTatCa={false} chonChuDe />

            <div className="mx-auto max-w-trang px-4 pb-16 sm:px-6 sm:pb-20">
                <CauHoiThuongGap />
            </div>

            <DoiTac />

        </div>
    );
}

export default HoTro;
