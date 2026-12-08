import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Icon from '../../components/chung/Icon';
import { NGAN_HANG, kiemTraThanhToan, linkQR, noiDungCK } from '../../data/thanhToan';
import { dinhDangGia } from '../../utils/chuyenDoi';
import hoaBIDV from '../../assets/thanh-toan/hoa-bidv.png';
import { useCheDoLe } from '../../utils/cheDoNoel';
import TuyetRoi from '../../components/giangsinh/TuyetRoi';

const MAU_LE = {
    thuong: { nut: 'bg-[#1a7cf0] shadow-blue-500/30 hover:bg-blue-600', chu: 'text-blue-700', saoChep: 'text-blue-600 hover:bg-blue-50' },
    noel: { nut: 'bg-green-700 shadow-green-700/30 hover:bg-green-800', chu: 'text-green-700', saoChep: 'text-green-700 hover:bg-green-50' },
    tet: { nut: 'bg-[#b3121a] shadow-red-900/30 hover:bg-[#8f0a10]', chu: 'text-[#b3121a]', saoChep: 'text-[#b3121a] hover:bg-red-50' },
};

// TRANG THANH TOÁN QR (thay cho trang giỏ hàng khi bấm "Thanh toán"): phủ trọn màn hình, ẩn thanh thông báo / menu / chân trang.
// Bố cục: nền trắng có vạt chéo xanh, mã QR khung góc xanh lá bên trái, khung thông tin chuyển khoản bên phải (điện thoại xếp dọc).
// Mã VietQR đã điền sẵn số tiền + nội dung (mã đơn). Tiền về số VA → SePay báo máy chủ → trang tự hoàn tất (onXong(true)).
// Bấm "Tôi đã chuyển khoản" khi tiền chưa về → đơn chờ, web vẫn tự hỏi lại; admin chốt tay được ở Quản trị → Đơn hàng
function HopQRThanhToan({ maDon, soTien, soMau, onXong, onHuy }) {
    const noiDung = noiDungCK(maDon);
    const [daChep, setDaChep] = useState('');
    const [loiAnh, setLoiAnh] = useState(false);
    // Bật chế độ lễ (công tắc cạnh logo): vạt chéo đỏ; nút + chữ nhấn Noel xanh lá, Tết đỏ
    const le = useCheDoLe();
    const mauLe = MAU_LE[le] ?? MAU_LE.thuong;

    // Phủ trọn màn hình: khóa cuộn trang giỏ hàng phía sau, Esc để quay lại giỏ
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

    return createPortal(
        <section aria-labelledby="qr-tieu-de" className="fixed inset-0 z-65 overflow-y-auto bg-white">
            {le && <TuyetRoi chung />}
            <div className="relative flex min-h-full items-center overflow-hidden">
                {/* Vạt chéo xanh dương: cao bên trái (sau mã QR), thấp bên phải (điện thoại: chéo nhẹ vì xếp dọc) */}
                <div className={`pointer-events-none absolute inset-0 ${le ? 'bg-linear-to-br from-[#c62828] to-[#8e1414]' : 'bg-[#1a7cf0]'} [clip-path:polygon(0_62%,100%_55%,100%_100%,0_100%)] md:[clip-path:polygon(0_74%,100%_40%,100%_100%,0_100%)]`} aria-hidden="true" />

                <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-10 sm:px-8 md:grid-cols-[1fr_auto] md:py-18 md:gap-14">
                    {/* BÊN PHẢI (máy tính) / DƯỚI khung nội dung (điện thoại): mã QR cỡ lớn với 4 góc khung xanh lá, co theo chiều cao màn hình */}
                    <div className="mx-auto w-[min(26rem,85vw,62vh)] min-w-64 text-center order-2">
                        <div className="relative p-4">
                            {['left-0 top-0 border-l-[3px] border-t-[3px]', 'right-0 top-0 border-r-[3px] border-t-[3px]', 'left-0 bottom-0 border-l-[3px] border-b-[3px]', 'right-0 bottom-0 border-r-[3px] border-b-[3px]'].map((g) => (
                                <span key={g} className={`absolute h-11 w-11 border-green-500 ${g}`} aria-hidden="true" />
                            ))}
                            <div className="bg-white p-2 shadow-lg shadow-blue-950/15">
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
                            </div>
                        </div>
                        <p className="mt-4 flex items-center justify-center gap-2 text-base font-medium text-white">
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-dotted border-white" aria-hidden="true" />
                            Đang chờ bạn quét mã
                        </p>
                        <p className="mt-0.5 text-xs text-white/75">Quét bằng ZaloPay, MoMo hoặc app ngân hàng bất kỳ</p>
                    </div>

                    {/* BÊN TRÁI (máy tính): nút quay lại nằm ngoài, phía trên khung thông tin chuyển khoản.
                        Máy tính: nút không chiếm chỗ (absolute) để khung cân giữa, đối xứng với mã QR bên phải */}
                    <div className="relative min-w-0">
                        <button
                            type="button"
                            onClick={onHuy}
                            className={`mb-4 inline-flex items-center gap-1.5 md:absolute md:bottom-full md:left-0 rounded-xl py-2.5 pl-3 pr-5 text-sm font-bold text-white shadow-md transition active:scale-[0.98] ${mauLe.nut}`}
                        >
                            <Icon d="M15 18l-6-6 6-6" className="h-5 w-5" strokeWidth={2.4} />
                            Quay lại giỏ hàng
                        </button>
                        <div className="rounded-3xl bg-white p-5 shadow-2xl shadow-blue-950/25 ring-1 ring-slate-100 sm:p-7">
                            <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-b border-slate-100 pb-4">
                                <div>
                                    <h1 id="qr-tieu-de" className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                                        Thanh toán đơn #{maDon}
                                    </h1>
                                    <p className="mt-0.5 text-sm text-slate-500">{soMau} mẫu website</p>
                                </div>
                                <p className="text-2xl font-extrabold text-red-600 sm:text-3xl">{dinhDangGia(soTien)}</p>
                            </div>

                            <p className="mt-4 text-sm font-bold text-slate-900">Hoặc chuyển khoản theo thông tin</p>
                            <dl className="mt-2.5 divide-y divide-slate-100 rounded-xl bg-slate-50 ring-1 ring-slate-200">
                                {dong.map(([ten, giaTri, chepDuoc]) => (
                                    <div key={ten} className="flex items-center gap-3 px-4 py-2.5 text-sm">
                                        <dt className="w-24 flex-none text-slate-500 sm:w-28">{ten}</dt>
                                        <dd className={`min-w-0 flex-1 font-semibold wrap-anywhere sm:truncate ${ten === 'Số tiền' ? 'text-red-600' : ten === 'Nội dung' ? mauLe.chu : 'text-slate-900'}`}>{giaTri}</dd>
                                        {chepDuoc && (
                                            <button
                                                type="button"
                                                onClick={() => chep(ten, typeof chepDuoc === 'string' ? chepDuoc : giaTri)}
                                                className={`flex-none rounded-md px-2 py-1 text-xs font-semibold transition ${mauLe.saoChep}`}
                                            >
                                                {daChep === ten ? 'Đã chép ✓' : 'Chép'}
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </dl>
                            <p className="mt-3 rounded-xl bg-amber-50 px-4 py-2.5 text-xs leading-relaxed text-amber-800 ring-1 ring-amber-200">
                                Giữ đúng nội dung <b>{noiDung}</b> để đơn được xác nhận. Sau khi nhận được tiền, đơn chuyển sang "Đã thanh toán" và bạn tải được mã nguồn.
                            </p>
                            <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
                                <button type="button" onClick={() => onXong(false)} className={`rounded-xl py-3 text-sm font-bold text-white shadow-md transition active:scale-[0.98] ${mauLe.nut}`}>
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
        </section>,
        document.body
    );
}

export default HopQRThanhToan;
