import { useCallback, useState } from 'react';
import HopXacNhan from '../../components/chung/HopXacNhan';
import { useDonHang } from '../../context/DonHangContext';
import { tinhTienDon } from '../../data/donhang/donHang';
import { MAU_NUT } from '../../data/mauNut';
import { tingThanhToan } from '../../utils/amthanh/amThanhQua';
import { dinhDangGia } from '../../utils/chuyenDoi';
import HopQRThanhToan from '../GioHang/HopQRThanhToan';

function DonChoThanhToan() {
    const { donChoCuaToi, khachTraTien, khachHuyDon } = useDonHang();
    const [maTra, setMaTra] = useState('');
    const [maHuy, setMaHuy] = useState('');
    const [bao, setBao] = useState(null);

    const donTra = donChoCuaToi.find((d) => d.ma === maTra);
    const dongQR = useCallback(() => setMaTra(''), []);
    const dongHoi = useCallback(() => setMaHuy(''), []);

    const xongQR = (daTra) => {
        if (daTra) {
            khachTraTien(maTra);
            tingThanhToan();
            setBao({ ok: true, chu: `Đơn #${maTra} đã thanh toán. Bạn mở đơn ở bên dưới để tải mã nguồn.` });
        }
        setMaTra('');
    };
    const huy = async () => {
        const ma = maHuy;
        setMaHuy('');
        const kq = await khachHuyDon(ma);
        setBao(kq.ok ? { ok: true, chu: `Đã hủy đơn #${ma}.` } : { ok: false, chu: kq.loi });
    };

    if (donChoCuaToi.length === 0 && !bao) return null;

    return (
        <div className="mt-6 space-y-2">
            {bao && (
                <p role="status" className={`rounded-2xl px-5 py-3 text-sm font-semibold ring-1 ${bao.ok ? 'bg-emerald-50 text-emerald-700 ring-emerald-200' : 'bg-red-50 text-red-600 ring-red-200'}`}>
                    {bao.chu}
                </p>
            )}
            {donChoCuaToi.length > 0 && (
                <ul className="space-y-2">
                    {donChoCuaToi.map((d) => (
                        <li key={d.ma} className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl bg-white px-5 py-3.5 shadow-sm">
                            <span className="font-extrabold text-blue-700">#{d.ma}</span>
                            <span className="text-sm text-slate-500">
                                {d.items.length} mẫu · <b className="text-red-600">{dinhDangGia(tinhTienDon(d).tong)}</b>
                            </span>
                            <span className="flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" aria-hidden="true" />
                                Chưa thanh toán
                            </span>
                            <span className="flex w-full gap-2 sm:ml-auto sm:w-auto">
                                <button type="button" onClick={() => setMaHuy(d.ma)} className="flex-1 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-red-300 hover:text-red-600">
                                    Hủy đơn
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setBao(null);
                                        setMaTra(d.ma);
                                    }}
                                    className={`flex-1 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-bold shadow-sm transition ${MAU_NUT.nutChinh}`}
                                >
                                    Thanh toán ngay
                                </button>
                            </span>
                        </li>
                    ))}
                </ul>
            )}

            {donTra && (
                <HopQRThanhToan maDon={donTra.ma} soTien={tinhTienDon(donTra).tong} soMau={donTra.items.length} chuQuayLai="Quay lại đơn hàng" onXong={xongQR} onHuy={dongQR} />
            )}
            {maHuy && (
                <HopXacNhan
                    tieuDe={`Hủy đơn #${maHuy}?`}
                    noiDung="Đơn sẽ không còn trong lịch sử mua hàng. Nếu bạn đã chuyển khoản thì đừng hủy, chờ hệ thống xác nhận nhé."
                    nutXacNhan="Hủy đơn"
                    nutDong="Giữ lại"
                    nguyHiem
                    onXacNhan={huy}
                    onHuy={dongHoi}
                />
            )}
        </div>
    );
}

export default DonChoThanhToan;
