import { useState } from 'react';
import { tinhTienDon } from '../../data/donHang';
import { dinhDangGia } from '../../utils/chuyenDoi';
import { useDonHang } from '../../context/DonHangContext';
import { timMau } from '../../data/mauWeb';
import { loaiList, nganhList } from '../../data/danhmuc';
import { boDau } from '../../utils/chuyenDoi';
import TieuDeTrang from '../TaiKhoan/TieuDeTrang';
import TimLocDon from './TimLocDon';
import TheDonHang from './TheDonHang';
import PhanTrang from '../../components/chung/PhanTrang';
import ChuaCoDon from './ChuaCoDon';

const SO_DON_MOI_TRANG = 5;

const layTen = (list, id) => list.find((x) => x.id === id)?.ten ?? '';

// Tài khoản → Lịch sử mua hàng (/tai-khoan/don-hang): mẫu đã mua, gom theo đơn
function DonHang() {
    // Đơn của tài khoản đang đăng nhập (lưu ở localStorage, xem DonHangContext), mới nhất trước
    const { donCuaToi, donChoCuaToi } = useDonHang();
    const [tuKhoa, setTuKhoa] = useState('');
    const [loaiLoc, setLoaiLoc] = useState(''); // '' = tất cả danh mục
    const [trang, setTrang] = useState(1);

    // Đổi trang: cuộn mượt lên đầu trang (thấy tiêu đề, khung tìm kiếm và các đơn của trang mới)
    const doiTrang = (so) => {
        setTrang(so);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Đổi bộ lọc thì về trang 1
    const doiTuKhoa = (chu) => {
        setTuKhoa(chu);
        setTrang(1);
    };
    const doiLoai = (id) => {
        setLoaiLoc(id);
        setTrang(1);
    };

    // 1. Ghép thông tin mẫu vào từng mẫu trong đơn
    const tatCaDon = donCuaToi.map((don) => ({
        ...don,
        items: don.items.map((it) => ({ ...it, mau: timMau(it.id) })),
    }));

    // 2. Lọc theo danh mục + từ khóa, bỏ đơn không còn mẫu nào
    const tim = boDau(tuKhoa.trim());
    const donLoc = tatCaDon
        .map((don) => ({
            ...don,
            itemsHien: don.items.filter(({ mau }) => {
                if (!mau) return false; // mẫu đã bị xóa
                if (loaiLoc && mau.loai !== loaiLoc) return false;
                if (!tim) return true;
                const chu = [mau.ten, layTen(loaiList, mau.loai), layTen(nganhList, mau.nganh), don.ma].join(' ');
                return boDau(chu).includes(tim);
            }),
        }))
        .filter((don) => don.itemsHien.length > 0);

    // 3. Phân trang
    const soTrang = Math.max(1, Math.ceil(donLoc.length / SO_DON_MOI_TRANG));
    const trangHienTai = Math.min(trang, soTrang);
    const batDau = (trangHienTai - 1) * SO_DON_MOI_TRANG;
    const donHienThi = donLoc.slice(batDau, batDau + SO_DON_MOI_TRANG);

    return (
        // Nằm trong khung TaiKhoanLayout (đã có nền, lề và menu bên trái) nên không cần bọc thêm
        <div>
            <div>
                {/* 1. TIÊU ĐỀ */}
                <TieuDeTrang mau="ngoc-xam" ten="Lịch sử mua hàng" />

                {/* Đơn đã chuyển khoản, đang chờ đội ngũ xác nhận tiền về (xác nhận xong mới vào danh sách bên dưới) */}
                {donChoCuaToi.length > 0 && (
                    <ul className="mt-6 space-y-2">
                        {donChoCuaToi.map((d) => (
                            <li key={d.ma} className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl bg-white px-5 py-3.5 shadow-sm">
                                <span className="font-extrabold text-blue-700">#{d.ma}</span>
                                <span className="text-sm text-slate-500">{d.items.length} mẫu · <b className="text-red-600">{dinhDangGia(tinhTienDon(d).tong)}</b></span>
                                <span className="ml-auto flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
                                    <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" aria-hidden="true" />
                                    Chờ xác nhận thanh toán
                                </span>
                            </li>
                        ))}
                    </ul>
                )}

                {tatCaDon.length === 0 ? (
                    <div className="mt-6">
                        <ChuaCoDon />
                    </div>
                ) : (
                    <>
                        {/* 2. TÌM KIẾM + LỌC DANH MỤC */}
                        <TimLocDon tuKhoa={tuKhoa} onDoiTuKhoa={doiTuKhoa} loaiLoc={loaiLoc} onDoiLoai={doiLoai} />

                        {/* 3. DANH SÁCH ĐƠN */}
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

                        {/* 4. PHÂN TRANG */}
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
