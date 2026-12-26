import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useTaiKhoan } from '../../context/TaiKhoanContext';

function DangXuat() {
  const { dangXuat } = useTaiKhoan();

  useEffect(() => {
    dangXuat();
  }, [dangXuat]);

  return <Navigate to="/" replace />;
}

export default DangXuat;
