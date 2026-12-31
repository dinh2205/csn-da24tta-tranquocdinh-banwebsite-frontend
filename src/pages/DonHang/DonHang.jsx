import { useState } from 'react';
import { useDonHang } from '../../context/DonHangContext';
import { timMau } from '../../data/mau/mauWeb';
import { loaiList, nganhList } from '../../data/mau/danhmuc';
import { boDau } from '../../utils/chuyenDoi';
import TieuDeTrang from '../TaiKhoan/TieuDeTrang';
import TimLocDon from './TimLocDon';
import TheDonHang from './TheDonHang';
import PhanTrang from '../../components/chung/PhanTrang';
import ChuaCoDon from './ChuaCoDon';
import DonChoThanhToan from './DonChoThanhToan';

const SO_DON_MOI_TRANG = 5;

const layTen = (list, id) => list.find((x) => x.id === id)?.ten ?? '';

function DonHang() {
    const { donCuaToi, donChoCuaToi } = useDonHang();
    const [tuKhoa, setTuKhoa] = useState('');
    const [loaiLoc, setLoaiLoc] = useState('');
    const [trang, setTrang] = useState(1);

    const doiTrang = (so) => {
        setTrang(so);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const doiTuKhoa = (chu) => {
        setTuKhoa(chu);
        setTrang(1);
    };
    const doiLoai = (id) => {
        setLoaiLoc(id);
        setTrang(1);
    };

    const tatCaDon = donCuaToi.map((don) => ({
        ...don,
        items: don.items.map((it) => ({ ...it, mau: timMau(it.id) })),
    }));

    const tim = boDau(tuKhoa.trim());
    const donLoc = tatCaDon
        .map((don) => ({
            ...don,
            itemsHien: don.items.filter(({ mau }) => {
                if (!mau) return false;
                if (loaiLoc && mau.loai !== loaiLoc) return false;
                if (!tim) return true;
                const chu = [mau.ten, layTen(loaiList, mau.loai), layTen(nganhList, mau.nganh), don.ma].join(' ');
                return boDau(chu).includes(tim);
            }),
        }))
        .filter((don) => don.itemsHien.length > 0);

    const soTrang = Math.max(1, Math.ceil(donLoc.length / SO_DON_MOI_TRANG));
    const trangHienTai = Math.min(trang, soTrang);
    const batDau = (trangHienTai - 1) * SO_DON_MOI_TRANG;
    const donHienThi = donLoc.slice(batDau, batDau + SO_DON_MOI_TRANG);

    return (
        <div>
            <div>
                <TieuDeTrang mau="ngoc-xam" ten="Lịch sử mua hàng" />

                <DonChoThanhToan />

                {tatCaDon.length === 0 ? (
                    donChoCuaToi.length === 0 && (
                        <div className="mt-6">
                            <ChuaCoDon />
                        </div>
                    )
                ) : (
                    <>
                        <TimLocDon tuKhoa={tuKhoa} onDoiTuKhoa={doiTuKhoa} loaiLoc={loaiLoc} onDoiLoai={doiLoai} />

                        <div className="mt-4 space-y-4">
                            {donLoc.length === 0 ? (
                                <div className="rounded-2xl border border-dashed border-blue-200 bg-blue-50 py-12 text-center">
                                    <p className="font-medium text-slate-700">Không tìm thấy mẫu phù hợp</p>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            doiTuKhoa('');
                                            doiLoai('');
                                        }}
                                        className="mt-2 text-sm text-blue-600 hover:underline"
                                    >
                                        Xóa bộ lọc
                                    </button>
                                </div>
                            ) : (
                                donHienThi.map((don) => <TheDonHang key={don.ma} don={don} />)
                            )}
                        </div>

                        {donLoc.length > 0 && (
                            <PhanTrang
                                khung="rounded-xl border-2 border-cyan-300 bg-cyan-50"
                                trang={trangHienTai}
                                soTrang={soTrang}
                                onDoiTrang={doiTrang}
                                moTa={`Hiển thị ${batDau + 1} - ${batDau + donHienThi.length} trong ${donLoc.length} đơn hàng`}
                            />
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default DonHang;
