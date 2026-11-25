import { useState } from 'react';
import Icon from '../../components/chung/Icon';
import TruongNhap from '../../components/bieumau/TruongNhap';
import TruongMatKhau from '../../components/bieumau/TruongMatKhau';
import DoManhMatKhau from '../../components/bieumau/DoManhMatKhau';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import TieuDeTrang from './TieuDeTrang';
import XacMinhNgaySinh from './XacMinhNgaySinh';

const ICON_NGUOI = 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4.5 20a7.5 7.5 0 0 1 15 0';
const ICON_MAY_ANH = 'M4 8h3l2-3h6l2 3h3v11H4V8ZM12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z';

// Ảnh đại diện lưu vào localStorage (giới hạn ~5MB cho cả trang): nhận mọi loại, mọi cỡ ảnh,
// sau đó thu nhỏ còn tối đa 400px và nén WebP (~20-40KB) rồi mới lưu
const CANH_TOI_DA = 400;
const matKhauBanDau = { cu: '', moi: '', xacNhan: '' };

// Điều kiện mật khẩu mới: [nội dung, đã đạt chưa]
const dieuKienMatKhau = ({ cu, moi }) => [
    ['Ít nhất 8 ký tự', moi.length >= 8],
    ['Có chữ hoa và chữ thường', /[a-z]/.test(moi) && /[A-Z]/.test(moi)],
    ['Có số và ký tự đặc biệt', /\d/.test(moi) && /[^A-Za-z0-9]/.test(moi)],
    ['Không trùng mật khẩu hiện tại', moi !== '' && moi !== cu],
];

// Hai khung Hồ sơ và Đổi mật khẩu: nền trắng
const KHUNG = 'rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10';

// Dòng báo xanh sau khi bấm lưu: có dấu tích và hiệu ứng trượt xuống (tb-truot trong index.css)
function BaoThanhCong({ chu }) {
    if (!chu) return null;
    return (
        <p role="status" className="tb-truot flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
            <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-emerald-500 text-white">
                <Icon d="M5 12.5l4.5 4.5L19 7.5" className="h-3.5 w-3.5" strokeWidth={3} />
            </span>
            {chu}
        </p>
    );
}

