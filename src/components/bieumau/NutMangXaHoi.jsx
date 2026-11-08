import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { FACEBOOK_APP_ID, GOOGLE_CLIENT_ID, dangNhapFacebook, dangNhapGoogle, napSanSdk } from '../../utils/dangNhapNgoai';

function LogoGoogle({ className }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 16.02-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.29 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

function LogoFacebook({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#1877F2" d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.03 4.39 11.02 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.95.93-1.95 1.88v2.27h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07Z" />
    </svg>
  );
}

const CAC_NGUON = [
  { id: 'google', ten: 'Google', Logo: LogoGoogle, ma: GOOGLE_CLIENT_ID, dangNhap: dangNhapGoogle },
  { id: 'facebook', ten: 'Facebook', Logo: LogoFacebook, ma: FACEBOOK_APP_ID, dangNhap: dangNhapFacebook },
];

// Dòng "hoặc" + 2 nút Google, Facebook, dùng ở trang Đăng nhập và Đăng ký
function NutMangXaHoi() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { dangNhapMangXaHoi } = useTaiKhoan();
  const [dangChay, setDangChay] = useState(null); // nguồn đang mở cửa sổ đăng nhập
  const [baoLoi, setBaoLoi] = useState('');

  useEffect(napSanSdk, []);

  const bam = async (n) => {
    setBaoLoi('');
    if (!n.ma) return setBaoLoi(`Đăng nhập bằng ${n.ten} chưa được cấu hình mã ứng dụng.`);
    setDangChay(n.id);
    try {
      const hoSo = await n.dangNhap();
      if (!hoSo) return; // người dùng đóng cửa sổ
      const kq = dangNhapMangXaHoi({ ...hoSo, nguon: n.id });
      if (!kq.ok) return setBaoLoi(kq.loi);
      navigate(state?.from ?? '/tai-khoan', { replace: true });
    } catch (e) {
      setBaoLoi(e.message);
    } finally {
      setDangChay(null);
    }
  };

  return (
    <>
      <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
        <span className="h-px flex-1 bg-slate-200" />
        hoặc tiếp tục với
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        {CAC_NGUON.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={() => bam(n)}
            disabled={dangChay !== null}
            className="flex items-center justify-center gap-2.5 rounded-xl border border-slate-300 py-3 text-sm font-bold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50 disabled:cursor-wait disabled:opacity-60"
          >
            <n.Logo className="h-5 w-5" />
            {dangChay === n.id ? 'Đang mở...' : n.ten}
          </button>
        ))}
      </div>

      {baoLoi && (
        <p role="alert" className="mt-3 text-center text-xs text-red-500">
          {baoLoi}
        </p>
      )}
    </>
  );
}

export default NutMangXaHoi;
