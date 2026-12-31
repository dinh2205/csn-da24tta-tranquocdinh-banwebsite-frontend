import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { dinhDangGia } from '../../utils/chuyenDoi';
import ThanhBuoc from './ThanhBuoc';
import nenGioHang from '../../assets/nen-gio-hang.webp';
import anhThanhCong from '../../assets/gio-hang/thanh-toan-thanh-cong.svg';
import { tingThanhToan } from '../../utils/amthanh/amThanhQua';
import TuyetRoi from '../../components/giangsinh/TuyetRoi';
import NutNhacGiangSinh from '../../components/giangsinh/NutNhacGiangSinh';
import { MAU_NUT } from '../../data/mauNut';

const PHAO = [
    [-120, -70, '#f43f5e'], [-90, -120, '#fbbf24'], [-40, -140, '#22c55e'], [40, -140, '#3b82f6'], [90, -120, '#a855f7'], [120, -70, '#06b6d4'],
    [-140, 10, '#fbbf24'], [140, 10, '#f43f5e'], [-100, 70, '#3b82f6'], [100, 70, '#22c55e'],
];
function ThanhCong({ don }) {
    const daKeu = useRef(null);
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (daKeu.current !== don.ma) {
            daKeu.current = don.ma;
            if (!don.choXacNhan) tingThanhToan();
        }
    }, [don.ma, don.choXacNhan]);

    return (
        <div className={`relative bg-[#1c7fe8] bg-cover bg-center ${don.le ? 'gio-giang-sinh' : ''} ${don.le === 'tet' ? 'gio-tet' : ''}`} style={don.le ? undefined : { backgroundImage: `url(${nenGioHang})` }}>
            {don.le && <TuyetRoi />}
            {don.le && <NutNhacGiangSinh />}
            <div className="relative mx-auto min-h-[calc(100vh-5rem)] max-w-trang px-4 py-10 sm:px-6">
                <ThanhBuoc buoc={3} nenToi />
                <div className="tc-hien mx-auto max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl shadow-blue-950/30 sm:p-10">
                    <div className="relative mx-auto h-28 w-28">
                        {!don.choXacNhan && PHAO.map(([x, y, mau], i) => (
                            <span
                                key={i}
                                aria-hidden="true"
                                className="tc-phao absolute left-1/2 top-1/2 h-2.5 w-1.5 rounded-sm"
                                style={{ background: mau, '--x': `${x}px`, '--y': `${y}px`, '--r': `${(i % 2 ? 1 : -1) * (180 + i * 40)}deg`, animationDelay: `${0.3 + (i % 3) * 0.05}s` }}
                            />
                        ))}
                        {don.choXacNhan ? (
                            <span className="tc-nay relative flex h-28 w-28 items-center justify-center rounded-full bg-amber-100 text-amber-500" aria-hidden="true">
                                <svg viewBox="0 0 24 24" className="h-14 w-14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="9" />
                                    <path d="M12 7v5l3.5 2" />
                                </svg>
                            </span>
                        ) : (
                            <img src={anhThanhCong} alt="" aria-hidden="true" className="tc-nay relative h-28 w-28" />
                        )}
                    </div>
                    <h1 className="mt-4 text-2xl font-extrabold text-slate-900">{don.choXacNhan ? 'Đơn hàng chưa thanh toán' : 'Thanh toán thành công'}</h1>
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
                        {don.choXacNhan ? 'Bạn vào Đơn hàng, bấm Thanh toán ngay để mở lại mã QR. Khi nhận được tiền, email xác nhận sẽ được gửi tới' : 'Email xác nhận được gửi tới'} <b className="wrap-anywhere">{don.email}</b>. Không thấy thư, bạn xem mục <b>Thư rác</b> nhé.
                    </p>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        <Link to="/tai-khoan/don-hang" className={`rounded-xl ${MAU_NUT.nutChinh} px-5 py-3 text-sm font-bold shadow-md ${MAU_NUT.bongNutChinh} transition`}>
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
