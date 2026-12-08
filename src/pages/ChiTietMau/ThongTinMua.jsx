import { Link, useLocation, useNavigate } from 'react-router-dom';
import NutThemGio from '../../components/sanpham/NutThemGio';
import { useGioHang } from '../../context/GioHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { useYeuThich } from '../../context/YeuThichContext';
import { loaiList } from '../../data/danhmuc';
import { taoThongSo } from '../../data/chiTietMau';
import { dinhDangGia } from '../../utils/chuyenDoi';
import { laKhuyenMai, phanTramGiam } from '../../utils/nhanMau';
import TrangTriTheGiangSinh from '../../components/giangsinh/TrangTriTheGiangSinh';
import TrangTriTheTet from '../../components/tet/TrangTriTheTet';
import { leCuaMau, useCheDoLe } from '../../utils/cheDoNoel';

function TraiTim({ dac }) {
    return (
        <svg viewBox="0 0 24 24" fill={dac ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
            <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2Z" />
        </svg>
    );
}

// Thông tin mua
function ThongTinMua({ mau }) {
    const navigate = useNavigate();
    const { state } = useLocation();
    const { user } = useTaiKhoan();
    const { laYeuThich, batTatYeuThich } = useYeuThich();
    const { baoThongBao } = useGioHang();
    const yeuThich = laYeuThich(mau.id);

    // Yêu thích lưu theo tài khoản: chưa đăng nhập thì sang Đăng nhập, xong quay lại đúng trang mẫu này
    const bamYeuThich = () => {
        if (user) {
            batTatYeuThich(mau.id);
            baoThongBao(yeuThich ? 'bo-thich' : 'da-thich', mau);
        } else navigate('/dang-nhap', { state: { from: `/mau-website/${mau.id}`, thongBao: 'Vui lòng đăng nhập để lưu mẫu yêu thích.' } });
    };

    const tenLoai = loaiList.find((l) => l.id === mau.loai)?.ten;
    const coDemo = mau.demo && mau.demo !== '#';
    // Mẫu đang ở sự kiện Giáng Sinh / Tết: luôn ghi nhãn ưu đãi; thẻ đỏ + trang trí chỉ khi công tắc của lễ đó đang bật
    const suKienLe = mau.suKienTuTao?.sapDienRa ? '' : leCuaMau(mau);
    const cheDo = useCheDoLe();
    const le = suKienLe && suKienLe === cheDo ? cheDo : '';
    const tet = le === 'tet';

    return (
        <aside className="lg:self-start">
            {/* Tên + giá. Mẫu sự kiện Giáng Sinh: cả khối thành thẻ đỏ nhung có góc thông + kẹo gậy (cùng kiểu thẻ ở trang Mẫu website) */}
            <div className={le ? `than-giang-sinh ct-giang-sinh ${tet ? 'than-tet' : ''} rounded-2xl p-5 shadow-[0_0_0_2px_#dc2626,0_14px_30px_-12px_rgb(127_29_29/0.55)]` : ''}>
                {le && (tet ? <TrangTriTheTet /> : <TrangTriTheGiangSinh />)}
                {suKienLe && (
                    <p className={`mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ring-2 ring-white/60 ${suKienLe === 'tet' ? 'nhan-tet bg-[#fff07a] text-[#8f0a10]' : 'bg-[#15803d] text-white'}`}>
                        {suKienLe === 'tet' ? 'Ưu đãi Tết Đinh Mùi · đến 14/02' : '🎄 Ưu đãi Giáng Sinh · đến 26/12'}
                    </p>
                )}
                <div>
                    <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">{tenLoai}</span>
                </div>
                <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">{mau.ten}</h1>
                <p className="mt-2 text-slate-500">{mau.moTa}</p>
                <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <p className="text-3xl font-bold text-red-600">{dinhDangGia(mau.gia)}</p>
                    {laKhuyenMai(mau) && (
                        <>
                            <p className="text-lg text-slate-400 line-through">{dinhDangGia(mau.giaGoc)}</p>
                            <span className="rounded-md bg-red-500 px-2 py-0.5 text-sm font-bold text-white">-{phanTramGiam(mau)}%</span>
                        </>
                    )}
                </div>
            </div>

            {/* Nút mua (đã mua / đã trong giỏ / thêm vào giỏ), xem NutThemGio.jsx */}
            <div className="mt-5 space-y-3">
                <NutThemGio mau={mau} kieu="w-full py-3" />

                {/* Chưa có link demo thì nút mờ */}
                {coDemo ? (
                    <Link
                        to={`/mau-website/${mau.id}/demo`}
                        state={state} // giữ state.quayVe để từ demo quay ra, nút "Quay lại" vẫn đúng trang
                        className="block w-full rounded-xl border border-blue-600 py-3 text-center text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                    >
                        Xem demo
                    </Link>
                ) : (
                    <button
                        type="button"
                        disabled
                        className="w-full cursor-not-allowed rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-400"
                    >
                        Xem demo (đang cập nhật)
                    </button>
                )}

                <button
                    type="button"
                    onClick={bamYeuThich}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold transition ${yeuThich
                        ? 'border-red-200 bg-red-50 text-red-600'
                        : 'border-slate-300 text-slate-700 hover:border-red-300 hover:text-red-600'
                        }`}
                >
                    <TraiTim dac={yeuThich} />
                    {yeuThich ? 'Đã yêu thích' : 'Yêu thích'}
                </button>
            </div>

            {/* Bảng thông số kỹ thuật */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <h2 className="border-b border-slate-200 bg-slate-50 px-5 py-3 text-sm font-bold text-slate-900">
                    Thông số kỹ thuật
                </h2>
                <div className="divide-y divide-slate-100">
                    {taoThongSo(mau).map((nhom) => (
                        <div key={nhom.nhom} className="px-5 py-3">
                            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">{nhom.nhom}</p>
                            <div className="space-y-1.5 text-sm">
                                {nhom.muc.map(([ten, giaTri]) => (
                                    <div key={ten} className="grid grid-cols-[130px_1fr] gap-3">
                                        <span className="font-medium text-slate-700">{ten}</span>
                                        <span className="min-w-0 break-words text-slate-500">{giaTri}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </aside>
    );
}

export default ThongTinMua;
