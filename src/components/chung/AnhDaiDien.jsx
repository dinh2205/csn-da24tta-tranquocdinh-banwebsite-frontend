import { useState } from 'react';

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
