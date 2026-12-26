import { lazy, Suspense } from 'react'
import type { ComponentType } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './layout/MainLayout'
import TrangChu from './pages/TrangChu/TrangChu'
const GioiThieu = lazy(() => import('./pages/GioiThieu/GioiThieu'))
const HoTro = lazy(() => import('./pages/HoTro/HoTro'))
const LienHe = lazy(() => import('./pages/LienHe/LienHe'))
const ChinhSach = lazy(() => import('./pages/ChinhSach/ChinhSach'))
const MauWeb = lazy(() => import('./pages/MauWeb/MauWeb'))
const ChiTietMau = lazy(() => import('./pages/ChiTietMau/ChiTietMau'))
const DangNhap = lazy(() => import('./pages/DangNhap/DangNhap'))
const DangNhapQuanTri = lazy(() => import('./pages/DangNhap/DangNhapQuanTri'))
const DangKy = lazy(() => import('./pages/DangKy/DangKy'))
const XemDemo = lazy(() => import('./pages/XemDemo/XemDemo'))
const DonHang = lazy(() => import('./pages/DonHang/DonHang'))
const TaiKhoanLayout = lazy(() => import('./layout/TaiKhoanLayout'))
const TongQuan = lazy(() => import('./pages/TaiKhoan/TongQuan'))
const ThongTinCaNhan = lazy(() => import('./pages/TaiKhoan/ThongTinCaNhan'))
const YeuThich = lazy(() => import('./pages/TaiKhoan/YeuThich'))
const YeuCauDichVu = lazy(() => import('./pages/TaiKhoan/YeuCauDichVu'))
const GioHang = lazy(() => import('./pages/GioHang/GioHang'))
const NhanMau = lazy(() => import('./pages/NhanMau/NhanMau'))
import CanDangNhap from './components/taikhoan/CanDangNhap'
import DangXuat from './components/taikhoan/DangXuat'
const AdminLayout = lazy(() => import('./layout/AdminLayout'))
const TongQuanQuanTri = lazy(() => import('./pages/QuanTri/TongQuanQuanTri'))
const QuanLyMau = lazy(() => import('./pages/QuanTri/QuanLyMau'))
const QuanLyDon = lazy(() => import('./pages/QuanTri/QuanLyDon'))
const QuanLyKhach = lazy(() => import('./pages/QuanTri/QuanLyKhach'))
const QuanLyYeuCau = lazy(() => import('./pages/QuanTri/QuanLyYeuCau'))
const QuanLyPhieu = lazy(() => import('./pages/QuanTri/QuanLyPhieu'))
const QuanLyKhuyenMai = lazy(() => import('./pages/QuanTri/QuanLyKhuyenMai'))

const DangTai = () => (
  <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-label="Đang tải">
    <span className="h-9 w-9 animate-spin rounded-full border-4 border-sky-200 border-t-sky-500" />
  </div>
)
const T = (C: ComponentType) => (
  <Suspense fallback={<DangTai />}>
    <C />
  </Suspense>
)

function App() {
  return (
    <Routes>
      <Route path="mau-website/:id/demo" element={T(XemDemo)} />
      <Route path="admin/dang-nhap" element={T(DangNhapQuanTri)} />
      <Route path="dang-nhap" element={T(DangNhap)} />
      <Route path="dang-ky" element={T(DangKy)} />
      <Route path="admin" element={T(AdminLayout)}>
        <Route index element={T(TongQuanQuanTri)} />
        <Route path="mau-website" element={T(QuanLyMau)} />
        <Route path="don-hang" element={T(QuanLyDon)} />
        <Route path="khach-hang" element={T(QuanLyKhach)} />
        <Route path="yeu-cau-dich-vu" element={T(QuanLyYeuCau)} />
        <Route path="phieu-ho-tro" element={T(QuanLyPhieu)} />
        <Route path="khuyen-mai" element={T(QuanLyKhuyenMai)} />
      </Route>
      <Route element={<MainLayout />}>
        <Route index element={<TrangChu />} />
        <Route path="gioi-thieu" element={T(GioiThieu)} />
        <Route path="ho-tro" element={T(HoTro)} />
        <Route path="lien-he" element={T(LienHe)} />
        <Route path="chinh-sach" element={<Navigate to="/chinh-sach/dieu-khoan" replace />} />
        <Route path="chinh-sach/:loai" element={T(ChinhSach)} />
        <Route path="don-hang" element={<Navigate to="/tai-khoan/don-hang" replace />} />
        <Route path="mau-website" element={T(MauWeb)} />
        <Route path="mau-website/:id" element={T(ChiTietMau)} />
        <Route path="gio-hang" element={T(GioHang)} />
        <Route path="nhan-mau/:ma" element={T(NhanMau)} />
        <Route path="thanh-toan" element={<Navigate to="/gio-hang" replace />} />
        <Route path="tai-khoan" element={<CanDangNhap>{T(TaiKhoanLayout)}</CanDangNhap>}>
          <Route index element={T(TongQuan)} />
          <Route path="thong-tin" element={T(ThongTinCaNhan)} />
          <Route path="don-hang" element={T(DonHang)} />
          <Route path="yeu-thich" element={T(YeuThich)} />
          <Route path="yeu-cau-dich-vu" element={T(YeuCauDichVu)} />
        </Route>
        <Route path="khach-hang" element={<Navigate to="/tai-khoan/don-hang" replace />} />
        <Route path="dang-xuat" element={<DangXuat />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
export default App
