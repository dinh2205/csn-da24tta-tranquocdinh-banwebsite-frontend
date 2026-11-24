// SỰ KIỆN KHUYẾN MÃI CÓ SẴN trong mã nguồn (không phụ thuộc localStorage): mở trình duyệt nào, xóa dữ liệu trình duyệt vẫn có.
// Cùng dạng sự kiện admin tự tạo (xem data/suKienKM.js). Admin sửa ở /admin/khuyen-mai thì bản sửa lưu trên trình duyệt, ghi đè bản này;
// xóa thì ẩn trên trình duyệt đó. Muốn đổi hẳn cho mọi người: sửa trực tiếp ở đây.
// anh: banner trong assets/su-kien (import để Vite đổi tên file khi build)
import banner2011 from '../assets/su-kien/banner-20-11.webp';

// Id mẫu Giáo dục dùng cho 20/11 (đã kiểm tra có trong data/mauWeb.js)
export const MAU_20_11 = ['KhoaHocIelt', 'BHElearn', 'LDHaneul', 'LDKohi', 'GTThanDong', 'GTTvuClub', 'TTBanTinClb', 'TTClbHocThuat'];

export const SU_KIEN_CO_SAN = [
    // 20/11 – Ngày Nhà giáo Việt Nam: các mẫu lĩnh vực Giáo dục (trường, trung tâm ngoại ngữ, học online, CLB sinh viên)
    {
        id: 'sk-20-11',
        ten: '20/11',
        anh: banner2011,
        batDau: '2026-11-15',
        gioBatDau: '00:00',
        ketThuc: '2026-11-25',
        gioKetThuc: '23:59',
        giam: 20,
        mauNen: '#14532d', // xanh lá đậm như banner hoa lá
        mauNhan: '#ffffff', // tab đang chọn / ô đếm ngược nền trắng chữ tối
        mauThe: '#15803d',
        anhNhan: '',
        dsMau: MAU_20_11,
        tat: false,
    },
];
