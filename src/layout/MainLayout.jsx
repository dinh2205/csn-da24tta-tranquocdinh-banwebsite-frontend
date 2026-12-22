import { lazy, Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import DaiThongBao from '../components/chung/DaiThongBao'
import Header from '../components/chung/Header'
import Footer from '../components/chung/Footer'
import CuonTrang from '../components/chung/CuonTrang'
import ThongBaoGioHang from '../components/chung/ThongBaoGioHang'
import NutLenDau from '../components/chung/NutLenDau'
import KhungChat from '../components/chung/KhungChat'
const ThiepQua = lazy(() => import('../components/chung/ThiepQua'))
import TuyetRoi from '../components/giangsinh/TuyetRoi'
import { useCheDoLe } from '../utils/cheDoNoel'

function MainLayout() {
  const le = useCheDoLe()
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <CuonTrang />
      {le && <TuyetRoi chung />}
      <DaiThongBao />
      <Header />

      <main className="flex-1">
        
        <Outlet />

      </main>

      <Footer />

      <ThongBaoGioHang />
      <NutLenDau />
      <KhungChat />
      <Suspense fallback={null}>
        <ThiepQua />
      </Suspense>
    </div>
  )
}
export default MainLayout
