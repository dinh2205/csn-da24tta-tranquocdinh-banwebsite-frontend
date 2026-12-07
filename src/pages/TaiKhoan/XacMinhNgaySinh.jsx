import { useState } from 'react';
import { useDonHang } from '../../context/DonHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { GIAM_SINH_NHAT } from '../../data/quaTang';
import { datEmailSinhNhat } from '../../data/thanhToan';

// XÁC MINH NGÀY SINH (trang Thông tin cá nhân): muốn nhận quà sinh nhật (tặng 1 mẫu + giảm 30%) thì gửi ảnh giấy tờ có họ tên + ngày sinh.
// Admin xem ở Quản trị → Khách hàng rồi Duyệt / Từ chối; duyệt xong ảnh bị xóa khỏi hệ thống.
// Trạng thái (user.xacMinhNgaySinh): chưa gửi | 'cho-duyet' | 'da-duyet' | 'tu-choi' (kèm lyDoTuChoi)
// Ảnh được thu nhỏ (cạnh dài tối đa 1200px, JPEG) trước khi lưu cho nhẹ
const CANH_TOI_DA = 1200;

const thuNhoAnh = (file) =>
    new Promise((xong, loi) => {
        const url = URL.createObjectURL(file);
        const hinh = new Image();
        hinh.onload = () => {
            const tiLe = Math.min(1, CANH_TOI_DA / Math.max(hinh.width, hinh.height));
            const c = document.createElement('canvas');
            c.width = Math.round(hinh.width * tiLe);
            c.height = Math.round(hinh.height * tiLe);
            c.getContext('2d').drawImage(hinh, 0, 0, c.width, c.height);
            URL.revokeObjectURL(url);
            xong(c.toDataURL('image/jpeg', 0.75));
        };
        hinh.onerror = () => {
            URL.revokeObjectURL(url);
            loi();
        };
        hinh.src = url;
    });

const TRANG_THAI = {
    'cho-duyet': { chu: 'Đang chờ duyệt', mau: 'bg-amber-50 text-amber-700 ring-amber-200', icon: '⏳' },
    'da-duyet': { chu: 'Đã xác minh', mau: 'bg-emerald-50 text-emerald-700 ring-emerald-200', icon: '✓' },
    'tu-choi': { chu: 'Bị từ chối', mau: 'bg-red-50 text-red-600 ring-red-200', icon: '✕' },
};

