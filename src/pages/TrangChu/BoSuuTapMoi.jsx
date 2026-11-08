import { Link } from 'react-router-dom';
import TheMau from '../../components/sanpham/TheMau';
import { useDonHang } from '../../context/DonHangContext';
import { laMoi } from '../../utils/nhanMau';

// BỘ SƯU TẬP MỚI NHẤT: 8 mẫu có nhãn "Mới", mẫu thêm gần đây xếp trước. Nền xanh nhạt tràn hết chiều ngang
function BoSuuTapMoi() {
    const { mauCoLuotBan } = useDonHang();
    const mauMoi = mauCoLuotBan
        .filter(laMoi)
        .sort((a, b) => b.ngayTao.localeCompare(a.ngayTao))
        .slice(0, 8);
    if (mauMoi.length === 0) return null;

    return (
        <section className="bg-[#dcefff]">
            <div className="mx-auto max-w-trang px-4 py-14 sm:px-6">
                <h2 className="pb-1 text-center text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    Bộ sưu tập <span className="bg-gradient-to-r from-blue-700 to-cyan-500 bg-clip-text text-transparent">mới nhất</span>
                </h2>

                <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                    {mauMoi.map((m) => (
                        <TheMau key={m.id} mau={m} nho />
                    ))}
                </div>

                <div className="mt-10 text-center">
                    {/* Trang Mẫu website mặc định xếp mới nhất trước */}
                    <Link to="/mau-website#khu-loc" className="inline-block rounded-xl bg-cyan-400 px-6 py-3 text-sm font-bold text-blue-950 shadow-md transition hover:bg-cyan-300 active:scale-95">
                        Xem tất cả
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default BoSuuTapMoi;
