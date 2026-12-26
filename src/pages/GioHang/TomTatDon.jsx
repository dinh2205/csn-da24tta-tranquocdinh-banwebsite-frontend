import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { MA_GOI_Y } from '../../data/khuyenmai/maGiam';
import { dinhDangGia } from '../../utils/chuyenDoi';
import { MAU_NUT } from '../../data/mauNut';

function TomTatDon({ soMau, tamTinh, giamGia, tongCong, maDung, kqMa, baoMa, onApDungMa, onGoMa, onXoaBao, onThanhToan }) {
    const { user } = useTaiKhoan();
    const [oMa, setOMa] = useState('');

    const guiMa = (e) => {
        e.preventDefault();
        if (onApDungMa(oMa)) setOMa('');
    };

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Tóm tắt đơn hàng</h2>

            <dl className="mt-4 space-y-2 border-b border-slate-200 pb-4 text-sm">
                <div className="flex justify-between">
                    <dt className="text-slate-500">Tạm tính ({soMau} sản phẩm)</dt>
                    <dd className="font-semibold text-slate-800">{dinhDangGia(tamTinh)}</dd>
                </div>
                <div className="flex justify-between">
                    <dt className="text-slate-500">Phí xử lý</dt>
                    <dd className="font-semibold text-slate-800">0 đ</dd>
                </div>
            </dl>

            <div className="border-b border-slate-200 py-4">
                <p className="mb-2 text-sm font-medium text-slate-700">Mã giảm giá</p>
                {maDung ? (
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2">
                        <span className="min-w-0 text-sm">
                            <span className="font-bold text-emerald-700">✓ {maDung}</span>
                            <span className="block truncate text-xs text-emerald-700/80">{kqMa.moTa}</span>
                        </span>
                        <button
                            type="button"
                            onClick={onGoMa}
                            aria-label={`Gỡ mã ${maDung}`}
                            className="flex-none rounded-md px-2 py-1 text-sm text-emerald-700 transition hover:bg-emerald-100 hover:text-red-600"
                        >
                            ✕
                        </button>
                    </div>
                ) : (
                    <form onSubmit={guiMa} className="flex gap-2">
                        <input
                            value={oMa}
                            onChange={(e) => {
                                setOMa(e.target.value);
                                onXoaBao();
                            }}
                            placeholder="Nhập mã..."
                            aria-label="Mã giảm giá"
                            className={`min-w-0 flex-1 rounded-lg border px-3 py-2 text-sm uppercase outline-none transition placeholder:normal-case placeholder:text-slate-400 focus:ring-2 ${baoMa?.loi ? 'border-red-300 focus:ring-red-100' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200'
                                }`}
                        />
                        <button
                            type="submit"
                            className={`flex-none rounded-lg border ${MAU_NUT.apDungMaGiam} px-3.5 py-2 text-sm font-bold transition`}
                        >
                            Áp dụng
                        </button>
                    </form>
                )}
                {baoMa && <p className={`mt-1.5 text-xs ${baoMa.loi ? 'text-red-600' : 'text-emerald-600'}`}>{baoMa.chu}</p>}
                {!maDung && !baoMa && (
                    <p className="mt-1.5 text-xs text-slate-400">
                        Thử mã{' '}
                        <button type="button" onClick={() => setOMa(MA_GOI_Y)} className="font-semibold text-blue-600 hover:underline">
                            {MA_GOI_Y}
                        </button>{' '}
                        để giảm 10%
                    </p>
                )}
                {giamGia > 0 && (
                    <div className="mt-3 flex justify-between text-sm">
                        <span className="text-slate-500">Giảm giá</span>
                        <span className="font-semibold text-emerald-600">−{dinhDangGia(giamGia)}</span>
                    </div>
                )}
            </div>

            <div className="mt-4 flex items-baseline justify-between">
                <span className="text-lg font-bold text-slate-900">Tổng cộng</span>
                <span className="text-right">
                    {giamGia > 0 && <span className="block text-sm text-slate-400 line-through">{dinhDangGia(tamTinh)}</span>}
                    <span className="text-2xl font-extrabold text-red-600">{dinhDangGia(tongCong)}</span>
                </span>
            </div>

            {user ? (
                <button
                    type="button"
                    onClick={onThanhToan}
                    disabled={soMau === 0}
                    className={`mt-5 w-full rounded-xl ${MAU_NUT.nutChinh} py-3 text-sm font-bold shadow-md transition active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none`}
                >
                    {soMau === 0 ? 'Chọn mẫu để thanh toán' : 'Thanh toán bằng QR'}
                </button>
            ) : (
                <div className="mt-5">
                    <Link
                        to="/dang-nhap"
                        state={{ from: '/gio-hang', thongBao: 'Vui lòng đăng nhập để thanh toán đơn hàng.' }}
                        className={`block w-full rounded-xl ${MAU_NUT.nutChinh} py-3.5 text-center text-base font-bold shadow-md ${MAU_NUT.bongNutChinh} transition`}
                    >
                        Đăng nhập để thanh toán
                    </Link>
                    <p className="mt-2 text-center text-xs text-slate-500">
                        Chưa có tài khoản?{' '}
                        <Link to="/dang-ky" state={{ from: '/gio-hang' }} className="font-semibold text-blue-600 hover:underline">
                            Đăng ký miễn phí
                        </Link>
                    </p>
                </div>
            )}
            <p className="mt-4 rounded-lg bg-blue-50 p-3 text-xs leading-relaxed text-blue-700">Quét mã QR bằng ZaloPay, MoMo hoặc app ngân hàng bất kỳ. Đơn được chốt khi đội ngũ nhận được tiền.</p>
        </section>
    );
}

export default TomTatDon;
