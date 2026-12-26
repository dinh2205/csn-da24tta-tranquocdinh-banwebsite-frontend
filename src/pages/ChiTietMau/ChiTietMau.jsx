import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import Icon from '../../components/chung/Icon';
import { timMau } from '../../data/mau/mauWeb';
import { useDonHang } from '../../context/DonHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import KhungXemTruoc from './KhungXemTruoc';
import CacTrangMau from './CacTrangMau';
import MoTaMau from './MoTaMau';
import DanhGiaKhachHang from './DanhGiaKhachHang';
import ThongTinMua from './ThongTinMua';
import CacTrangDungSan from './CacTrangDungSan';
import KhoMauCuoi from './KhoMauCuoi';
import ThanhMuaDienThoai from './ThanhMuaDienThoai';
import MauLienQuan from './MauLienQuan';
import { docDanhSach } from '../MauWeb/nhoDanhSach';
import { ghiLuotXem } from '../../utils/khuyenmai/flashSale';
import TuyetRoi from '../../components/giangsinh/TuyetRoi';
import { leCuaMau, useCheDoLe, useDauLe } from '../../utils/ngayle/cheDoNoel';
import NutNhacGiangSinh from '../../components/giangsinh/NutNhacGiangSinh';
import { MAU_NUT } from '../../data/mauNut';

function NutQuayLai() {
    const { state } = useLocation();
    const quayVe = state?.quayVe;
    return (
        <Link
            to={quayVe ? quayVe.to : `/mau-website${docDanhSach().search ?? ''}`}
            state={quayVe ? undefined : { quayLai: true }}
            className={`inline-flex items-center gap-2 rounded-lg ${MAU_NUT.nutChinh} px-4 py-2 text-sm font-bold shadow-sm transition active:scale-95`}
        >
            <Icon d="M19 12H5M12 19l-7-7 7-7" strokeWidth={2.2} />
            {quayVe ? `Quay lại ${quayVe.ten}` : 'Quay lại danh sách'}
        </Link>
    );
}

function ChiTietMau() {
    const { id } = useParams();
    const { daMua } = useDonHang();
    const { laAdmin } = useTaiKhoan();
    const timThay = timMau(id);
    const mau = timThay && (!timThay.daAn || daMua(id) || laAdmin) ? timThay : null;
    const cheDo = useCheDoLe();
    const le = cheDo && leCuaMau(mau) === cheDo && !mau.suKienTuTao.sapDienRa ? cheDo : '';
    useDauLe(le);

    useEffect(() => {
        window.scrollTo(0, 0);
        ghiLuotXem(id);
    }, [id]);

    if (!mau) {
        return (
            <div className="mx-auto max-w-trang px-4 py-20 text-center sm:px-6">
                <h1 className="text-2xl font-bold text-slate-900">Không tìm thấy mẫu website</h1>
                <div className="mt-5">
                    <NutQuayLai />
                </div>
            </div>
        );
    }

    return (
        <div className={le ? `giang-sinh ct-trang-giang-sinh ${le === 'tet' ? 'trang-tet' : ''}` : ''}>
        {le && <TuyetRoi />}
        {le && <NutNhacGiangSinh />}
        <div className="mx-auto max-w-trang px-4 pb-16 pt-8 sm:px-6">
            <NutQuayLai />

            <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_460px]">
                <div className="min-w-0">
                    <KhungXemTruoc mau={mau} />
                    <CacTrangMau dsTrang={mau.anhTrang ?? []} />
                    <MoTaMau mau={mau} />
                    <DanhGiaKhachHang mau={mau} />
                </div>

                <div className="flex flex-col gap-6">
                    <ThongTinMua mau={mau} />
                    <CacTrangDungSan mau={mau} />
                </div>
            </div>

            <ThanhMuaDienThoai mau={mau} />

            <MauLienQuan mau={mau} />

        </div>

        <KhoMauCuoi boQua={mau.id} />
        </div>
    );
}

export default ChiTietMau;
