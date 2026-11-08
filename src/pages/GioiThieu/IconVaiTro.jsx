import Icon from '../../components/chung/Icon';
import { ICON_HT } from '../../data/hoTro';

// Đường vẽ SVG 24x24 dùng cho các icon vai trò
const VE = {
  nhom: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  co: 'M4 22V4s1-1 4-1 5 2 8 2 4-1 4-1v11s-1 1-4 1-5-2-8-2-4 1-4 1',
  huyChuong: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM8.2 13.9 7 22l5-3 5 3-1.2-8.1',
  bongDen: 'M9 18h6M10 22h4M15.1 14c.2-1 .7-1.7 1.4-2.5A6 6 0 1 0 7.5 11.5c.7.8 1.2 1.5 1.4 2.5',
  tien: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM15 8.5c-.6-.9-1.7-1.5-3-1.5-1.9 0-3.3 1-3.3 2.4 0 3.3 6.6 1.7 6.6 5 0 1.5-1.5 2.6-3.3 2.6-1.4 0-2.6-.6-3.2-1.6M12 5v14',
  ma: 'M16 18l6-6-6-6M8 6l-6 6 6 6',
  dongLenh: 'M4 17l6-6-6-6M12 19h8',
  manHinh: 'M3 4h18a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM8 21h8M12 17v4',
  duLieu: 'M12 8c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3ZM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  bangMau: 'M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4.5 4H15a2 2 0 0 0-1.5 3.3c.6.7.2 2.7-1.5 2.7ZM7.5 11h.01M10 7h.01M15 7h.01M17.5 11h.01',
  but: 'M12 19l7-7 3 3-7 7-3-3ZM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5ZM2 2l7.6 7.6M11 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  boCuc: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM3 9h18M9 21V9',
  anh: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM21 15l-5-5L5 21',
  taiNghe: 'M3 18v-6a9 9 0 0 1 18 0v6M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3ZM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3Z',
  dongHo: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 6v6l4 2',
  khien: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10ZM9 12l2 2 4-4',
};

// Mỗi vai trò 4 icon, theo thứ tự ô: ngoài trái, trong trái, trong phải, ngoài phải
const ICON_THEO_VAI_TRO = {
  'Trưởng nhóm': [VE.nhom, VE.co, ICON_HT.donHang, VE.huyChuong],
  'Tư vấn': [ICON_HT.chat, VE.bongDen, ICON_HT.dienThoai, VE.tien],
  'Lập trình': [VE.ma, VE.dongLenh, VE.manHinh, VE.duLieu],
  'Thiết kế giao diện': [VE.bangMau, VE.but, VE.boCuc, VE.anh],
  'Hỗ trợ khách hàng': [VE.taiNghe, ICON_HT.chat, VE.dongHo, VE.khien],
};

// Vị trí 4 ô (% theo sân khấu), nằm phía trên đầu 2 người đứng bên
const VI_TRI = [
  { left: '9%', top: '22%' },
  { left: '22%', top: '3%' },
  { right: '22%', top: '3%' },
  { right: '9%', top: '22%' },
];

// Các icon 2 bên người đang đứng giữa
function IconVaiTro({ vaiTro }) {
  const dsIcon = ICON_THEO_VAI_TRO[vaiTro] ?? [];
  return dsIcon.map((d, i) => (
    <span
      key={d}
      aria-hidden="true"
      className="pointer-events-none absolute z-20 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#123a86] to-[#0a1d47] text-cyan-300 shadow-lg shadow-blue-950/40 ring-1 ring-cyan-300/40 sm:h-14 sm:w-14"
      style={VI_TRI[i]}
    >
      <Icon d={d} className="h-5 w-5 sm:h-7 sm:w-7" strokeWidth={1.9} />
    </span>
  ));
}

export default IconVaiTro;
