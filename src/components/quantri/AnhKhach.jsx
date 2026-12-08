import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { anhKhachMau } from '../../data/khachMau';

// Ảnh đại diện khách ở trang quản trị: ảnh trong tài khoản → ảnh khách mẫu → chữ cái đầu của tên
function AnhKhach({ email, ten = '', className = 'h-9 w-9' }) {
    const { taiKhoan } = useTaiKhoan();
    const anh = (email && taiKhoan.find((t) => t.email === email)?.anh) || anhKhachMau(email);
    if (anh) return <img src={anh} alt="" className={`flex-none rounded-full object-cover ring-1 ring-white/15 ${className}`} />;
    return (
        <span className={`grid flex-none place-items-center rounded-full bg-blue-600 text-sm font-bold text-white ${className}`} aria-hidden="true">
            {ten.trim().split(/\s+/).at(-1)?.[0]?.toUpperCase() ?? '?'}
        </span>
    );
}

export default AnhKhach;
