import { Link } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { useGioHang } from '../../context/GioHangContext';
import { MAU_NUT } from '../../data/mauNut';

function NutThemGio({ mau, kieu = '', chu = 'Thêm vào giỏ' }) {
  const { daMua } = useDonHang();
  const { themVaoGio } = useGioHang();
  const chung = `inline-flex items-center justify-center gap-1.5 rounded-xl text-sm font-bold transition active:scale-95 ${kieu}`;

  if (daMua(mau.id)) {
    return (
      <Link to="/tai-khoan/don-hang" className={`${chung} ${MAU_NUT.daMuaXemDon}`}>
        ✓ Đã mua · Xem đơn hàng
      </Link>
    );
  }

  return (
    <button type="button" onClick={() => themVaoGio(mau)} className={`${chung} ${MAU_NUT.nutChinh} shadow-sm`}>
      {chu}
    </button>
  );
}

export default NutThemGio;
