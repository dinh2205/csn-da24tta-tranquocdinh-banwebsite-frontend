import { lazy, Suspense } from 'react'
import type { ComponentType } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './layout/MainLayout'
import TrangChu from './pages/TrangChu/TrangChu'
const GioiThieu = lazy(() => import('./pages/GioiThieu/GioiThieu'))
const HoTro = lazy(() => import('./pages/HoTro/HoTro'))
const LienHe = lazy(() => import('./pages/LienHe/LienHe'))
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
import CanDangNhap from './components/chung/CanDangNhap'
import DangXuat from './components/chung/DangXuat'
const AdminLayout = lazy(() => import('./layout/AdminLayout'))
const TongQuanQuanTri = lazy(() => import('./pages/QuanTri/TongQuanQuanTri'))
const QuanLyMau = lazy(() => import('./pages/QuanTri/QuanLyMau'))
const QuanLyDon = lazy(() => import('./pages/QuanTri/QuanLyDon'))
const QuanLyKhach = lazy(() => import('./pages/QuanTri/QuanLyKhach'))
const QuanLyYeuCau = lazy(() => import('./pages/QuanTri/QuanLyYeuCau'))
const QuanLyPhieu = lazy(() => import('./pages/QuanTri/QuanLyPhieu'))
const QuanLyKhuyenMai = lazy(() => import('./pages/QuanTri/QuanLyKhuyenMai'))

// Tách code theo trang (lazy): Trang chủ tải ngay, các trang khác chỉ tải khi mở tới → file JS đầu nhẹ hơn, web mở nhanh hơn
// Đang tải trang: vòng xoay nhỏ giữa màn hình (header / menu vẫn giữ nguyên)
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
      {/* Xem demo: toàn màn hình, không có header / footer */}
      <Route path="mau-website/:id/demo" element={T(XemDemo)} />
      {/* Trang quản trị: khung riêng (AdminLayout), chỉ tài khoản admin vào được */}
      {/* Đăng nhập quản trị: trang riêng nền tối giống màn hình khởi động */}
      <Route path="admin/dang-nhap" element={T(DangNhapQuanTri)} />
      {/* Đăng nhập / Đăng ký: trang riêng toàn màn hình, không có header / menu / footer */}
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
        {/* /don-hang (link cũ): chuyển vào trang đơn hàng trong tài khoản (chưa đăng nhập thì sang trang Đăng nhập) */}
        <Route path="don-hang" element={<Navigate to="/tai-khoan/don-hang" replace />} />
        <Route path="mau-website" element={T(MauWeb)} />
        <Route path="mau-website/:id" element={T(ChiTietMau)} />
        {/* Giỏ hàng + thanh toán chung 1 trang (3 bước). Chưa đăng nhập vẫn xem giỏ được, bấm thanh toán mới cần đăng nhập */}
        <Route path="gio-hang" element={T(GioHang)} />
        {/* Nút trong email xác nhận thanh toán dẫn tới đây: tải mã nguồn theo mã đơn, không cần đăng nhập */}
        <Route path="nhan-mau/:ma" element={T(NhanMau)} />
        <Route path="thanh-toan" element={<Navigate to="/gio-hang" replace />} />
        {/* Khu tài khoản: phải đăng nhập (CanDangNhap). Menu bên trái dùng chung (TaiKhoanLayout), 5 trang con bên phải */}
        <Route path="tai-khoan" element={<CanDangNhap>{T(TaiKhoanLayout)}</CanDangNhap>}>
          <Route index element={T(TongQuan)} />
          <Route path="thong-tin" element={T(ThongTinCaNhan)} />
          <Route path="don-hang" element={T(DonHang)} />
          <Route path="yeu-thich" element={T(YeuThich)} />
          <Route path="yeu-cau-dich-vu" element={T(YeuCauDichVu)} />
        </Route>
        {/* Đường dẫn cũ của trang Đơn hàng: chuyển sang trang mới */}
        <Route path="khach-hang" element={<Navigate to="/tai-khoan/don-hang" replace />} />
        <Route path="dang-xuat" element={<DangXuat />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
export default App
