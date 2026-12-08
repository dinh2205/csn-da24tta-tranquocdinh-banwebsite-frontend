// SỰ KIỆN KHUYẾN MÃI CÓ SẴN trong mã nguồn (không phụ thuộc localStorage): mở trình duyệt nào, xóa dữ liệu trình duyệt vẫn có.
// Cùng dạng sự kiện admin tự tạo (xem data/suKienKM.js). Admin sửa ở /admin/khuyen-mai thì bản sửa lưu trên trình duyệt, ghi đè bản này;
// xóa thì ẩn trên trình duyệt đó. Muốn đổi hẳn cho mọi người: sửa trực tiếp ở đây.
// anh: banner trong assets/su-kien (import để Vite đổi tên file khi build)
import banner2011 from '../assets/su-kien/banner-20-11.webp';
import bannerGiangSinh from '../assets/su-kien/banner-giang-sinh.webp';
import bannerTet from '../assets/su-kien/banner-tet.webp';
import dauDe from '../assets/tet/dau-de.svg';

// Id mẫu Giáo dục dùng cho 20/11 (đã kiểm tra có trong data/mauWeb.js)
export const MAU_20_11 = ['KhoaHocIelt', 'BHElearn', 'LDHaneul', 'LDKohi', 'GTThanDong', 'GTTvuClub', 'TTBanTinClb', 'TTClbHocThuat'];

// Giáng Sinh: 20 mẫu KHÔNG thuộc sự kiện nào khác (không Siêu sale / Flash sale / Black Friday / 20-11, chưa giảm giá),
// mỗi mẫu 1 mức giảm 20–50%. Trang Mẫu website ở chế độ Giáng Sinh (bật Noel) chỉ hiện đúng 20 mẫu này
export const GIAM_GIANG_SINH = {
    BHLunaFashion: 50, BHLocoFashion: 50, BHNestora: 50, BHTableHome: 50,
    GTAquaVista: 45, BHMocVan: 45, BHShantiVeggie: 40, BHCowboySeafoods: 40,
    GTVivago: 40, GTVistaLand: 35, LDHueTravel: 35, LDVietJourney: 35,
    GTLumiSpa: 30, LDAnNhien: 30, PLBaoNgoc: 30, PLHiros: 25,
    LDPhoNha: 25, GTNovaMode: 25, BHPlatesMeal: 20, TTTinXanh: 20,
};
export const MAU_GIANG_SINH = Object.keys(GIAM_GIANG_SINH);

// Tết Đinh Mùi 2027 (mùng 1 là 06/02/2027): 20 mẫu không trùng Giáng Sinh / Black Friday / Siêu sale / Flash sale, mỗi mẫu giảm 20–50%.
// Giá sau giảm đều trên 300.000 đ nên không lọt vào danh sách quà tặng VIP (data/quaTang.js GIA_MAU_QUA)
export const GIAM_TET = {
    BHTroNhanh: 50, BHNextech: 50, GTSeoAio: 50, GTAnTam: 50,
    GTTrangAn: 45, GTVerdon: 40, GTThienAn: 40, GTVietPipe: 40, GTQuanLyHDCLB: 40,
    GTHamsura: 35, GTTvuClub: 35, BHExoSome: 35, LDFashion: 30, LDTorriden: 30,
    LDAeroCam: 30, PLNgocDev: 30, GTVietRoof: 30, LDTechZone: 25, PLMinhChau: 25, PLPortaFolio: 20,
};
export const MAU_TET = Object.keys(GIAM_TET);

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
    // Tết Đinh Mùi: mở bán sớm từ 08/12/2026 tới hết mùng 9 (14/02/2027). Muốn mở muộn hơn thì đổi batDau
    {
        id: 'sk-tet',
        ten: 'Tết Đinh Mùi',
        anh: bannerTet,
        batDau: '2026-12-08',
        gioBatDau: '00:00',
        ketThuc: '2027-02-14',
        gioKetThuc: '23:59',
        giam: 50,
        giamTheoMau: GIAM_TET,
        mauNen: '#8f0a10',
        mauNhan: '#fff07a',
        mauThe: '#1f5a30',
        anhNhan: dauDe, // nhãn góc thẻ mẫu: huy hiệu đầu dê thay cho chữ
        dsMau: MAU_TET,
        tat: false,
    },
];
