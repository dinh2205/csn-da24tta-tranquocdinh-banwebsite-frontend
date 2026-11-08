import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { GOOGLE_CLIENT_ID, dangNhapGoogle, napSanSdk } from '../../utils/dangNhapNgoai';

// Dòng "hoặc" + nút Google, dùng ở trang Đăng nhập và Đăng ký
function NutGoogle() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { dangNhapMangXaHoi } = useTaiKhoan();
  const [dangChay, setDangChay] = useState(false);
  const [baoLoi, setBaoLoi] = useState('');

  useEffect(napSanSdk, []);

  const bam = async () => {
    setBaoLoi('');
    if (!GOOGLE_CLIENT_ID) return setBaoLoi('Đăng nhập bằng Google chưa được cấu hình mã ứng dụng.');
    setDangChay(true);
    try {
      const hoSo = await dangNhapGoogle();
      if (!hoSo) return; // người dùng đóng cửa sổ
      const kq = dangNhapMangXaHoi({ ...hoSo, nguon: 'google' });
      if (!kq.ok) return setBaoLoi(kq.loi);
      navigate(state?.from ?? '/tai-khoan', { replace: true });
    } catch (e) {
      setBaoLoi(e.message);
    } finally {
      setDangChay(false);
    }
  };

  return (
    <>
      <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
        <span className="h-px flex-1 bg-slate-200" />
        hoặc
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <button
        type="button"
        onClick={bam}
        disabled={dangChay}
        className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-300 py-3 text-sm font-bold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50 disabled:cursor-wait disabled:opacity-60"
      >
        <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 16.02-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.29 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
        </svg>
        {dangChay ? 'Đang mở...' : 'Tiếp tục với Google'}
      </button>

      {baoLoi && (
        <p role="alert" className="mt-3 text-center text-xs text-red-500">
          {baoLoi}
        </p>
      )}
    </>
  );
}

export default NutGoogle;
