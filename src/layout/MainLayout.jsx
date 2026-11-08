import { Outlet } from 'react-router-dom'
import DaiThongBao from '../components/chung/DaiThongBao'
import Header from '../components/chung/Header'
import Footer from '../components/chung/Footer'
import CuonTrang from '../components/chung/CuonTrang'
import ThongBaoGioHang from '../components/chung/ThongBaoGioHang'
import NutLenDau from '../components/chung/NutLenDau'

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      {/* Đặt trước nội dung trang để chạy trước */}
      <CuonTrang />
      {/* Dải thông báo sự kiện, nằm trên thanh menu (cuộn trang thì trôi đi, menu vẫn dính trên cùng) */}
      <DaiThongBao />
      <Header />

      <main className="flex-1">
        
        <Outlet />

      </main>

      <Footer />

      {/* Thông báo "Đã thêm vào giỏ" ở góc phải, dùng chung cho mọi trang */}
      <ThongBaoGioHang />
      <NutLenDau />
    </div>
  )
}
export default MainLayout
