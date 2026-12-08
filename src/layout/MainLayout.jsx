import { lazy, Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import DaiThongBao from '../components/chung/DaiThongBao'
import Header from '../components/chung/Header'
import Footer from '../components/chung/Footer'
import CuonTrang from '../components/chung/CuonTrang'
import ThongBaoGioHang from '../components/chung/ThongBaoGioHang'
import NutLenDau from '../components/chung/NutLenDau'
import KhungChat from '../components/chung/KhungChat'
// Thiệp quà (~57 kB) chỉ hiện khi có quà → tải sau, không làm nặng file JS đầu
const ThiepQua = lazy(() => import('../components/chung/ThiepQua'))
import TuyetRoi from '../components/giangsinh/TuyetRoi'
import { useCheDoLe } from '../utils/cheDoNoel'

function MainLayout() {
  // Bật chế độ Noel / Tết (công tắc cạnh logo): tuyết hoặc cánh hoa rơi ở mọi trang
  const le = useCheDoLe()
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      {/* Đặt trước nội dung trang để chạy trước */}
      <CuonTrang />
      {le && <TuyetRoi chung />}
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
      {/* Chat với đội ngũ hỗ trợ (góc dưới phải), admin trả lời ở Quản trị → Tin nhắn hỗ trợ */}
      <KhungChat />
      {/* Thiệp sinh nhật (voucher 50%) / quà tri ân khách thân thiết: tự mở 1 lần khi có quà mới */}
      <Suspense fallback={null}>
        <ThiepQua />
      </Suspense>
    </div>
  )
}
export default MainLayout
