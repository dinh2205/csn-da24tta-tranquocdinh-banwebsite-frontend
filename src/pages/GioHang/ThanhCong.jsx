import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { dinhDangGia } from '../../utils/chuyenDoi';
import ThanhBuoc from './ThanhBuoc';
import nenGioHang from '../../assets/nen-gio-hang.webp';
import anhThanhCong from '../../assets/gio-hang/thanh-toan-thanh-cong.svg';
import { tingThanhToan } from '../../utils/amThanhQua';
import TuyetRoi from '../../components/giangsinh/TuyetRoi';
import NutNhacGiangSinh from '../../components/giangsinh/NutNhacGiangSinh';

// 5. THANH TOÁN THÀNH CÔNG (bước 3): hiện ngay trên trang Giỏ hàng sau khi tạo đơn.
// Cùng ảnh nền xanh với trang Giỏ hàng, cao gần hết màn hình cho nền không bị cụt.
// don: { ma, email, tong, maGiam, giamGia, choXacNhan } do GioHang.jsx gửi xuống.
// choXacNhan: khách vừa chuyển khoản, đơn chờ đội ngũ đối chiếu tiền về rồi mới chốt (tải mã nguồn)

// Pháo giấy bung ra quanh biểu tượng: [hướng x, hướng y (px), màu]
const PHAO = [
    [-120, -70, '#f43f5e'], [-90, -120, '#fbbf24'], [-40, -140, '#22c55e'], [40, -140, '#3b82f6'], [90, -120, '#a855f7'], [120, -70, '#06b6d4'],
    [-140, 10, '#fbbf24'], [140, 10, '#f43f5e'], [-100, 70, '#3b82f6'], [100, 70, '#22c55e'],
];
function ThanhCong({ don }) {
    // Thanh toán xong (đang ở giữa / cuối trang giỏ hàng) thì cuộn lên đầu để thấy ngay thanh 3 bước + khung "Thanh toán thành công"
    // + tiếng "ka-ching" như máy tính tiền (tự tạo bằng Web Audio, utils/amThanhQua.js)
    const daKeu = useRef(null); // mỗi đơn chỉ kêu 1 lần (chế độ dev chạy useEffect 2 lần)
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (daKeu.current !== don.ma) {
            daKeu.current = don.ma;
            tingThanhToan();
        }
    }, [don.ma]);

    return (
        // Đặt lúc đang bật Noel / Tết (don.le): cùng tông với giỏ hàng (nền, tuyết hoặc cánh hoa, nhạc + nút loa)
        <div className={`relative bg-[#1c7fe8] bg-cover bg-center ${don.le ? 'gio-giang-sinh' : ''} ${don.le === 'tet' ? 'gio-tet' : ''}`} style={don.le ? undefined : { backgroundImage: `url(${nenGioHang})` }}>
            {don.le && <TuyetRoi />}
            {don.le && <NutNhacGiangSinh />}
            <div className="relative mx-auto min-h-[calc(100vh-5rem)] max-w-trang px-4 py-10 sm:px-6">
                <ThanhBuoc buoc={3} nenToi />
                <div className="tc-hien mx-auto max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl shadow-blue-950/30 sm:p-10">
                    {/* Hình minh họa: túi mua sắm có dấu tích (bật nảy) + pháo giấy bung ra */}
                    <div className="relative mx-auto h-28 w-28">
                        {PHAO.map(([x, y, mau], i) => (
                            <span
                                key={i}
                                aria-hidden="true"
                                className="tc-phao absolute left-1/2 top-1/2 h-2.5 w-1.5 rounded-sm"
                                style={{ background: mau, '--x': `${x}px`, '--y': `${y}px`, '--r': `${(i % 2 ? 1 : -1) * (180 + i * 40)}deg`, animationDelay: `${0.3 + (i % 3) * 0.05}s` }}
                            />
                        ))}
                        <img src={anhThanhCong} alt="" aria-hidden="true" className="tc-nay relative h-28 w-28" />
                    </div>
                    <h1 className="mt-4 text-2xl font-extrabold text-slate-900">{don.choXacNhan ? 'Đã ghi nhận đơn hàng' : 'Thanh toán thành công'}</h1>
                    {/* Mã đơn nổi bật để khách lưu lại / gửi khi cần hỗ trợ */}
                    <div className="mx-auto mt-4 w-fit rounded-2xl bg-blue-50 px-6 py-3 ring-1 ring-blue-100">
                        <p className="text-xs font-semibold uppercase tracking-wider text-blue-500">Mã đơn hàng</p>
                        <p className="text-2xl font-black tracking-wide text-blue-700">#{don.ma}</p>
                    </div>
                    <p className="mt-3 text-slate-500">
                        Tổng{' '}
                        <span className="font-bold text-red-600">{dinhDangGia(don.tong)}</span>
                    </p>
                    {don.maGiam && (
                        <p className="mt-1 text-sm font-medium text-emerald-600">
                            Đã áp dụng mã {don.maGiam}, tiết kiệm {dinhDangGia(don.giamGia)}
                        </p>
                    )}
                    <p className="mt-5 rounded-xl bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900 ring-1 ring-amber-200">
                        {don.choXacNhan ? 'Khi nhận được tiền, email xác nhận sẽ được gửi tới' : 'Email xác nhận được gửi tới'} <b className="wrap-anywhere">{don.email}</b>. Không thấy thư, bạn xem mục <b>Thư rác</b> nhé.
                    </p>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        <Link to="/tai-khoan/don-hang" className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-blue-950 shadow-md shadow-cyan-500/30 transition hover:bg-cyan-300">
                            Xem đơn hàng
                        </Link>
                        <Link to="/mau-website" className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50">
                            Tiếp tục mua sắm
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ThanhCong;