function XacMinhNgaySinh() {
    const { user, guiMinhChungNgaySinh, capNhatHoSo } = useTaiKhoan();
    const [anh, setAnh] = useState('');
    const [dongY, setDongY] = useState(false);
    const [loi, setLoi] = useState('');
    const { donCuaToi } = useDonHang();
    const tt = TRANG_THAI[user.xacMinhNgaySinh];
    // Điều kiện nhận quà sinh nhật (hiện thành 3 dòng có dấu tích / chưa đạt)
    const coDon = donCuaToi.some((d) => !d.quaTang);
    const dieuKien = [
        { dat: coDon, chu: 'Đã mua ít nhất 1 đơn hàng (đã thanh toán)' },
        { dat: !!user.ngaySinh, chu: 'Đã nhập ngày sinh (chỉ đặt được 1 lần)' },
        { dat: user.xacMinhNgaySinh === 'da-duyet', chu: 'Ngày sinh được xác minh bằng giấy tờ' },
    ];
    // Chỉ khách đã mua mới được gửi giấy tờ (chặn tài khoản ảo)
    const duocGui = coDon && !!user.ngaySinh && (!user.xacMinhNgaySinh || user.xacMinhNgaySinh === 'tu-choi');

    const chon = async (e) => {
        const file = e.target.files[0];
        e.target.value = '';
        if (!file) return;
        if (!file.type.startsWith('image/')) return setLoi('Vui lòng chọn file ảnh (JPG, PNG...)');
        try {
            setAnh(await thuNhoAnh(file));
            setLoi('');
        } catch {
            setLoi('Không đọc được ảnh này, vui lòng chọn ảnh khác');
        }
    };
    // Nhận email chúc mừng sinh nhật: máy chủ xác nhận bằng mã đơn đã mua rồi mới lưu ngày + tháng sinh (api/sinh-nhat.js)
    const [dangLuuEmail, setDangLuuEmail] = useState(false);
    const [loiEmail, setLoiEmail] = useState('');
    const doiEmailSN = async (bat) => {
        setDangLuuEmail(true);
        setLoiEmail('');
        const kq = await datEmailSinhNhat(donCuaToi.filter((d) => !d.quaTang).slice(0, 20).map((d) => d.ma), user.ngaySinh, bat);
        setDangLuuEmail(false);
        if (kq.ok) capNhatHoSo({ emailSinhNhat: bat });
        else setLoiEmail('Chưa lưu được, bạn thử lại sau nhé');
    };
    const gui = () => {
        if (!anh) return setLoi('Vui lòng chọn ảnh giấy tờ');
        if (!dongY) return setLoi('Vui lòng tick đồng ý để gửi ảnh');
        const kq = guiMinhChungNgaySinh(anh);
        if (!kq.ok) return setLoi(kq.loi);
        setAnh('');
        setDongY(false);
    };

    return (
        <div className="overflow-hidden rounded-2xl border border-pink-100 bg-linear-to-br from-[#fdf2f8] to-white">
            {/* BANNER POSTER tông hồng: nền hồng đậm → hồng tím, giấy màu + bóng bay + sao, chữ trắng to viền hồng;
                bên phải là "phiếu" GIẢM 30% nghiêng; trạng thái xác minh là nhãn trắng góc trên */}
            <div className="relative overflow-hidden bg-linear-to-br from-[#ec4899] via-[#f472b6] to-[#c026d3] px-5 py-5 text-white sm:px-6">
                <span className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-white/20 blur-2xl" aria-hidden="true" />
                <span className="pointer-events-none absolute -bottom-20 left-1/3 h-44 w-44 rounded-full bg-[#fde68a]/25 blur-2xl" aria-hidden="true" />
                {[['left-[46%] top-3', '#fde047'], ['left-[58%] bottom-4', '#ffffff'], ['left-[38%] bottom-6', '#a5f3fc'], ['right-[30%] top-5', '#ffffff']].map(([v, m], i) => (
                    <span key={v} className={`sao-lap-lanh pointer-events-none absolute ${v}`} style={{ animationDelay: `${-i * 0.5}s` }} aria-hidden="true">
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5"><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6Z" fill={m} /></svg>
                    </span>
                ))}
                <svg viewBox="0 0 40 90" className="bong-bay pointer-events-none absolute right-[34%] top-2 hidden h-16 w-7 sm:block" aria-hidden="true">
                    <path d="M20 52c-1 10 4 16-1 24" stroke="#ffffffb3" strokeWidth="1.2" fill="none" />
                    <ellipse cx="20" cy="24" rx="16" ry="20" fill="#fde047" />
                    <ellipse cx="14" cy="16" rx="4" ry="6" fill="#fff" opacity="0.5" />
                </svg>
                <div className="relative flex flex-wrap items-center justify-between gap-4">
                    <div className="min-w-0">
                        <p className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.25em] text-white/90">
                            🎂 Quà sinh nhật
                            {tt && <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold normal-case tracking-normal text-pink-600 shadow-sm">{tt.icon} {tt.chu}</span>}
                        </p>
                        <h3 className="mt-1 font-sticker text-3xl font-extrabold leading-tight text-white [-webkit-text-stroke:4px_#be185d] [paint-order:stroke_fill] drop-shadow-[0_3px_0_rgb(131_24_67/0.45)] sm:text-4xl">
                            Xác minh ngày sinh
                        </h3>
                        <p className="mt-1 max-w-md text-sm font-medium text-white/95">
                            Nhận quà trong <b className="text-[#fde047]">tuần sinh nhật</b> (7 ngày kể từ ngày sinh). Mỗi người chỉ xác minh cho 1 tài khoản.
                        </p>
                    </div>
                    {/* Phiếu GIẢM 30% nghiêng, nền trắng chữ hồng */}
                    <div className="relative flex-none -rotate-6 rounded-2xl bg-white px-5 py-2.5 text-center shadow-[0_12px_24px_-10px_rgb(131_24_67/0.7)] ring-4 ring-white/40 [mask-image:radial-gradient(circle_at_0_50%,transparent_8px,black_9px),radial-gradient(circle_at_100%_50%,transparent_8px,black_9px)] [mask-composite:intersect] [-webkit-mask-composite:source-in]">
                        <p className="font-sticker text-xs font-extrabold uppercase leading-none text-pink-500">Voucher giảm</p>
                        <p className="font-sticker text-5xl font-extrabold leading-none text-[#ec4899] drop-shadow-[0_2px_0_#fbcfe8]">{GIAM_SINH_NHAT}%</p>
                        <p className="text-[11px] font-bold text-pink-600">+ tặng 1 mẫu web</p>
                    </div>
                </div>
            </div>
            <div className="p-4 sm:p-5">

            {/* ĐIỀU KIỆN NHẬN QUÀ: khung nổi bật, mỗi điều kiện 1 dòng có dấu tích xanh (đạt) / vòng xám (chưa đạt) */}
            <div className="rounded-xl bg-white p-3 ring-2 ring-pink-200">
                <p className="text-xs font-extrabold uppercase tracking-wider text-pink-600">Điều kiện nhận quà sinh nhật</p>
                <ul className="mt-2 space-y-1.5">
                    {dieuKien.map((d) => (
                        <li key={d.chu} className={`flex items-center gap-2 text-sm ${d.dat ? 'font-semibold text-emerald-700' : 'text-slate-500'}`}>
                            <span className={`flex h-5 w-5 flex-none items-center justify-center rounded-full text-[11px] font-black ${d.dat ? 'bg-emerald-500 text-white' : 'border-2 border-slate-300'}`} aria-hidden="true">
                                {d.dat ? '✓' : ''}
                            </span>
                            {d.chu}
                            <span className="sr-only">{d.dat ? '(đã đạt)' : '(chưa đạt)'}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {!coDon && <p className="mt-3 text-sm font-medium text-slate-600">Bạn cần mua ít nhất 1 mẫu website trước, sau đó mới gửi giấy tờ xác minh ngày sinh được.</p>}
            {coDon && !user.ngaySinh && <p className="mt-3 text-sm font-medium text-slate-600">Nhập và lưu ngày sinh ở trên trước, sau đó gửi giấy tờ để xác minh.</p>}
            {user.xacMinhNgaySinh === 'cho-duyet' && <p className="mt-3 text-sm text-amber-700">Đội ngũ đã nhận ảnh giấy tờ, sẽ kiểm tra trong 1–2 ngày làm việc. Kiểm tra xong ảnh sẽ được xóa.</p>}
            {user.xacMinhNgaySinh === 'da-duyet' && <p className="mt-3 text-sm text-emerald-700">Ngày sinh của bạn đã được xác minh. Hẹn gặp bạn vào sinh nhật với món quà nhỏ nhé!</p>}
            {user.xacMinhNgaySinh === 'tu-choi' && (
                <p className="mt-3 text-sm text-red-600">
                    Lý do: {user.lyDoTuChoi || 'Ảnh không hợp lệ'}. Bạn có thể sửa ngày sinh (nếu nhập sai) rồi gửi lại ảnh khác.
                </p>
            )}

            {coDon && user.ngaySinh && (
                <div className="mt-3">
                    <label className="flex cursor-pointer items-start gap-2 text-sm text-slate-700">
                        <input type="checkbox" checked={!!user.emailSinhNhat} disabled={dangLuuEmail} onChange={(e) => doiEmailSN(e.target.checked)} className="mt-0.5 h-4 w-4 accent-pink-600" />
                        <span>
                            Gửi email chúc mừng cho tôi vào ngày sinh nhật
                            <span className="block text-xs text-slate-500">Gửi tới {user.email}. Website Design chỉ lưu tên, email và ngày tháng sinh để gửi lời chúc.</span>
                        </span>
                    </label>
                    {loiEmail && <p role="alert" className="mt-1 text-xs font-medium text-red-600">{loiEmail}</p>}
                </div>
            )}

            {duocGui && (
                <div className="mt-4 grid gap-4 sm:grid-cols-[10rem_minmax(0,1fr)]">
                    {/* Ô chọn ảnh / xem trước */}
                    <label className="relative flex aspect-[4/3] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-pink-200 bg-white text-center text-xs font-semibold text-pink-600 transition hover:border-pink-400">
                        {anh ? (
                            <img src={anh} alt="Ảnh giấy tờ đã chọn" className="absolute inset-0 h-full w-full object-cover" />
                        ) : (
                            <>
                                <svg viewBox="0 0 24 24" className="mb-1 h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M4 7h3l2-3h6l2 3h3v12H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
                                </svg>
                                Chọn ảnh giấy tờ
                            </>
                        )}
                        <input type="file" accept="image/*" onChange={chon} className="sr-only" />
                    </label>
                    <div className="space-y-2 text-sm text-slate-600">
                        <p>
                            Dùng <b>CCCD, giấy khai sinh, bằng lái hoặc thẻ sinh viên</b>, chụp rõ <b>họ tên và ngày sinh</b> trùng với tài khoản.
                        </p>
                        <p className="text-xs text-slate-500">
                            🔒 Nên che số giấy tờ, ảnh chân dung và địa chỉ, chỉ cần thấy họ tên + ngày sinh. Ảnh chỉ dùng để xác minh và bị xóa ngay sau khi duyệt.
                        </p>
                        <label className="flex cursor-pointer items-start gap-2 text-xs text-slate-600">
                            <input type="checkbox" checked={dongY} onChange={(e) => setDongY(e.target.checked)} className="mt-0.5 h-4 w-4 accent-pink-600" />
                            Tôi đồng ý gửi ảnh này cho Website Design để xác minh ngày sinh.
                        </label>
                        {loi && <p className="text-xs font-medium text-red-600">{loi}</p>}
                        <button type="button" onClick={gui} className="rounded-xl bg-linear-to-r from-[#ec4899] to-[#f97316] px-5 py-2 text-sm font-bold text-white transition hover:brightness-110 active:scale-95">
                            Gửi xác minh
                        </button>
                    </div>
                </div>
            )}
            </div>
        </div>
    );
}

export default XacMinhNgaySinh;
