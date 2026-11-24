import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../../components/chung/Icon';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { useDonHang } from '../../context/DonHangContext';
import ChonMau from '../../components/bieumau/ChonMau';
import mauWeb from '../../data/mauWeb';
import { ZALO, cuaKhach, daXong, docYeuCau, themYeuCau, tinNhanZalo } from '../../utils/yeuCauDichVu';
import logoZalo from '../../assets/ho-tro/logo-zalo.svg';
import { moChat } from '../../utils/phieuHoTro';

// HỘP ĐẶT DỊCH VỤ (mở khi bấm "Đặt dịch vụ" ở trang Hỗ trợ). Gọn: web chỉ ghi nhận yêu cầu (họ tên, SĐT, dịch vụ)
// cho admin theo dõi, mọi trao đổi chi tiết (nội dung, ảnh, báo giá, thanh toán) làm qua Zalo.
// Chưa đăng nhập: mời đăng nhập. Đã đăng nhập: bấm "Đặt dịch vụ" → ghi yêu cầu, hiện mã + câu nhắn;
// bấm "Mở Zalo" thì tự chép câu nhắn rồi mới mở Zalo để khách dán vào.
// Mỗi yêu cầu gắn với 1 mẫu (không bắt buộc): cùng dịch vụ nhưng mẫu khác thì tạo yêu cầu mới, đang có yêu cầu thì bấm "Đặt thêm cho mẫu khác"
const SO_YC_TOI_DA = 5; // tối đa số yêu cầu chưa hoàn thành cùng lúc
function HopDatDichVu({ dichVu, onDong }) {
    const { user } = useTaiKhoan();
    const { pathname } = useLocation();
    const [sdt, setSdt] = useState(user?.sdt ?? '');
    const [maMau, setMaMau] = useState(''); // mẫu cần làm ('' = website khác / chưa chọn)
    const { donCuaToi } = useDonHang();
    const mauDaMua = [...new Set((donCuaToi ?? []).flatMap((d) => d.items.map((it) => it.id)))];
    const [loi, setLoi] = useState('');
    // Dịch vụ này đang có yêu cầu chưa xong (bấm "Xem yêu cầu" trên thẻ): mở thẳng màn hình mã + câu nhắn của yêu cầu đó
    const [coSan] = useState(() => (user ? docYeuCau().find((x) => cuaKhach(x, user.email) && !daXong(x) && x.dichVu === dichVu.ten) ?? null : null));
    const [daDat, setDaDat] = useState(coSan);
    const [daChep, setDaChep] = useState(false);
    const [daTrung, setDaTrung] = useState(!!coSan); // đã có yêu cầu dịch vụ này đang xử lý

    // Esc để đóng, khóa cuộn trang phía sau
    useEffect(() => {
        const nhanPhim = (e) => e.key === 'Escape' && onDong();
        document.addEventListener('keydown', nhanPhim);
        const cu = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', nhanPhim);
            document.body.style.overflow = cu;
        };
    }, [onDong]);

    const dat = () => {
        if (!/^0\d{9}$/.test(sdt.trim())) return setLoi('Số điện thoại gồm 10 số, bắt đầu bằng 0');
        // Chống đặt trùng: cùng dịch vụ + cùng mẫu đang có yêu cầu chưa xong thì dùng lại mã cũ; tối đa SO_YC_TOI_DA yêu cầu đang xử lý
        const dangLam = docYeuCau().filter((x) => cuaKhach(x, user.email) && !daXong(x));
        const trung = dangLam.find((x) => x.dichVu === dichVu.ten && (x.maMau ?? '') === maMau);
        if (trung) {
            setDaTrung(true);
            return setDaDat(trung);
        }
        if (dangLam.length >= SO_YC_TOI_DA) return setLoi(`Bạn đang có ${SO_YC_TOI_DA} yêu cầu chưa hoàn thành. Nhắn Zalo để đội ngũ xử lý xong rồi đặt thêm nhé.`);
        const tenMau = mauWeb.find((m) => m.id === maMau)?.ten ?? '';
        const y = themYeuCau({ dichVu: dichVu.ten, giaTu: dichVu.gia, hoTen: user.hoTen, sdt: sdt.trim(), email: user.email, emailTaiKhoan: user.email, ...(maMau && { maMau, tenMau }) });
        if (!y) return setLoi('Chưa ghi nhận được do trình duyệt đang chặn lưu dữ liệu. Bạn nhắn Zalo trực tiếp giúp mình nhé.');
        setDaDat(y);
    };
    const chep = () =>
        navigator.clipboard
            ?.writeText(tinNhanZalo(daDat))
            .then(() => {
                setDaChep(true);
                setTimeout(() => setDaChep(false), 1800);
            })
            .catch(() => {});

    return (
        <div className="fixed inset-0 z-70 flex items-center justify-center bg-slate-900/50 p-3 sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onDong()}>
            <div role="dialog" aria-modal="true" aria-labelledby="dat-dv-tieu-de" className="tb-truot w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl shadow-blue-950/30">
                {/* Đầu hộp: dịch vụ đã chọn, cùng ảnh nền với thẻ dịch vụ */}
                <div className="relative overflow-hidden px-5 py-4 text-white">
                    <img src={dichVu.nen} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
                    <div className="relative flex items-center gap-3">
                        <span className={`flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-white shadow-lg shadow-black/15 ${dichVu.chuNut}`}>
                            <Icon d={dichVu.icon} className="h-6 w-6" strokeWidth={1.8} />
                        </span>
                        <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold uppercase tracking-wider text-white/85">Đặt dịch vụ</p>
                            <h2 id="dat-dv-tieu-de" className="text-lg font-black leading-tight [text-shadow:0_1px_2px_rgb(0_0_0/0.25)]">
                                {dichVu.ten}
                            </h2>
                            <p className="text-sm font-medium text-white/95">Giá từ {dichVu.gia}</p>
                        </div>
                        <button type="button" onClick={onDong} aria-label="Đóng" className="flex h-9 w-9 flex-none items-center justify-center self-start rounded-full bg-white/20 text-white transition hover:bg-white/30">
                            <Icon d="M6 6l12 12M18 6L6 18" className="h-5 w-5" strokeWidth={2.2} />
                        </button>
                    </div>
                </div>

                <div className="p-5 sm:p-6">
                    {!user ? (
                        // Chưa đăng nhập
                        <div className="text-center">
                            <p className="font-bold text-slate-900">Đăng nhập để đặt dịch vụ</p>
                            <p className="mt-1 text-sm text-slate-500">Yêu cầu được lưu trong tài khoản để bạn theo dõi tiến độ.</p>
                            <div className="mt-5 grid gap-2">
                                <Link to="/dang-nhap" state={{ from: pathname, thongBao: 'Đăng nhập để đặt dịch vụ' }} className="rounded-xl bg-[#1863ff] py-2.5 text-sm font-bold text-white transition hover:bg-[#0f52e0]">
                                    Đăng nhập
                                </Link>
                                <a href={ZALO.link} target="_blank" rel="noreferrer" className="rounded-xl border border-slate-300 py-2.5 text-sm font-bold text-slate-700 transition hover:border-blue-400 hover:text-blue-700">
                                    Hoặc nhắn Zalo {ZALO.so}
                                </a>
                            </div>
                        </div>
                    ) : daDat ? (
                        // Đã ghi nhận: mã yêu cầu + câu nhắn để chép vào Zalo
                        <div role="status" className="text-center">
                            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                                <Icon d="m5 13 4 4L19 7" className="h-6 w-6" strokeWidth={2.6} />
                            </span>
                            <p className="mt-3 text-lg font-extrabold text-slate-900">{daTrung ? `Yêu cầu ${daDat.ma} đang được xử lý` : `Đã ghi nhận yêu cầu ${daDat.ma}`}</p>
                            {daDat.tenMau && <p className="mt-1 text-sm font-semibold text-[#1863ff]">Mẫu: {daDat.tenMau}</p>}
                            {daTrung && <p className="mt-1 text-sm font-medium text-amber-700">Yêu cầu này đang được làm. Muốn làm thêm cho mẫu khác thì bấm "Đặt thêm cho mẫu khác" bên dưới.</p>}
                            <p className="mt-1 text-sm text-slate-600">Bấm "Nhắn ngay trên web": khung chat mở ra với câu nhắn dưới đây điền sẵn, bạn chỉ cần bấm Gửi.</p>
                            <p className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-left text-sm text-slate-700 ring-1 ring-slate-200">{tinNhanZalo(daDat)}</p>
                            {/* Chính: đóng hộp, mở khung chat của web với câu nhắn có mã yêu cầu điền sẵn */}
                            <button
                                type="button"
                                onClick={() => {
                                    moChat(tinNhanZalo(daDat));
                                    onDong();
                                }}
                                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1863ff] py-3 text-sm font-bold text-white shadow-md shadow-blue-600/25 transition hover:bg-[#0f52e0] active:scale-95"
                            >
                                <Icon d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12ZM8 10h8M8 14h5" className="h-5 w-5" strokeWidth={2} />
                                Nhắn ngay trên web
                            </button>
                            <p className="mt-3 text-xs text-slate-400">hoặc</p>
                            <div className="mt-2 grid grid-cols-2 gap-2">
                                <button type="button" onClick={chep} className="rounded-xl border border-slate-300 py-2.5 text-sm font-bold text-slate-700 transition hover:border-blue-400 hover:text-blue-700">
                                    {daChep ? 'Đã chép ✓' : 'Chép câu nhắn'}
                                </button>
                                <a href={ZALO.link} target="_blank" rel="noreferrer" onClick={chep} className="flex items-center justify-center gap-2 rounded-xl bg-[#0068ff] py-2.5 text-sm font-bold text-white transition hover:bg-[#0058d8]">
                                    <img src={logoZalo} alt="" className="h-5 w-5" />
                                    Mở Zalo
                                </a>
                            </div>
                            {/* Làm tiếp mẫu khác: quay lại bước chọn mẫu, tạo yêu cầu mới */}
                            <button
                                type="button"
                                onClick={() => {
                                    setDaDat(null);
                                    setDaTrung(false);
                                    setMaMau('');
                                    setLoi('');
                                }}
                                className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-[#1863ff]/40 py-2.5 text-sm font-bold text-[#1863ff] transition hover:border-[#1863ff] hover:bg-blue-50"
                            >
                                <Icon d="M12 5v14M5 12h14" className="h-4 w-4" strokeWidth={2.4} />
                                Đặt thêm cho mẫu khác
                            </button>
                            <Link to="/tai-khoan/yeu-cau-dich-vu" onClick={onDong} className="mt-3 inline-block text-sm font-semibold text-[#1863ff] hover:underline">
                                Xem yêu cầu trong tài khoản
                            </Link>
                        </div>
                    ) : (
                        // Xác nhận: chỉ cần số điện thoại để đội ngũ liên hệ
                        <div>
                            <ol className="space-y-2 text-sm text-slate-700">
                                {['Bấm "Đặt dịch vụ", yêu cầu được ghi nhận', 'Nhắn ngay trên web (câu nhắn có mã điền sẵn) hoặc qua Zalo, gửi nội dung, ảnh cần làm và nhận báo giá', 'Đội ngũ làm xong, bàn giao và thanh toán qua Zalo'].map((b, i) => (
                                    <li key={b} className="flex gap-2.5">
                                        <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#1863ff] text-xs font-bold text-white">{i + 1}</span>
                                        {b}
                                    </li>
                                ))}
                            </ol>
                            {/* Mẫu cần làm (không bắt buộc): gợi ý sẵn mẫu đã mua */}
                            <div className="mt-5">
                                <ChonMau id="dat-dv-mau" nhan="Mẫu cần làm (không bắt buộc)" value={maMau} onChange={(id) => { setMaMau(id); setLoi(''); }} uuTien={mauDaMua} />
                            </div>
                            <label htmlFor="dat-dv-sdt" className="mt-4 block text-sm font-medium text-slate-700">
                                Số điện thoại (Zalo) của bạn *
                            </label>
                            <input
                                id="dat-dv-sdt"
                                type="tel"
                                inputMode="numeric"
                                value={sdt}
                                onChange={(e) => {
                                    setSdt(e.target.value.replace(/[^\d]/g, ''));
                                    setLoi('');
                                }}
                                placeholder="09xx xxx xxx"
                                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                            />
                            {loi && <p className="mt-1.5 text-xs text-red-600">{loi}</p>}
                            <button type="button" onClick={dat} className="mt-5 w-full rounded-xl bg-[#1863ff] py-3 text-sm font-bold text-white shadow-md shadow-blue-600/25 transition hover:bg-[#0f52e0] active:scale-95">
                                Đặt dịch vụ
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default HopDatDichVu;
