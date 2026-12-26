import banner from '../../assets/ho-tro/banner.avif';
import CauHoiThuongGap from './CauHoiThuongGap';
import DichVuHoTro from './DichVuHoTro';
import GocMeoVideo from '../TrangChu/GocMeoVideo';
import DaiKhuyenMai from './DaiKhuyenMai';
import DoiTac from '../GioiThieu/DoiTac';
import { useHienKhiCuon } from '../../utils/hooks/useHienKhiCuon';

function HoTro() {
    useHienKhiCuon();

    return (
        <div className="overflow-x-clip bg-white">
            <div className="relative">
                <img src={banner} alt="Hỗ trợ tận tâm, đồng hành cùng bạn" className="block h-auto w-full" />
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
