import LoiChao from './LoiChao';
import HinhThanh from './HinhThanh';
import SoLieu from './SoLieu';
import SuMenh from './SuMenh';
import ChungToiLaAi from './ChungToiLaAi';
import DoiTac from './DoiTac';
import BatDau from './BatDau';
import HuongDanMua from './HuongDanMua';
import HoiDapNhanh from './HoiDapNhanh';
import { useHienKhiCuon } from '../../utils/hooks/useHienKhiCuon';

function GioiThieu() {
    useHienKhiCuon();
    return (
        <div>
            <LoiChao />
            <HinhThanh />
            <SoLieu />
            <SuMenh />
            <ChungToiLaAi />
            <HuongDanMua />
            <HoiDapNhanh />
            <DoiTac />
            <BatDau />
        </div>
    );
}

export default GioiThieu;
