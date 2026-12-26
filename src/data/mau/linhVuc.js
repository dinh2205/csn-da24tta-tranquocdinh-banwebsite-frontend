import { nganhList } from './danhmuc';
import nhoGiaoDuc from '../../assets/linh-vuc/nho/giao-duc.avif';
import nhoCongNghe from '../../assets/linh-vuc/nho/cong-nghe.avif';
import nhoDuLich from '../../assets/linh-vuc/nho/du-lich.avif';
import nhoThoiTrang from '../../assets/linh-vuc/nho/thoi-trang.avif';
import nhoLamDep from '../../assets/linh-vuc/nho/lam-dep.avif';
import nhoNoiThat from '../../assets/linh-vuc/nho/noi-that.avif';
import nhoXayDung from '../../assets/linh-vuc/nho/xay-dung.avif';
import nhoAmThuc from '../../assets/linh-vuc/nho/am-thuc.avif';
import nhoYTe from '../../assets/linh-vuc/nho/y-te.avif';
import nhoKhac from '../../assets/linh-vuc/nho/khac.avif';

const THONG_TIN = [
    { id: 'giao-duc', anhNho: nhoGiaoDuc, mau: 'text-green-700', nen: 'from-green-900 via-green-700 to-green-500', moTa: 'Trung tâm, khóa học, câu lạc bộ', icon: 'M2 9.5 12 5l10 4.5L12 14 2 9.5ZM6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5M22 9.5V15' },
    { id: 'y-te', anhNho: nhoYTe, mau: 'text-sky-700', nen: 'from-sky-900 via-sky-700 to-sky-400', moTa: 'Phòng khám, bác sĩ, đặt lịch', icon: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z' },
    { id: 'cong-nghe', tenGon: 'Công nghệ', anhNho: nhoCongNghe, mau: 'text-blue-700', nen: 'from-blue-950 via-blue-800 to-blue-500', moTa: 'Điện thoại, laptop, phụ kiện', icon: 'M5 5h14v10H5zM2.5 19h19' },
    { id: 'du-lich', tenGon: 'Du lịch', anhNho: nhoDuLich, mau: 'text-teal-700', nen: 'from-teal-900 via-teal-700 to-teal-400', moTa: 'Tour, khu nghỉ dưỡng, làng nghề', icon: 'M21 3 3 10.5l7 3.5 3.5 7L21 3ZM10 14 21 3' },
    { id: 'thoi-trang', anhNho: nhoThoiTrang, mau: 'text-orange-700', nen: 'from-red-900 via-orange-700 to-orange-400', moTa: 'Cửa hàng quần áo, thương hiệu', icon: 'M8 3 2.5 6.5 5 11l2-1v11h10V10l2 1 2.5-4.5L16 3c-.6 1.8-2 3-4 3S8.6 4.8 8 3Z' },
    { id: 'lam-dep', anhNho: nhoLamDep, mau: 'text-pink-700', nen: 'from-pink-900 via-pink-700 to-pink-400', moTa: 'Spa, mỹ phẩm, chăm sóc da', icon: 'M12 3c.8 5 3.2 7.7 8.5 9-5.3 1.3-7.7 4-8.5 9-.8-5-3.2-7.7-8.5-9C8.8 10.7 11.2 8 12 3Z' },
    { id: 'noi-that', anhNho: nhoNoiThat, mau: 'text-amber-900', nen: 'from-amber-950 via-amber-900 to-amber-600', moTa: 'Sofa, bàn ghế, thiết kế nhà', icon: 'M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 12.5a2 2 0 0 1 4 0V14h10v-1.5a2 2 0 0 1 4 0V18H3v-5.5ZM6 18v2M18 18v2' },
    { id: 'xay-dung', anhNho: nhoXayDung, mau: 'text-slate-800', nen: 'from-slate-900 via-slate-800 to-slate-500', moTa: 'Nhà thầu, vật liệu, bất động sản', icon: 'M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3' },
    { id: 'am-thuc', anhNho: nhoAmThuc, mau: 'text-red-700', nen: 'from-red-950 via-red-800 to-red-500', moTa: 'Nhà hàng, quán ăn, đặt món', icon: 'M3 12h18a9 9 0 0 1-5.5 8h-7A9 9 0 0 1 3 12ZM8.5 8.5c-1-1.5 1-2.5 0-4.5M12.5 8.5c-1-1.5 1-2.5 0-4.5M16.5 8.5c-1-1.5 1-2.5 0-4.5' },
    { id: 'khac', ten: 'Lĩnh vực khác', tenNgan: 'Khác', anhNho: nhoKhac, mau: 'text-indigo-700', nen: 'from-indigo-950 via-indigo-800 to-indigo-500', moTa: 'Ô tô, đồ uống, báo điện tử, chụp ảnh', icon: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' },
];

export const linhVucList = THONG_TIN.map((l) => ({ ...nganhList.find((n) => n.id === l.id), ...l }));
