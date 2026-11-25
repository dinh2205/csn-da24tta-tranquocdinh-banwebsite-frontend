// SỰ KIỆN KHUYẾN MÃI CÓ SẴN trong mã nguồn (không phụ thuộc localStorage): mở trình duyệt nào, xóa dữ liệu trình duyệt vẫn có.
// Cùng dạng sự kiện admin tự tạo (xem data/suKienKM.js). Admin sửa ở /admin/khuyen-mai thì bản sửa lưu trên trình duyệt, ghi đè bản này;
// xóa thì ẩn trên trình duyệt đó. Muốn đổi hẳn cho mọi người: sửa trực tiếp ở đây.
// anh: banner trong assets/su-kien (import để Vite đổi tên file khi build)
import banner2011 from '../assets/su-kien/banner-20-11.webp';
import bannerGiangSinh from '../assets/su-kien/banner-giang-sinh.webp';

// Id mẫu Giáo dục dùng cho 20/11 (đã kiểm tra có trong data/mauWeb.js)
export const MAU_20_11 = ['KhoaHocIelt', 'BHElearn', 'LDHaneul', 'LDKohi', 'GTThanDong', 'GTTvuClub', 'TTBanTinClb', 'TTClbHocThuat'];

// Giáng Sinh: 20 mẫu KHÔNG thuộc sự kiện nào khác (không Siêu sale / Flash sale / Black Friday / 20-11, chưa giảm giá),
// mỗi mẫu 1 mức giảm 20–50%. Trang Mẫu website ở chế độ Giáng Sinh (?giang-sinh=1) chỉ hiện đúng 20 mẫu này
export const GIAM_GIANG_SINH = {
    BHLunaFashion: 50, BHLocoFashion: 50, BHNestora: 50, BHTableHome: 50,
    GTAquaVista: 45, BHMocVan: 45, BHShantiVeggie: 40, BHCowboySeafoods: 40,
    GTVivago: 40, GTVistaLand: 35, LDHueTravel: 35, LDVietJourney: 35,
    GTLumiSpa: 30, LDAnNhien: 30, PLBaoNgoc: 30, PLHiros: 25,
    LDPhoNha: 25, GTNovaMode: 25, BHPlatesMeal: 20, TTTinXanh: 20,
};
export const MAU_GIANG_SINH = Object.keys(GIAM_GIANG_SINH);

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
    // Giáng Sinh: mùa lễ hội 25/11 – 26/12, giảm đến 50% (từng mẫu xem GIAM_GIANG_SINH), thẻ mẫu đỏ đậm, nhãn xanh thông
    {
        id: 'sk-giang-sinh',
        ten: 'Giáng Sinh',
        anh: bannerGiangSinh,
        batDau: '2026-11-25',
        gioBatDau: '00:00',
        ketThuc: '2026-12-26',
        gioKetThuc: '23:59',
        giam: 50,
        giamTheoMau: GIAM_GIANG_SINH,
        mauNen: '#7f1d1d',
        mauNhan: '#15803d',
        mauThe: '#991b1b',
        anhNhan: '',
        dsMau: MAU_GIANG_SINH,
        tat: false,
    },
];
