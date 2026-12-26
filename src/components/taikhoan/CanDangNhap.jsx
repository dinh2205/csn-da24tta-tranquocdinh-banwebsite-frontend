import { Navigate, useLocation } from 'react-router-dom';
import { useTaiKhoan } from '../../context/TaiKhoanContext';

function CanDangNhap({ children, thongBao = 'Vui lòng đăng nhập để tiếp tục.' }) {
  const { user } = useTaiKhoan();
  const { pathname } = useLocation();

  if (!user) return <Navigate to="/dang-nhap" replace state={{ from: pathname, thongBao }} />;
  return children;
}

export default CanDangNhap;
