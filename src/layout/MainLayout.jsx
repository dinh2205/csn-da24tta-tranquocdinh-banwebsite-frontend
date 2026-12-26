import { lazy, Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import DaiThongBao from '../components/bocuc/DaiThongBao'
import Header from '../components/bocuc/Header'
import Footer from '../components/bocuc/Footer'
import CuonTrang from '../components/bocuc/CuonTrang'
import TamDungHieuUng from '../components/bocuc/TamDungHieuUng'
import ThongBaoGioHang from '../components/bocuc/ThongBaoGioHang'
import NutLenDau from '../components/bocuc/NutLenDau'
import KhungChat from '../components/trochuyen/KhungChat'
const ThiepQua = lazy(() => import('../components/thiepqua/ThiepQua'))
import TuyetRoi from '../components/giangsinh/TuyetRoi'
import { useCheDoLe } from '../utils/ngayle/cheDoNoel'

function MainLayout() {
  const le = useCheDoLe()
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <CuonTrang />
      <TamDungHieuUng />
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
