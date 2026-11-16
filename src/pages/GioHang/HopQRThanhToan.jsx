import { useEffect, useRef, useState } from 'react';
import Icon from '../../components/chung/Icon';
import { NGAN_HANG, kiemTraThanhToan, linkQR, noiDungCK } from '../../data/thanhToan';
import { dinhDangGia } from '../../utils/chuyenDoi';
import logoZalo from '../../assets/ho-tro/logo-zalo.svg';
import logoBIDV from '../../assets/thanh-toan/logo-bidv.png';
import hoaBIDV from '../../assets/thanh-toan/hoa-bidv.png';

// HỘP THANH TOÁN QR (mở khi bấm "Thanh toán" ở giỏ hàng): mã VietQR đã điền sẵn số tiền + nội dung (mã đơn).
// Khách quét bằng app ngân hàng hoặc ZaloPay. Tiền về số VA → SePay báo máy chủ → hộp tự hoàn tất (onXong(true)).
// Bấm "Tôi đã chuyển khoản" khi tiền chưa về → đơn chờ, web vẫn tự hỏi lại; admin chốt tay được ở Quản trị → Đơn hàng
function HopQRThanhToan({ maDon, soTien, soMau, onXong, onHuy }) {
    const noiDung = noiDungCK(maDon);
    const [daChep, setDaChep] = useState('');
    const [loiAnh, setLoiAnh] = useState(false);

    useEffect(() => {
        const nhanPhim = (e) => e.key === 'Escape' && onHuy();
        document.addEventListener('keydown', nhanPhim);
        const cu = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', nhanPhim);
            document.body.style.overflow = cu;
        };
    }, [onHuy]);

    // Cứ 3 giây hỏi máy chủ 1 lần: SePay báo đã nhận đủ tiền thì tự hoàn tất, khách không phải bấm gì
    const xongRef = useRef(onXong);
    xongRef.current = onXong;
    useEffect(() => {
        let dung = false;
        const h = setInterval(async () => {
            const kq = await kiemTraThanhToan(maDon);
            if (!dung && kq.daTra && kq.soTien >= soTien) {
                dung = true;
                clearInterval(h);
                xongRef.current(true);
            }
        }, 3000);
        return () => {
            dung = true;
            clearInterval(h);
        };
    }, [maDon, soTien]);

    const chep = (ten, chu) =>
        navigator.clipboard
            ?.writeText(chu)
            .then(() => {
                setDaChep(ten);
                setTimeout(() => setDaChep(''), 1500);
            })
            .catch(() => {});

    const dong = [
        ['Ngân hàng', NGAN_HANG.tenNganHang],
        ['Số tài khoản', NGAN_HANG.soTaiKhoan, true],
        ['Chủ tài khoản', NGAN_HANG.chuTaiKhoan],
        ['Số tiền', dinhDangGia(soTien), String(soTien)],
        ['Nội dung', noiDung, true],
    ];

    return (
        <div className="fixed inset-0 z-70 flex items-center justify-center bg-slate-900/60 p-3 sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onHuy()}>
            <div role="dialog" aria-modal="true" aria-labelledby="qr-tieu-de" className="tb-truot max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl shadow-blue-950/40">
                {/* Đầu hộp */}
                <div className="flex items-center gap-3 bg-linear-to-r from-blue-600 to-cyan-500 px-5 py-4 text-white">
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-white/20">
                        <Icon d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7ZM3 10h18M7 15h4" className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <div className="min-w-0 flex-1">
                        <h2 id="qr-tieu-de" className="text-lg font-extrabold leading-tight">
                            Quét mã để thanh toán
                        </h2>
                        <p className="text-sm text-white/90">
                            Đơn #{maDon} · {soMau} mẫu website
                        </p>
                    </div>
                    <button type="button" onClick={onHuy} aria-label="Đóng" className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30">
                        <Icon d="M6 6l12 12M18 6L6 18" className="h-5 w-5" strokeWidth={2.2} />
                    </button>
                </div>

                <div className="grid gap-6 p-5 sm:p-6 md:grid-cols-[auto_1fr]">
                    {/* Mã QR + các app quét được */}
                    <div className="mx-auto w-full max-w-[17rem] text-center">
                        <div className="relative rounded-2xl p-3 ring-2 ring-blue-100">
                            {/* 4 góc khung quét */}
                            {['left-0 top-0 border-l-4 border-t-4 rounded-tl-2xl', 'right-0 top-0 border-r-4 border-t-4 rounded-tr-2xl', 'left-0 bottom-0 border-l-4 border-b-4 rounded-bl-2xl', 'right-0 bottom-0 border-r-4 border-b-4 rounded-br-2xl'].map((g) => (
                                <span key={g} className={`absolute h-7 w-7 border-blue-500 ${g}`} aria-hidden="true" />
                            ))}
                            {/* Logo ngân hàng nhận tiền ở đầu mã, tên + số tài khoản bên dưới (giống mã QR trong app BIDV) */}
                            <img src={logoBIDV} alt={NGAN_HANG.tenNganHang} className="mx-auto h-9 w-auto object-contain" />
                            {loiAnh ? (
                                <p className="flex aspect-square items-center justify-center p-4 text-sm text-slate-500">Không tải được mã QR. Bạn chuyển khoản theo thông tin bên cạnh nhé.</p>
                            ) : (
                                // Giữa mã là ô trống (VietQR để sẵn chỗ logo) nên che bằng bông hoa BIDV, không làm hỏng mã
                                <div className="relative">
                                    <img src={linkQR(soTien, noiDung)} alt={`Mã QR chuyển khoản ${dinhDangGia(soTien)} cho đơn ${maDon}`} onError={() => setLoiAnh(true)} className="aspect-square w-full object-contain" />
                                    <span className="absolute left-1/2 top-1/2 flex h-[17%] w-[17%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md bg-white p-0.5" aria-hidden="true">
                                        <img src={hoaBIDV} alt="" className="h-full w-full object-contain" />
                                    </span>
                                </div>
                            )}
                            <p className="text-sm font-extrabold tracking-wide text-slate-900">{NGAN_HANG.chuTaiKhoan}</p>
                            <p className="text-xs font-semibold text-slate-600">{NGAN_HANG.soTaiKhoan}</p>
                            <p className="text-xs text-slate-400">{NGAN_HANG.tenNganHang}</p>
                        </div>
                        <p className="mt-3 flex items-center justify-center gap-2 text-sm font-medium text-blue-700">
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600" aria-hidden="true" />
                            Đang chờ bạn quét mã
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-slate-500">
                            Quét bằng <img src={logoZalo} alt="" className="inline h-4 w-4 align-[-3px]" /> ZaloPay, MoMo hoặc app ngân hàng bất kỳ
                        </p>
                    </div>

                    {/* Thông tin chuyển khoản (để chuyển tay nếu không quét được) */}
                    <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900">Hoặc chuyển khoản theo thông tin</p>
                        <dl className="mt-3 divide-y divide-slate-100 rounded-2xl bg-slate-50 ring-1 ring-slate-200">
                            {dong.map(([ten, giaTri, chepDuoc]) => (
                                <div key={ten} className="flex items-center gap-3 px-4 py-2.5 text-sm">
                                    <dt className="w-28 flex-none text-slate-500">{ten}</dt>
                                    <dd className={`min-w-0 flex-1 truncate font-semibold ${ten === 'Số tiền' ? 'text-lg text-red-600' : ten === 'Nội dung' ? 'text-blue-700' : 'text-slate-900'}`}>{giaTri}</dd>
                                    {chepDuoc && (
                                        <button
                                            type="button"
                                            onClick={() => chep(ten, typeof chepDuoc === 'string' ? chepDuoc : giaTri)}
                                            className="flex-none rounded-md px-2 py-1 text-xs font-semibold text-blue-600 transition hover:bg-blue-50"
                                        >
                                            {daChep === ten ? 'Đã chép ✓' : 'Chép'}
                                        </button>
                                    )}
                                </div>
                            ))}
                        </dl>
                        <p className="mt-3 rounded-xl bg-amber-50 px-4 py-2.5 text-xs leading-relaxed text-amber-800 ring-1 ring-amber-200">
                            Giữ đúng <b>nội dung {noiDung}</b> để đội ngũ đối chiếu. Sau khi nhận được tiền, đơn chuyển sang "Đã thanh toán" và bạn tải được mã nguồn.
                        </p>
                        <div className="mt-5 grid gap-2 sm:grid-cols-[1fr_auto]">
                            <button type="button" onClick={() => onXong(false)} className="rounded-xl bg-cyan-400 py-3 text-sm font-bold text-blue-950 shadow-md shadow-cyan-500/30 transition hover:bg-cyan-300 active:scale-[0.98]">
                                Tôi đã chuyển khoản
                            </button>
                            <button type="button" onClick={onHuy} className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">
                                Để sau
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HopQRThanhToan;
