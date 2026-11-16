import { useState } from 'react';

// Ảnh đại diện tròn: có ảnh thì hiện ảnh, chưa có thì hiện chữ cái đầu của tên (chữ cuối trong họ tên, vd "Định")
// className: cỡ vòng tròn + cỡ chữ, vd "h-9 w-9 text-sm"
// Ảnh Google (lh3.googleusercontent.com) hay bị chặn khi trình duyệt gửi kèm địa chỉ trang → referrerPolicy="no-referrer";
// ảnh vẫn lỗi (hết hạn, mất mạng) thì quay về chữ cái đầu thay vì hiện chữ alt bị cắt
function AnhDaiDien({ user, className = 'h-10 w-10 text-base' }) {
  const chuDau = user.hoTen.trim().split(' ').pop().charAt(0).toUpperCase();
  const [anhLoi, setAnhLoi] = useState('');
  const coAnh = user.anh && anhLoi !== user.anh;

  return (
    <span className={`flex flex-none items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 font-bold text-white ${className}`}>
      {coAnh ? <img src={user.anh} alt="" referrerPolicy="no-referrer" onError={() => setAnhLoi(user.anh)} className="h-full w-full object-cover" /> : chuDau}
    </span>
  );
}

export default AnhDaiDien;