// Tài khoản → Thông tin cá nhân (/tai-khoan/thong-tin): ảnh đại diện, hồ sơ, đổi mật khẩu
function ThongTinCaNhan() {
    // đổi tên doiMatKhau → luuMatKhauMoi vì trang này đã có hàm doiMatKhau (sửa ô nhập) bên dưới
    const { user, capNhatHoSo, doiMatKhau: luuMatKhauMoi } = useTaiKhoan();
    // Điền sẵn thông tin hiện có của tài khoản
    const [hoSo, setHoSo] = useState({
        hoTen: user.hoTen,
        sdt: user.sdt ?? '',
        ngaySinh: user.ngaySinh ?? '',
        gioiTinh: user.gioiTinh ?? '',
    });
    const [loiHoSo, setLoiHoSo] = useState({});
    const [baoHoSo, setBaoHoSo] = useState('');
    const [anh, setAnh] = useState(user.anh ?? ''); // ảnh dạng chuỗi data:image/... để lưu được vào localStorage

    const [matKhau, setMatKhau] = useState(matKhauBanDau);
    const [loiMatKhau, setLoiMatKhau] = useState({});
    const [baoMatKhau, setBaoMatKhau] = useState('');
    // Tài khoản đăng nhập bằng Google (không có mật khẩu): khóa các ô đổi mật khẩu, không cho điền
    const khoaMatKhau = !user.coMatKhau;

    // Sửa 1 ô: cập nhật giá trị, xóa lỗi của ô đó và ẩn dòng báo cũ
    const doiHoSo = (truong) => (e) => {
        setHoSo({ ...hoSo, [truong]: e.target.value });
        setLoiHoSo({ ...loiHoSo, [truong]: '' });
        setBaoHoSo('');
    };
    const doiMatKhau = (truong) => (e) => {
        setMatKhau({ ...matKhau, [truong]: e.target.value });
        setLoiMatKhau({ ...loiMatKhau, [truong]: '' });
        setBaoMatKhau('');
    };

    // Chọn ảnh: vẽ ảnh lên canvas thu nhỏ rồi xuất chuỗi data:image/... để vừa xem trước vừa lưu được.
    // Bấm "Lưu thay đổi" mới lưu thật
    const chonAnh = (e) => {
        const file = e.target.files[0];
        e.target.value = ''; // chọn lại đúng ảnh cũ vẫn chạy onChange
        if (!file) return;
        const url = URL.createObjectURL(file);
        const hinh = new Image();
        hinh.onload = () => {
            const tiLe = Math.min(1, CANH_TOI_DA / Math.max(hinh.width, hinh.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(hinh.width * tiLe);
            canvas.height = Math.round(hinh.height * tiLe);
            canvas.getContext('2d').drawImage(hinh, 0, 0, canvas.width, canvas.height);
            URL.revokeObjectURL(url);
            setAnh(canvas.toDataURL('image/webp', 0.85));
            setLoiHoSo({ ...loiHoSo, anh: '' });
            setBaoHoSo('');
        };
        hinh.onerror = () => {
            URL.revokeObjectURL(url);
            setLoiHoSo({ ...loiHoSo, anh: 'Không đọc được ảnh này, vui lòng chọn ảnh khác' });
        };
        hinh.src = url;
    };

    const luuHoSo = (e) => {
        e.preventDefault();
        const l = {};
        if (!hoSo.hoTen.trim()) l.hoTen = 'Vui lòng nhập họ và tên';
        if (hoSo.sdt && !/^0\d{9}$/.test(hoSo.sdt)) l.sdt = 'Gồm 10 số, bắt đầu bằng 0';
        setLoiHoSo(l);
        if (Object.keys(l).length > 0) return;
        const kq = capNhatHoSo({ ...hoSo, hoTen: hoSo.hoTen.trim(), anh });
        if (kq.ok) setBaoHoSo('Đã lưu thông tin cá nhân.');
        else setLoiHoSo({ [kq.truong ?? 'anh']: kq.loi });
    };

    const luuMatKhau = (e) => {
        e.preventDefault();
        const l = {};
        if (khoaMatKhau) return;
        if (!matKhau.cu) l.cu = 'Vui lòng nhập mật khẩu hiện tại';
        if (matKhau.moi.length < 8) l.moi = 'Mật khẩu mới tối thiểu 8 ký tự';
        else if (matKhau.moi === matKhau.cu) l.moi = 'Mật khẩu mới phải khác mật khẩu hiện tại';
        if (matKhau.xacNhan !== matKhau.moi) l.xacNhan = 'Mật khẩu xác nhận không khớp';
        setLoiMatKhau(l);
        if (Object.keys(l).length > 0) return;
        // Kiểm tra mật khẩu hiện tại có đúng với tài khoản không
        const kq = luuMatKhauMoi(matKhau.cu, matKhau.moi);
        if (!kq.ok) {
            setLoiMatKhau({ cu: kq.loi });
            return;
        }
        setMatKhau(matKhauBanDau);
        setBaoMatKhau('Đã đổi mật khẩu.');
    };

    return (
        <div className="space-y-6">
            <TieuDeTrang mau="xam" ten="Thông tin cá nhân" />

            {/* 1. HỒ SƠ: máy tính chia 2 cột (ảnh đại diện | form), điện thoại xếp dọc */}
            <form onSubmit={luuHoSo} noValidate className={`grid gap-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10 ${KHUNG}`}>
                {/* 1.1 Ảnh đại diện */}
                <div className="flex flex-col items-center gap-3 text-center">
                    <span className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-white ring-4 ring-blue-100 shadow-lg shadow-blue-500/20">
                        {anh ? <img src={anh} alt="Ảnh đại diện" className="h-full w-full object-cover" /> : <Icon d={ICON_NGUOI} className="h-12 w-12" strokeWidth={1.6} />}
                    </span>
                    {/* label bọc input file ẩn: bấm chữ "Chọn ảnh" là mở hộp chọn file */}
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-blue-200 px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50">
                        <Icon d={ICON_MAY_ANH} />
                        Chọn ảnh
                        <input type="file" accept="image/*" onChange={chonAnh} className="hidden" />
                    </label>
                    {loiHoSo.anh && <p className="text-xs text-red-500">{loiHoSo.anh}</p>}
                </div>

                {/* 1.2 Form hồ sơ */}
                <div className="space-y-4">
                    <BaoThanhCong chu={baoHoSo} />
                    <TruongNhap id="hoTen" nhan="Họ và tên *" value={hoSo.hoTen} onChange={doiHoSo('hoTen')} loi={loiHoSo.hoTen} placeholder="Nguyễn Văn A" autoComplete="name" />
                    <div className="grid gap-4 sm:grid-cols-2">
                        {/* Email là tên đăng nhập nên không cho sửa */}
                        <TruongNhap id="email" nhan="Email (tên đăng nhập)" type="email" value={user.email} disabled />
                        <TruongNhap id="sdt" nhan="Số điện thoại" type="tel" value={hoSo.sdt} onChange={doiHoSo('sdt')} loi={loiHoSo.sdt} placeholder="09xx xxx xxx" autoComplete="tel" />
                        {/* Ngày sinh chỉ đặt 1 lần: đã có thì khóa (chống đổi ngày sinh để lấy voucher sinh nhật) */}
                        <div>
                            {user.ngaySinh && user.xacMinhNgaySinh !== 'tu-choi' ? (
                                <TruongNhap id="ngaySinh" nhan="Ngày sinh" value={user.ngaySinh.split('-').reverse().join('/')} disabled />
                            ) : (
                                <TruongNhap id="ngaySinh" nhan="Ngày sinh" type="date" value={hoSo.ngaySinh} onChange={doiHoSo('ngaySinh')} loi={loiHoSo.ngaySinh} />
                            )}
                            <p className="mt-1 text-xs text-slate-500">{user.ngaySinh && user.xacMinhNgaySinh !== 'tu-choi' ? 'Ngày sinh đã đặt, cần sửa vui lòng liên hệ hỗ trợ.' : 'Chỉ đặt được 1 lần, hãy nhập đúng như trên giấy tờ.'}</p>
                        </div>
                        <div>
                            <label htmlFor="gioiTinh" className="mb-1.5 block text-sm font-medium text-slate-700">
                                Giới tính
                            </label>
                            <select
                                id="gioiTinh"
                                value={hoSo.gioiTinh}
                                onChange={doiHoSo('gioiTinh')}
                                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                            >
                                <option value="">Chọn giới tính</option>
                                <option value="nam">Nam</option>
                                <option value="nu">Nữ</option>
                                <option value="khac">Khác</option>
                            </select>
                        </div>
                    </div>
                    <XacMinhNgaySinh />
                    <div className="flex justify-end">
                        <button type="submit" className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700">
                            Lưu thay đổi
                        </button>
                    </div>
                </div>
            </form>

            {/* 2. ĐỔI MẬT KHẨU */}
            {/* Máy tính: tiêu đề + lời khuyên bên trái, 3 ô xếp dọc bên phải. Điện thoại: xếp dọc hết */}
            <form onSubmit={luuMatKhau} noValidate className={KHUNG}>
                <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-10">
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">Đổi mật khẩu</h2>
                        <p className="mt-1 text-sm text-slate-500">Mật khẩu mạnh giúp bảo vệ tài khoản của bạn.</p>
                        {/* Điều kiện mật khẩu: mỗi dòng 1 vòng tròn, đạt thì chuyển dấu tích xanh */}
                        <ul className="mt-5 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
                            {dieuKienMatKhau(matKhau).map(([chu, dat]) => (
                                <li key={chu} className={`flex items-center gap-3 font-medium ${dat ? 'text-emerald-700' : 'text-slate-600'}`}>
                                    <span
                                        className={`flex h-5 w-5 flex-none items-center justify-center rounded-full border-2 transition ${dat ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300 bg-white'}`}
                                    >
                                        {dat && <Icon d="M5 12.5l4.5 4.5L19 7.5" className="h-3 w-3" strokeWidth={3} />}
                                    </span>
                                    {chu}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="max-w-md space-y-4">
                        <BaoThanhCong chu={baoMatKhau} />
                        {khoaMatKhau && (
                            <p className="text-sm text-slate-500">Tài khoản này đăng nhập bằng Google nên không có mật khẩu riêng.</p>
                        )}
                        <TruongMatKhau id="matKhauCu" nhan="Mật khẩu hiện tại" value={matKhau.cu} onChange={doiMatKhau('cu')} loi={loiMatKhau.cu} autoComplete="current-password" disabled={khoaMatKhau} />
                        <div>
                            <TruongMatKhau id="matKhauMoi" nhan="Mật khẩu mới" value={matKhau.moi} onChange={doiMatKhau('moi')} loi={loiMatKhau.moi} autoComplete="new-password" disabled={khoaMatKhau} />
                            <DoManhMatKhau matKhau={matKhau.moi} />
                        </div>
                        <TruongMatKhau id="xacNhan" nhan="Xác nhận mật khẩu mới" value={matKhau.xacNhan} onChange={doiMatKhau('xacNhan')} loi={loiMatKhau.xacNhan} autoComplete="new-password" disabled={khoaMatKhau} />
                        <button type="submit" disabled={khoaMatKhau} className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300">
                            Cập nhật mật khẩu
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default ThongTinCaNhan;
