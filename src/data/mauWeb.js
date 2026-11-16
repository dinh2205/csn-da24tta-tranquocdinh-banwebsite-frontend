import { DOI_NGANH_CU } from './danhmuc';
import { apGiaFlash } from '../utils/flashSale';
import { apGiaBlackFriday } from '../utils/nhanMau';
import { KHOA_SUA_GOC, KHOA_SU_KIEN, SU_KIEN_DOI_SK, apGiaSuKien } from './suKienKM';

const tatCaAnh = import.meta.glob('../assets/mau-noi-bat/*.webp', { eager: true, import: 'default' });

const layAnh = (id) => tatCaAnh[`../assets/mau-noi-bat/${id}.webp`] ?? '#';

export const mauGoc = [
  {
    id: 'BanCayXanh',
    ten: 'Bán cây xanh',
    luotBanCoSan: 74, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'ban-hang',
    nganh: 'khac',
    mau: 'xanh-la',
    gia: 1000 /* TẠM ĐỂ THỬ THANH TOÁN QR, nhớ đổi lại */,
    giaGoc: 650000, // giá gốc (có = đang khuyến mãi)
    moTa: 'Website bán cây xanh: giới thiệu, thực đơn, hệ thống cửa hàng, khuyến mãi, giỏ hàng và đặt bàn.',
    danhGia: { diem: 4.8, luot: 9 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-09-25',
    boCuc: 'Landing + 4 mục (Giới thiệu, Thực đơn, Cửa hàng, Khuyến mãi)',
    soTrang: '4 mục + giỏ hàng, đặt bàn, chi tiết món',
    bienThe: 'Xanh hoàng gia',
    anh: [layAnh('BanCayXanh')],
    anhToanTrang: { 'may-tinh': '/mau-web/BanCayXanh/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Home', anh: '/mau-web/BanCayXanh/anh-trang-tu-dong/01-Home.webp' },
      { ten: 'Trang chủ', anh: '/mau-web/BanCayXanh/anh-trang-tu-dong/02-Trang chủ.webp' },
      { ten: 'Cây để bàn', anh: '/mau-web/BanCayXanh/anh-trang-tu-dong/03-Cây để bàn.webp' },
      { ten: 'Cây nội thất', anh: '/mau-web/BanCayXanh/anh-trang-tu-dong/04-Cây nội thất.webp' },
      { ten: 'Sen đá', anh: '/mau-web/BanCayXanh/anh-trang-tu-dong/05-Sen đá.webp' },
      { ten: 'Xương rồng', anh: '/mau-web/BanCayXanh/anh-trang-tu-dong/06-Xương rồng.webp' },
      { ten: 'Thông tin cá nhân', anh: '/mau-web/BanCayXanh/anh-trang-tu-dong/07-Thông tin cá nhân.webp' },
    ],
    demo: '/mau-web/BanCayXanh/ban-build/index.html',
    nguonZip: '/mau-web/BanCayXanh/nguon.zip',
  },
  {
    id: 'KhoaHocIelt',
    ten: 'Trung tâm IELTS EduRise',
    luotBanCoSan: 112, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'landing-page',
    nganh: 'giao-duc',
    mau: 'xanh-la',
    gia: 1000 /* TẠM ĐỂ THỬ THANH TOÁN QR, nhớ đổi lại */,
    giaGoc: 800000, // giá gốc (có = đang khuyến mãi)
    moTa: 'Landing page trung tâm luyện thi IELTS phong cách trẻ trung (sticker, doodle, giấy xé): khóa học, lộ trình học, giảng viên, cảm nhận học viên và form đăng ký tư vấn.',
    danhGia: { diem: 4.9, luot: 14 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-10-15',
    boCuc: 'Landing page một trang cuộn dọc',
    soTrang: '1 trang, 6 mục (Trang chủ, Giới thiệu, Khóa học, Lộ trình, Học viên, Đăng ký)',
    bienThe: 'Xanh lá, vàng',
    anh: [layAnh('KhoaHocIelt')],
    anhToanTrang: { 'may-tinh': '/mau-web/KhoaHocIelt/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/KhoaHocIelt/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/KhoaHocIelt/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Khóa học', anh: '/mau-web/KhoaHocIelt/anh-trang-tu-dong/03-Khóa học.webp' },
      { ten: 'Học viên', anh: '/mau-web/KhoaHocIelt/anh-trang-tu-dong/04-Học viên.webp' },
      { ten: 'Đăng ký', anh: '/mau-web/KhoaHocIelt/anh-trang-tu-dong/05-Đăng ký.webp' },
    ],
    demo: '/mau-web/KhoaHocIelt/ban-build/index.html',
    nguonZip: '/mau-web/KhoaHocIelt/nguon.zip',
  },
  {
    id: 'LDBacSi',
    ten: 'Phòng khám MedCare',
    luotBanCoSan: 63, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'landing-page',
    nganh: 'y-te',
    mau: 'xanh-duong',
    gia: 300000,
    giaGoc: 400000, // giá gốc (có = đang khuyến mãi)
    moTa: 'Landing page phòng khám đa khoa: giới thiệu dịch vụ, đội ngũ bác sĩ, đặt lịch khám trực tuyến, tra cứu lịch hẹn và cảm nhận bệnh nhân.',
    danhGia: { diem: 4.7, luot: 11 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-10-15',
    boCuc: 'Landing page một trang cuộn dọc',
    soTrang: '1 trang, 5 mục (Trang chủ, Dịch vụ, Bác sĩ, Giới thiệu, Liên hệ) + form đặt lịch',
    bienThe: 'Xanh y tế',
    anh: [layAnh('LDBacSi')],
    anhToanTrang: { 'may-tinh': '/mau-web/LDBacSi/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/LDBacSi/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Dịch vụ', anh: '/mau-web/LDBacSi/anh-trang-tu-dong/02-Dịch vụ.webp' },
      { ten: 'Bác sĩ', anh: '/mau-web/LDBacSi/anh-trang-tu-dong/03-Bác sĩ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/LDBacSi/anh-trang-tu-dong/04-Giới thiệu.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/LDBacSi/anh-trang-tu-dong/05-Liên hệ.webp' },
    ],
    demo: '/mau-web/LDBacSi/ban-build/index.html',
    nguonZip: '/mau-web/LDBacSi/nguon.zip',
  },
  {
    id: 'LDBacSi1',
    ten: 'Phòng khám VitaCare',
    luotBanCoSan: 41, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'landing-page',
    nganh: 'y-te',
    mau: 'xanh-duong',
    gia: 200000,
    moTa: 'Landing page phòng khám VitaCare: ảnh nền lớn, giới thiệu đội ngũ bác sĩ, các dịch vụ chuyên khoa, đặt lịch khám và thông tin liên hệ trong hộp thoại.',
    danhGia: { diem: 4.6, luot: 8 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-10-15',
    boCuc: 'Landing page một trang, đầu trang ảnh lớn',
    soTrang: '1 trang, 3 mục (Trang chủ, Giới thiệu, Dịch vụ) + hộp đặt lịch, bác sĩ, liên hệ',
    bienThe: 'Xanh dương',
    anh: [layAnh('LDBacSi1')],
    anhToanTrang: { 'may-tinh': '/mau-web/LDBacSi1/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/LDBacSi1/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/LDBacSi1/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Dịch vụ', anh: '/mau-web/LDBacSi1/anh-trang-tu-dong/03-Dịch vụ.webp' },
      { ten: 'Bác sĩ', anh: '/mau-web/LDBacSi1/anh-trang-tu-dong/04-Bác sĩ.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/LDBacSi1/anh-trang-tu-dong/05-Liên hệ.webp' },
    ],
    demo: '/mau-web/LDBacSi1/ban-build/index.html',
    nguonZip: '/mau-web/LDBacSi1/nguon.zip',
  },
  {
    id: 'LDFashion',
    ten: 'Thời trang ASHA',
    luotBanCoSan: 49, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'ban-hang',
    nganh: 'thoi-trang',
    mau: 'cam',
    gia: 100000,
    moTa: 'Website bán hàng thương hiệu thời trang hiện đại: bộ sưu tập, sản phẩm nổi bật lọc theo Nam/Nữ/Phụ kiện, xem nhanh sản phẩm, giỏ hàng, danh sách yêu thích và đăng ký nhận tin.',
    danhGia: { diem: 4.8, luot: 12 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-10-15',
    boCuc: 'Landing page một trang cuộn dọc, có giỏ hàng',
    soTrang: '1 trang, 6 mục (Trang chủ, Hàng mới, Nữ, Nam, Phụ kiện, Bộ sưu tập) + giỏ hàng, yêu thích',
    bienThe: 'Cam, trắng đen',
    anh: [layAnh('LDFashion')],
    anhToanTrang: { 'may-tinh': '/mau-web/LDFashion/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/LDFashion/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Hàng mới', anh: '/mau-web/LDFashion/anh-trang-tu-dong/02-Hàng mới.webp' },
      { ten: 'Nữ', anh: '/mau-web/LDFashion/anh-trang-tu-dong/03-Nữ.webp' },
      { ten: 'Nam', anh: '/mau-web/LDFashion/anh-trang-tu-dong/04-Nam.webp' },
      { ten: 'Bộ sưu tập', anh: '/mau-web/LDFashion/anh-trang-tu-dong/05-Bộ sưu tập.webp' },
    ],
    demo: '/mau-web/LDFashion/ban-build/index.html',
    nguonZip: '/mau-web/LDFashion/nguon.zip',
  },
  
  {
    id: 'LDNoiThat',
    ten: 'Nội thất Cam Home',
    luotBanCoSan: 27, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'landing-page',
    nganh: 'noi-that',
    mau: 'cam',
    gia: 100000,
    moTa: 'Landing page thương hiệu nội thất: bộ sưu tập sofa, ghế thư giãn, xích đu, đèn trang trí, đồ ngoài trời; xem chi tiết sản phẩm, giỏ hàng, đăng nhập, dịch vụ và liên hệ.',
    danhGia: { diem: 4.7, luot: 10 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-10-15',
    boCuc: 'Landing page một trang cuộn dọc, có giỏ hàng',
    soTrang: '1 trang, 3 mục (Trang chủ, Sản phẩm, Về chúng tôi) + hộp dịch vụ, liên hệ, giỏ hàng',
    bienThe: 'Cam ấm',
    anh: [layAnh('LDNoiThat')],
    anhToanTrang: { 'may-tinh': '/mau-web/LDNoiThat/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/LDNoiThat/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/LDNoiThat/anh-trang-tu-dong/02-Sản phẩm.webp' },
      { ten: 'Về chúng tôi', anh: '/mau-web/LDNoiThat/anh-trang-tu-dong/03-Về chúng tôi.webp' },
      { ten: 'Dịch vụ', anh: '/mau-web/LDNoiThat/anh-trang-tu-dong/04-Dịch vụ.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/LDNoiThat/anh-trang-tu-dong/05-Liên hệ.webp' },
    ],
    demo: '/mau-web/LDNoiThat/ban-build/index.html',
    nguonZip: '/mau-web/LDNoiThat/nguon.zip',
  },
  {
    id: 'LDNuocNgot',
    ten: 'Nước trái cây Zest Citrus',
    luotBanCoSan: 86, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'landing-page',
    nganh: 'khac',
    mau: 'xanh-la',
    gia: 50000,
    giaGoc: 100000, // giá gốc (có = đang khuyến mãi)
    moTa: 'Landing page thương hiệu nước trái cây thiên nhiên phong cách tươi mát: giới thiệu thương hiệu, sản phẩm theo vị, khuyến mãi, lợi ích, cảm nhận khách hàng, giỏ hàng và đăng ký nhận tin.',
    danhGia: { diem: 4.9, luot: 10 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-10-17',
    moi: true, // nhãn "Mới"
    boCuc: 'Landing page một trang cuộn dọc, có giỏ hàng',
    soTrang: '1 trang, 5 mục (Trang chủ, Về chúng tôi, Sản phẩm, Lợi ích, Liên hệ) + giỏ hàng',
    bienThe: 'Xanh lá, cam tươi',
    anh: [layAnh('LDNuocNgot')],
    anhToanTrang: { 'may-tinh': '/mau-web/LDNuocNgot/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/LDNuocNgot/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Về chúng tôi', anh: '/mau-web/LDNuocNgot/anh-trang-tu-dong/02-Về chúng tôi.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/LDNuocNgot/anh-trang-tu-dong/03-Sản phẩm.webp' },
      { ten: 'Lợi ích', anh: '/mau-web/LDNuocNgot/anh-trang-tu-dong/04-Lợi ích.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/LDNuocNgot/anh-trang-tu-dong/05-Liên hệ.webp' },
    ],
    demo: '/mau-web/LDNuocNgot/ban-build/index.html',
    nguonZip: '/mau-web/LDNuocNgot/nguon.zip',
  },
  {
    id: 'PL001',
    ten: 'Portfolio UI/UX NOVA',
    luotBanCoSan: 36, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'portfolio',
    nganh: 'khac',
    mau: 'xanh-dam',
    gia: 100000,
    moTa: 'Portfolio cá nhân cho nhà thiết kế UI/UX: giới thiệu, dự án tiêu biểu (xem chi tiết từng dự án), dịch vụ, kỹ năng, cảm nhận khách hàng, đặt lịch tư vấn và liên hệ; nền xanh navy hiện đại.',
    danhGia: { diem: 4.8, luot: 7 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-10-17',
    moi: true, // nhãn "Mới"
    boCuc: 'Một trang cuộn dọc, nền tối, có hộp xem chi tiết dự án',
    soTrang: '1 trang, 5 mục (Trang chủ, Giới thiệu, Dự án, Dịch vụ, Liên hệ) + hộp dự án, đặt lịch',
    bienThe: 'Xanh navy, xanh dương sáng',
    anh: [layAnh('PL001')],
    anhToanTrang: { 'may-tinh': '/mau-web/PL001/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/PL001/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/PL001/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Dự án', anh: '/mau-web/PL001/anh-trang-tu-dong/03-Dự án.webp' },
      { ten: 'Dịch vụ', anh: '/mau-web/PL001/anh-trang-tu-dong/04-Dịch vụ.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/PL001/anh-trang-tu-dong/05-Liên hệ.webp' },
    ],
    demo: '/mau-web/PL001/ban-build/index.html',
    nguonZip: '/mau-web/PL001/nguon.zip',
  },
  {
    id: 'TT001',
    ten: 'Báo điện tử Bản tin 24H',
    luotBanCoSan: 32, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'tin-tuc',
    nganh: 'khac',
    mau: 'do',
    gia: 100000,
    moTa: 'Website báo điện tử tin tức: trang chủ tin nổi bật, 11 chuyên mục (thời sự, công nghệ, giáo dục, thể thao, kinh tế, sức khỏe, du lịch...), xem chi tiết bài viết và bình luận, tìm kiếm, lưu bài viết.',
    danhGia: { diem: 4.6, luot: 9 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-10-18',
    moi: true, // nhãn "Mới"
    boCuc: 'Báo điện tử nhiều chuyên mục, có cột tin bên phải',
    soTrang: 'Trang chủ + 11 chuyên mục + chi tiết bài viết',
    bienThe: 'Xanh navy, đỏ báo chí',
    anh: [layAnh('TT001')],
    anhToanTrang: { 'may-tinh': '/mau-web/TT001/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/TT001/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Thời sự', anh: '/mau-web/TT001/anh-trang-tu-dong/02-Thời sự.webp' },
      { ten: 'Công nghệ', anh: '/mau-web/TT001/anh-trang-tu-dong/03-Công nghệ.webp' },
      { ten: 'Giáo dục', anh: '/mau-web/TT001/anh-trang-tu-dong/04-Giáo dục.webp' },
      { ten: 'Thể thao', anh: '/mau-web/TT001/anh-trang-tu-dong/05-Thể thao.webp' },
      { ten: 'Kinh tế', anh: '/mau-web/TT001/anh-trang-tu-dong/06-Kinh tế.webp' },
      { ten: 'Sức khỏe', anh: '/mau-web/TT001/anh-trang-tu-dong/07-Sức khỏe.webp' },
      { ten: 'Du lịch', anh: '/mau-web/TT001/anh-trang-tu-dong/08-Du lịch.webp' },
    ],
    demo: '/mau-web/TT001/ban-build/index.html',
    nguonZip: '/mau-web/TT001/nguon.zip',
  },
  {
    id: 'VanPhongPham',
    ten: 'Văn phòng phẩm',
    luotBanCoSan: 58, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'ban-hang',
    nganh: 'khac',
    mau: 'xanh-duong',
    gia: 255000,
    giaGoc: 510000, // giá gốc (có = đang khuyến mãi)
    moTa: 'Website văn phòng phẩm: giới thiệu, sản phẩm, hệ thống cửa hàng, khuyến mãi, giỏ hàng và đặt hàng.',
    danhGia: { diem: 4.5, luot: 4 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-09-25',
    boCuc: 'Landing + 4 mục (Giới thiệu, Sản phẩm, Cửa hàng, Khuyến mãi)',
    soTrang: '4 mục + giỏ hàng, đặt hàng, chi tiết sản phẩm',
    bienThe: 'Xanh trắng',
    anh: [layAnh('VanPhongPham')],
    anhToanTrang: { 'may-tinh': '/mau-web/VanPhongPham/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/VanPhongPham/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/VanPhongPham/anh-trang-tu-dong/02-Sản phẩm.webp' },
      { ten: 'Danh mục', anh: '/mau-web/VanPhongPham/anh-trang-tu-dong/03-Danh mục.webp' },
      { ten: 'Khuyến mãi', anh: '/mau-web/VanPhongPham/anh-trang-tu-dong/04-Khuyến mãi.webp' },
      { ten: 'Blog', anh: '/mau-web/VanPhongPham/anh-trang-tu-dong/05-Blog.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/VanPhongPham/anh-trang-tu-dong/06-Liên hệ.webp' },
    ],
    demo: '/mau-web/VanPhongPham/ban-build/index.html',
    nguonZip: '/mau-web/VanPhongPham/nguon.zip',
  },
  {
    id: 'WSVanHoa',
    ten: 'Tinh hoa nghệ nhân Việt',
    luotBanCoSan: 97, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'du-lich',
    mau: 'xanh-dam',
    gia: 100000,
    giaGoc: 200000, // giá gốc (có = đang khuyến mãi)
    moTa: 'Website giới thiệu làng nghề và di sản thủ công truyền thống Việt Nam: nghệ nhân, di sản, sự kiện, tin tức, bản đồ làng nghề và trang liên hệ, có tìm kiếm và xem ảnh lớn.',
    danhGia: { diem: 4.9, luot: 13 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-10-16',
    boCuc: 'Nhiều trang, có trang chi tiết cho từng di sản, nghệ nhân, sự kiện, bài viết',
    soTrang: '8 trang chính (Trang chủ, Về chúng tôi, Nghệ nhân, Di sản, Sự kiện, Tin tức, Bản đồ làng nghề, Liên hệ) + trang chi tiết',
    bienThe: 'Đỏ son, vàng nghệ',
    anh: [layAnh('WSVanHoa')],
    anhToanTrang: { 'may-tinh': '/mau-web/WSVanHoa/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/WSVanHoa/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Về chúng tôi', anh: '/mau-web/WSVanHoa/anh-trang-tu-dong/02-Về chúng tôi.webp' },
      { ten: 'Nghệ nhân', anh: '/mau-web/WSVanHoa/anh-trang-tu-dong/03-Nghệ nhân.webp' },
      { ten: 'Di sản', anh: '/mau-web/WSVanHoa/anh-trang-tu-dong/04-Di sản.webp' },
      { ten: 'Sự kiện', anh: '/mau-web/WSVanHoa/anh-trang-tu-dong/05-Sự kiện.webp' },
      { ten: 'Tin tức', anh: '/mau-web/WSVanHoa/anh-trang-tu-dong/06-Tin tức.webp' },
      { ten: 'Bản đồ làng nghề', anh: '/mau-web/WSVanHoa/anh-trang-tu-dong/07-Bản đồ làng nghề.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/WSVanHoa/anh-trang-tu-dong/08-Liên hệ.webp' },
    ],
    demo: '/mau-web/WSVanHoa/ban-build/index.html',
    nguonZip: '/mau-web/WSVanHoa/nguon.zip',
  },
  {
    id: 'DBclb',
    ten: 'TVU CLUB Admin – Quản lý CLB sinh viên',
    luotBanCoSan: 21, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'admin-dashboard',
    nganh: 'giao-duc',
    mau: 'xanh-duong',
    gia: 200000,
    giaGoc: 400000, // giá gốc (có = đang khuyến mãi)
    moTa: 'Trang quản trị câu lạc bộ sinh viên Trường Đại học Trà Vinh, chuyển nhanh giữa 3 vai trò quản lý: ban chủ nhiệm quản lý thành viên, yêu cầu gia nhập, nhiệm kỳ, hoạt động, điểm danh QR, đề xuất điểm rèn luyện và thống kê; ban quản lý trường duyệt hoạt động, duyệt thành lập CLB, xác nhận điểm rèn luyện, báo cáo toàn trường; quản trị viên phân quyền tài khoản.',
    danhGia: { diem: 4.8, luot: 5 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-10-15',
    boCuc: 'Thanh menu bên trái, bảng dữ liệu, đổi giao diện theo 3 vai trò quản lý',
    soTrang: '17 màn hình cho 3 vai trò (ban chủ nhiệm, ban quản lý trường, quản trị viên)',
    bienThe: 'Xanh dương',
    anh: [layAnh('DBclb')],
    anhToanTrang: { 'may-tinh': '/mau-web/DBclb/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Quản lý thành viên', anh: '/mau-web/DBclb/anh-trang-tu-dong/01-Quản lý thành viên.webp' },
      { ten: 'Yêu cầu gia nhập', anh: '/mau-web/DBclb/anh-trang-tu-dong/02-Yêu cầu gia nhập.webp' },
      { ten: 'Nhiệm kỳ - Chức vụ', anh: '/mau-web/DBclb/anh-trang-tu-dong/03-Nhiệm kỳ - Chức vụ.webp' },
      { ten: 'Quản lý hoạt động', anh: '/mau-web/DBclb/anh-trang-tu-dong/04-Quản lý hoạt động.webp' },
      { ten: 'Điểm danh QR', anh: '/mau-web/DBclb/anh-trang-tu-dong/05-Điểm danh QR.webp' },
      { ten: 'Đề xuất điểm rèn luyện', anh: '/mau-web/DBclb/anh-trang-tu-dong/06-Đề xuất điểm rèn luyện.webp' },
      { ten: 'Thống kê CLB', anh: '/mau-web/DBclb/anh-trang-tu-dong/07-Thống kê CLB.webp' },
    ],
    demo: '/mau-web/DBclb/ban-build/index.html',
    nguonZip: '/mau-web/DBclb/nguon.zip',
  },  {
    id: 'GTTvuClub',
    ten: 'TVU CLUB – Cổng thông tin CLB sinh viên',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'giao-duc',
    mau: 'xanh-duong',
    gia: 250000,
    moTa: 'Website giới thiệu câu lạc bộ sinh viên Trường Đại học Trà Vinh tông xanh dương: banner tìm kiếm CLB và hoạt động, CLB nổi bật, danh sách câu lạc bộ có lọc theo lĩnh vực kèm trang chi tiết, lịch hoạt động sắp diễn ra có trang chi tiết, tin tức và trang giới thiệu.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-10',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, banner ảnh lớn, thẻ CLB và hoạt động',
    soTrang: '7 trang (Trang chủ, Danh sách CLB, Chi tiết CLB, Hoạt động, Chi tiết hoạt động, Tin tức, Giới thiệu)',
    bienThe: 'Xanh dương',
    anh: [layAnh('GTTvuClub')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTTvuClub/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTTvuClub/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Danh sách CLB', anh: '/mau-web/GTTvuClub/anh-trang-tu-dong/02-Danh sách CLB.webp' },
      { ten: 'Chi tiết CLB', anh: '/mau-web/GTTvuClub/anh-trang-tu-dong/03-Chi tiết CLB.webp' },
      { ten: 'Danh sách hoạt động', anh: '/mau-web/GTTvuClub/anh-trang-tu-dong/04-Danh sách hoạt động.webp' },
      { ten: 'Chi tiết hoạt động', anh: '/mau-web/GTTvuClub/anh-trang-tu-dong/05-Chi tiết hoạt động.webp' },
      { ten: 'Tin tức', anh: '/mau-web/GTTvuClub/anh-trang-tu-dong/06-Tin tức.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/GTTvuClub/anh-trang-tu-dong/07-Giới thiệu.webp' },
    ],
    demo: '/mau-web/GTTvuClub/ban-build/index.html',
    nguonZip: '/mau-web/GTTvuClub/nguon.zip',
  },
  {
    id: 'GTcar',
    ten: 'AutoVela – Showroom ô tô',
    luotBanCoSan: 128, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'khac',
    mau: 'toi',
    gia: 175000,
    giaGoc: 350000, // giá gốc (có = đang khuyến mãi)
    moTa: 'Website giới thiệu showroom ô tô giao diện tối hiện đại: danh sách xe có lọc theo dòng xe, hãng, khoảng giá; trang chi tiết xe chọn màu, thông số; dịch vụ bảo dưỡng, tin tức, liên hệ và đặt lịch lái thử lưu lại trên trình duyệt.',
    danhGia: { diem: 5.0, luot: 3 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-10-31',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, menu trên cùng, có trang chi tiết cho từng xe và hộp tìm kiếm nhanh',
    soTrang: '7 trang (Trang chủ, Sản phẩm, Chi tiết xe, Dịch vụ, Tin tức, Liên hệ, Đặt lịch lái thử)',
    bienThe: 'Nền tối, xanh ngọc',
    anh: [layAnh('GTcar')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTcar/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTcar/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Danh sách xe', anh: '/mau-web/GTcar/anh-trang-tu-dong/02-Danh sách xe.webp' },
      { ten: 'Chi tiết xe', anh: '/mau-web/GTcar/anh-trang-tu-dong/03-Chi tiết xe.webp' },
      { ten: 'Dịch vụ', anh: '/mau-web/GTcar/anh-trang-tu-dong/04-Dịch vụ.webp' },
      { ten: 'Tin tức', anh: '/mau-web/GTcar/anh-trang-tu-dong/05-Tin tức.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/GTcar/anh-trang-tu-dong/06-Liên hệ.webp' },
      { ten: 'Đặt lịch lái thử', anh: '/mau-web/GTcar/anh-trang-tu-dong/07-Đặt lịch lái thử.webp' },
    ],
    demo: '/mau-web/GTcar/ban-build/index.html',
    nguonZip: '/mau-web/GTcar/nguon.zip',
  },
  {
    id: 'BHElearn',
    ten: 'Elearn Academy – Học online',
    luotBanCoSan: 18, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'ban-hang',
    nganh: 'giao-duc',
    mau: 'xanh-dam',
    gia: 450000,
    giaGoc: 600000, // giá gốc (có = đang khuyến mãi)
    moTa: 'Website bán khóa học trực tuyến: danh sách khóa học có lọc theo danh mục, mức giá, trình độ; trang chi tiết khóa học, combo ưu đãi, giảng viên, blog, giỏ hàng, đăng nhập / đăng ký, trang học tập và lịch sử đơn hàng.',
    danhGia: { diem: 4.9, luot: 4 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-08',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, menu trên cùng, có giỏ hàng và tài khoản học viên',
    soTrang: '15+ trang (Trang chủ, Khóa học, Chi tiết khóa học, Combo, Giảng viên, Blog, Giỏ hàng, Tài khoản, Học tập, Liên hệ...)',
    bienThe: 'Xanh dương đậm, vàng chanh',
    anh: [layAnh('BHElearn')],
    anhToanTrang: { 'may-tinh': '/mau-web/BHElearn/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/BHElearn/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Khóa học', anh: '/mau-web/BHElearn/anh-trang-tu-dong/02-Khóa học.webp' },
      { ten: 'Chi tiết khóa học', anh: '/mau-web/BHElearn/anh-trang-tu-dong/03-Chi tiết khóa học.webp' },
      { ten: 'Combo ưu đãi', anh: '/mau-web/BHElearn/anh-trang-tu-dong/04-Combo ưu đãi.webp' },
      { ten: 'Giảng viên', anh: '/mau-web/BHElearn/anh-trang-tu-dong/05-Giảng viên.webp' },
      { ten: 'Blog', anh: '/mau-web/BHElearn/anh-trang-tu-dong/06-Blog.webp' },
      { ten: 'Giỏ hàng', anh: '/mau-web/BHElearn/anh-trang-tu-dong/07-Giỏ hàng.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/BHElearn/anh-trang-tu-dong/08-Liên hệ.webp' },
    ],
    demo: '/mau-web/BHElearn/ban-build/index.html',
    nguonZip: '/mau-web/BHElearn/nguon.zip',
  },
  {
    id: 'LDHaneul',
    ten: 'Haneul Academy – Tiếng Hàn',
    luotBanCoSan: 23, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'landing-page',
    nganh: 'giao-duc',
    mau: 'xanh-duong',
    gia: 250000,
    giaGoc: 350000, // giá gốc (có = đang khuyến mãi)
    moTa: 'Landing page trung tâm tiếng Hàn: khóa học TOPIK lọc theo cấp độ, hoạt động văn hóa Hàn Quốc, đội ngũ giảng viên, đánh giá học viên, giỏ hàng, thanh toán khóa học và form đăng ký tư vấn.',
    danhGia: { diem: 4.8, luot: 5 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-08',
    moi: true, // nhãn "Mới"
    boCuc: 'Landing page một trang cuộn dọc, có giỏ hàng',
    soTrang: '1 trang, 6 mục (Trang chủ, Khóa học, Hoạt động, Giảng viên, Đánh giá, Liên hệ) + giỏ hàng, thanh toán',
    bienThe: 'Xanh dương, cam',
    anh: [layAnh('LDHaneul')],
    anhToanTrang: { 'may-tinh': '/mau-web/LDHaneul/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/LDHaneul/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Khóa học', anh: '/mau-web/LDHaneul/anh-trang-tu-dong/02-Khóa học.webp' },
      { ten: 'Hoạt động', anh: '/mau-web/LDHaneul/anh-trang-tu-dong/03-Hoạt động.webp' },
      { ten: 'Giảng viên', anh: '/mau-web/LDHaneul/anh-trang-tu-dong/04-Giảng viên.webp' },
      { ten: 'Đánh giá', anh: '/mau-web/LDHaneul/anh-trang-tu-dong/05-Đánh giá.webp' },
      { ten: 'Đăng ký tư vấn', anh: '/mau-web/LDHaneul/anh-trang-tu-dong/06-Đăng ký tư vấn.webp' },
    ],
    demo: '/mau-web/LDHaneul/ban-build/index.html',
    nguonZip: '/mau-web/LDHaneul/nguon.zip',
  },
  {
    id: 'LDKohi',
    ten: 'Kohi – Tiếng Nhật & Du học',
    luotBanCoSan: 15, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'landing-page',
    nganh: 'giao-duc',
    mau: 'do',
    gia: 200000,
    moTa: 'Landing page khóa học tiếng Nhật N5 – N2 và tư vấn du học Nhật Bản: lộ trình học theo cấp độ, lý do chọn trung tâm, ưu đãi có đếm ngược, giảng viên, cảm nhận học viên, câu hỏi thường gặp và form đăng ký lưu lịch sử.',
    danhGia: { diem: 4.7, luot: 4 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-08',
    moi: true, // nhãn "Mới"
    boCuc: 'Landing page một trang cuộn dọc',
    soTrang: '1 trang, 7 mục (Trang chủ, Lộ trình, Lý do, Ưu đãi, Giảng viên, Cảm nhận, Đăng ký) + hộp chi tiết lộ trình',
    bienThe: 'Đỏ, trắng',
    anh: [layAnh('LDKohi')],
    anhToanTrang: { 'may-tinh': '/mau-web/LDKohi/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/LDKohi/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Lộ trình học', anh: '/mau-web/LDKohi/anh-trang-tu-dong/02-Lộ trình học.webp' },
      { ten: 'Lý do chọn Kohi', anh: '/mau-web/LDKohi/anh-trang-tu-dong/03-Lý do chọn Kohi.webp' },
      { ten: 'Ưu đãi', anh: '/mau-web/LDKohi/anh-trang-tu-dong/04-Ưu đãi.webp' },
      { ten: 'Giảng viên', anh: '/mau-web/LDKohi/anh-trang-tu-dong/05-Giảng viên.webp' },
      { ten: 'Cảm nhận', anh: '/mau-web/LDKohi/anh-trang-tu-dong/06-Cảm nhận.webp' },
      { ten: 'Đăng ký', anh: '/mau-web/LDKohi/anh-trang-tu-dong/07-Đăng ký.webp' },
    ],
    demo: '/mau-web/LDKohi/ban-build/index.html',
    nguonZip: '/mau-web/LDKohi/nguon.zip',
  },
  {
    id: 'PLLoran',
    ten: 'Loran. – Portfolio scrapbook',
    luotBanCoSan: 12, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'portfolio',
    nganh: 'khac',
    mau: 'xanh-la',
    gia: 150000,
    giaGoc: 300000, // giá gốc (có = đang khuyến mãi)
    moTa: 'Portfolio cá nhân phong cách scrapbook thiên nhiên cho nhiếp ảnh gia, content creator: giới thiệu, dự án nổi bật (trang chi tiết từng dự án), dịch vụ, đối tác, liên hệ; có trang tùy chỉnh nội dung và ảnh ngay trên trình duyệt.',
    danhGia: { diem: 4.9, luot: 3 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-08',
    moi: true, // nhãn "Mới"
    boCuc: 'Một trang cuộn dọc dạng thẻ, có trang chi tiết dự án và trang tùy chỉnh',
    soTrang: '1 trang, 5 mục (Trang chủ, Giới thiệu, Dự án, Dịch vụ, Liên hệ) + chi tiết dự án, tùy chỉnh',
    bienThe: 'Xanh rêu, kem',
    anh: [layAnh('PLLoran')],
    anhToanTrang: { 'may-tinh': '/mau-web/PLLoran/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/PLLoran/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/PLLoran/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Dự án', anh: '/mau-web/PLLoran/anh-trang-tu-dong/03-Dự án.webp' },
      { ten: 'Dịch vụ', anh: '/mau-web/PLLoran/anh-trang-tu-dong/04-Dịch vụ.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/PLLoran/anh-trang-tu-dong/05-Liên hệ.webp' },
      { ten: 'Chi tiết dự án', anh: '/mau-web/PLLoran/anh-trang-tu-dong/06-Chi tiết dự án.webp' },
      { ten: 'Tùy chỉnh nội dung', anh: '/mau-web/PLLoran/anh-trang-tu-dong/07-Tùy chỉnh nội dung.webp' },
    ],
    demo: '/mau-web/PLLoran/ban-build/index.html',
    nguonZip: '/mau-web/PLLoran/nguon.zip',
  },
  {
    id: 'GTThanDong',
    ten: 'Ngoại ngữ Thần Đồng',
    luotBanCoSan: 20, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'giao-duc',
    mau: 'cam',
    gia: 350000,
    moTa: 'Website giới thiệu trung tâm tiếng Anh cho trẻ em và thanh thiếu niên: giới thiệu trung tâm, khóa học lọc theo độ tuổi và trình độ, trang chi tiết khóa học, hoạt động ngoại khóa, tin tức, hệ thống cơ sở và form đăng ký tư vấn.',
    danhGia: { diem: 4.8, luot: 6 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-08',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, menu trên cùng, có trang chi tiết khóa học, hoạt động, bài viết',
    soTrang: '6 trang chính (Trang chủ, Giới thiệu, Khóa học, Hoạt động, Tin tức, Liên hệ) + trang chi tiết',
    bienThe: 'Cam, hồng, xanh dương',
    anh: [layAnh('GTThanDong')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTThanDong/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTThanDong/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/GTThanDong/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Khóa học', anh: '/mau-web/GTThanDong/anh-trang-tu-dong/03-Khóa học.webp' },
      { ten: 'Chi tiết khóa học', anh: '/mau-web/GTThanDong/anh-trang-tu-dong/04-Chi tiết khóa học.webp' },
      { ten: 'Hoạt động', anh: '/mau-web/GTThanDong/anh-trang-tu-dong/05-Hoạt động.webp' },
      { ten: 'Tin tức', anh: '/mau-web/GTThanDong/anh-trang-tu-dong/06-Tin tức.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/GTThanDong/anh-trang-tu-dong/07-Liên hệ.webp' },
    ],
    demo: '/mau-web/GTThanDong/ban-build/index.html',
    nguonZip: '/mau-web/GTThanDong/nguon.zip',
  },
  {
    id: 'BHNovaTech',
    ten: 'NovaTech – Siêu thị công nghệ',
    luotBanCoSan: 26, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'ban-hang',
    nganh: 'cong-nghe',
    mau: 'xanh-dam',
    gia: 600000,
    giaGoc: 800000, // giá gốc (có = đang khuyến mãi)
    moTa: 'Website bán thiết bị điện tử giao diện tối: sản phẩm lọc theo danh mục, giá, thương hiệu; chi tiết sản phẩm chọn màu và phiên bản, kho voucher khuyến mãi, tin tức, giỏ hàng, tài khoản và trang quản trị sản phẩm, đơn hàng, danh mục.',
    danhGia: { diem: 4.9, luot: 5 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-08',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, menu trên cùng, có khu quản trị riêng',
    soTrang: '15+ trang (cửa hàng + quản trị: Tổng quan, Sản phẩm, Đơn hàng, Danh mục)',
    bienThe: 'Xanh navy, xanh neon',
    anh: [layAnh('BHNovaTech')],
    anhToanTrang: { 'may-tinh': '/mau-web/BHNovaTech/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/BHNovaTech/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/BHNovaTech/anh-trang-tu-dong/02-Sản phẩm.webp' },
      { ten: 'Chi tiết sản phẩm', anh: '/mau-web/BHNovaTech/anh-trang-tu-dong/03-Chi tiết sản phẩm.webp' },
      { ten: 'Khuyến mãi', anh: '/mau-web/BHNovaTech/anh-trang-tu-dong/04-Khuyến mãi.webp' },
      { ten: 'Tin tức', anh: '/mau-web/BHNovaTech/anh-trang-tu-dong/05-Tin tức.webp' },
      { ten: 'Giỏ hàng', anh: '/mau-web/BHNovaTech/anh-trang-tu-dong/06-Giỏ hàng.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/BHNovaTech/anh-trang-tu-dong/07-Liên hệ.webp' },
      { ten: 'Quản trị', anh: '/mau-web/BHNovaTech/anh-trang-tu-dong/08-Quản trị.webp' },
    ],
    demo: '/mau-web/BHNovaTech/ban-build/index.html',
    nguonZip: '/mau-web/BHNovaTech/nguon.zip',
  },
  {
    id: 'BHTechBazaar',
    ten: 'TechBazaar – Cửa hàng công nghệ',
    luotBanCoSan: 17, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'ban-hang',
    nganh: 'cong-nghe',
    mau: 'toi',
    gia: 550000,
    moTa: 'Website bán thiết bị công nghệ phong cách neon: menu danh mục bên trái, giỏ hàng luôn hiện bên phải, flash sale đếm ngược, hàng mới, chi tiết sản phẩm, thanh toán, theo dõi đơn hàng, yêu thích, tài khoản và trang quản trị.',
    danhGia: { diem: 4.7, luot: 4 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-08',
    moi: true, // nhãn "Mới"
    boCuc: 'Bố cục 3 cột (danh mục, nội dung, giỏ hàng), có khu quản trị riêng',
    soTrang: '20+ trang (cửa hàng + quản trị: Tổng quan, Sản phẩm, Danh mục, Đơn hàng, Khuyến mãi)',
    bienThe: 'Nền tối, xanh neon',
    anh: [layAnh('BHTechBazaar')],
    anhToanTrang: { 'may-tinh': '/mau-web/BHTechBazaar/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/BHTechBazaar/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/BHTechBazaar/anh-trang-tu-dong/02-Sản phẩm.webp' },
      { ten: 'Chi tiết sản phẩm', anh: '/mau-web/BHTechBazaar/anh-trang-tu-dong/03-Chi tiết sản phẩm.webp' },
      { ten: 'Khuyến mãi', anh: '/mau-web/BHTechBazaar/anh-trang-tu-dong/04-Khuyến mãi.webp' },
      { ten: 'Hàng mới', anh: '/mau-web/BHTechBazaar/anh-trang-tu-dong/05-Hàng mới.webp' },
      { ten: 'Giỏ hàng', anh: '/mau-web/BHTechBazaar/anh-trang-tu-dong/06-Giỏ hàng.webp' },
      { ten: 'Tài khoản', anh: '/mau-web/BHTechBazaar/anh-trang-tu-dong/07-Tài khoản.webp' },
      { ten: 'Quản trị', anh: '/mau-web/BHTechBazaar/anh-trang-tu-dong/08-Quản trị.webp' },
    ],
    demo: '/mau-web/BHTechBazaar/ban-build/index.html',
    nguonZip: '/mau-web/BHTechBazaar/nguon.zip',
  },
  {
    id: 'LDNesiPhoto',
    ten: 'NesiPhoto – Studio chụp ảnh',
    luotBanCoSan: 11, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'landing-page',
    nganh: 'khac',
    mau: 'hong',
    gia: 150000,
    giaGoc: 200000, // Flash Sale -25%
    moTa: 'Landing page HTML cho studio chụp ảnh: dịch vụ chụp, portfolio xem ảnh lớn, lý do chọn studio, cảm nhận khách hàng, bảng giá các gói chụp và form đặt lịch.',
    danhGia: { diem: 4.8, luot: 4 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-08',
    moi: true, // nhãn "Mới"
    boCuc: 'Landing page HTML một trang cuộn dọc',
    soTrang: '1 trang, 7 mục (Trang chủ, Dịch vụ, Portfolio, Ưu điểm, Bảng giá, Đánh giá, Đặt lịch)',
    bienThe: 'Hồng, trắng',
    anh: [layAnh('LDNesiPhoto')],
    anhToanTrang: { 'may-tinh': '/mau-web/LDNesiPhoto/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/LDNesiPhoto/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Dịch vụ', anh: '/mau-web/LDNesiPhoto/anh-trang-tu-dong/02-Dịch vụ.webp' },
      { ten: 'Portfolio', anh: '/mau-web/LDNesiPhoto/anh-trang-tu-dong/03-Portfolio.webp' },
      { ten: 'Ưu điểm', anh: '/mau-web/LDNesiPhoto/anh-trang-tu-dong/04-Ưu điểm.webp' },
      { ten: 'Bảng giá', anh: '/mau-web/LDNesiPhoto/anh-trang-tu-dong/05-Bảng giá.webp' },
      { ten: 'Đánh giá', anh: '/mau-web/LDNesiPhoto/anh-trang-tu-dong/06-Đánh giá.webp' },
      { ten: 'Đặt lịch', anh: '/mau-web/LDNesiPhoto/anh-trang-tu-dong/07-Đặt lịch.webp' },
    ],
    demo: '/mau-web/LDNesiPhoto/ban-build/index.html',
    nguonZip: '/mau-web/LDNesiPhoto/nguon.zip',
  },
  {
    id: 'GTSouth',
    ten: 'SOUTH – Nhà ở cao cấp',
    luotBanCoSan: 8, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'xay-dung',
    mau: 'toi',
    gia: 400000,
    giaGoc: 500000, // giá gốc (có = đang khuyến mãi)
    moTa: 'Website giới thiệu công ty xây dựng và phát triển nhà ở cao cấp, phong cách sang trọng nền tối: bộ lọc tìm nhà nhiều tiêu chí (thành phố, loại hình, diện tích, phòng ngủ...), danh mục biệt thự và căn hộ, xem chi tiết từng công trình, lưu yêu thích, đổi giá VND / USD, đội ngũ tư vấn, bản tin và đặt lịch xem nhà.',
    danhGia: { diem: 4.8, luot: 3 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-08',
    moi: true, // nhãn "Mới"
    boCuc: 'Một trang cuộn dọc nền tối, menu chuyển mục, có hộp chi tiết công trình và đặt lịch',
    soTrang: '1 trang, 6 mục (Trang chủ, Tìm kiếm, Danh mục nhà ở, Đội ngũ, Bản tin, Liên hệ) + chi tiết, đã lưu, đặt lịch',
    bienThe: 'Đen, vàng đồng',
    anh: [layAnh('GTSouth')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTSouth/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTSouth/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Tìm kiếm nhà ở', anh: '/mau-web/GTSouth/anh-trang-tu-dong/02-Tìm kiếm bất động sản.webp' },
      { ten: 'Danh mục nhà ở', anh: '/mau-web/GTSouth/anh-trang-tu-dong/03-Danh mục bất động sản.webp' },
      { ten: 'Đội ngũ tư vấn', anh: '/mau-web/GTSouth/anh-trang-tu-dong/04-Đội ngũ môi giới.webp' },
      { ten: 'Bản tin', anh: '/mau-web/GTSouth/anh-trang-tu-dong/05-Bản tin.webp' },
      { ten: 'Đặt lịch xem nhà', anh: '/mau-web/GTSouth/anh-trang-tu-dong/06-Đặt lịch xem nhà.webp' },
    ],
    demo: '/mau-web/GTSouth/ban-build/index.html',
    nguonZip: '/mau-web/GTSouth/nguon.zip',
  },
  {
    id: 'BHPlatesMeal',
    ten: 'Plates Meal – Burger đường phố',
    luotBanCoSan: 6, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'ban-hang',
    nganh: 'khac',
    mau: 'xanh-duong',
    gia: 300000,
    giaGoc: 400000, // Flash Sale -25%
    moTa: 'Website bán đồ ăn nhanh phong cách burger đường phố tông xanh hoàng gia và vàng nổi bật, chữ in hoa mạnh mẽ: hệ thống cửa hàng có tìm kiếm theo thành phố và bản đồ, giới thiệu thương hiệu, thực đơn lọc theo nhóm món, xem chi tiết món, giỏ hàng đặt món nhanh, kho mã giảm giá và đặt bàn.',
    danhGia: { diem: 4.7, luot: 4 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-10-31',
    moi: true, // nhãn "Mới"
    boCuc: 'Một trang đổi mục bằng menu, có giỏ hàng trượt bên và hộp đặt bàn',
    soTrang: '4 mục (Cửa hàng, Giới thiệu, Thực đơn, Khuyến mãi) + chi tiết món, giỏ hàng, đặt bàn',
    bienThe: 'Xanh hoàng gia, vàng, đỏ',
    anh: [layAnh('BHPlatesMeal')],
    anhToanTrang: { 'may-tinh': '/mau-web/BHPlatesMeal/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Cửa hàng', anh: '/mau-web/BHPlatesMeal/anh-trang-tu-dong/01-Cửa hàng.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/BHPlatesMeal/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Thực đơn', anh: '/mau-web/BHPlatesMeal/anh-trang-tu-dong/03-Thực đơn.webp' },
      { ten: 'Khuyến mãi', anh: '/mau-web/BHPlatesMeal/anh-trang-tu-dong/04-Khuyến mãi.webp' },
    ],
    demo: '/mau-web/BHPlatesMeal/ban-build/index.html',
    nguonZip: '/mau-web/BHPlatesMeal/nguon.zip',
  },
  {
    id: 'PLNgocDev',
    ten: 'NgocDev – Portfolio lập trình viên',
    luotBanCoSan: 5, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'portfolio',
    nganh: 'khac',
    mau: 'xanh-dam',
    gia: 200000,
    moTa: 'Website portfolio cá nhân cho lập trình viên frontend và nhà thiết kế UI/UX phong cách cyber neon nền xanh đêm: ảnh chân dung tách nền đổi được ngay trên trang, giới thiệu bản thân, danh mục dự án có lọc và trang chi tiết, bảng kỹ năng theo nhóm, blog chia sẻ kinh nghiệm, tải CV và form liên hệ hợp tác.',
    danhGia: { diem: 4.8, luot: 3 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-10',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, nền tối hiệu ứng neon, ảnh chân dung lớn ở đầu trang',
    soTrang: '7 trang (Trang chủ, Giới thiệu, Dự án, Chi tiết dự án, Kỹ năng, Blog, Liên hệ)',
    bienThe: 'Xanh đêm, xanh neon, tím',
    anh: [layAnh('PLNgocDev')],
    anhToanTrang: { 'may-tinh': '/mau-web/PLNgocDev/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/PLNgocDev/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/PLNgocDev/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Dự án', anh: '/mau-web/PLNgocDev/anh-trang-tu-dong/03-Dự án.webp' },
      { ten: 'Chi tiết dự án', anh: '/mau-web/PLNgocDev/anh-trang-tu-dong/04-Chi tiết dự án.webp' },
      { ten: 'Kỹ năng', anh: '/mau-web/PLNgocDev/anh-trang-tu-dong/05-Kỹ năng.webp' },
      { ten: 'Blog', anh: '/mau-web/PLNgocDev/anh-trang-tu-dong/06-Blog.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/PLNgocDev/anh-trang-tu-dong/07-Liên hệ.webp' },
    ],
    demo: '/mau-web/PLNgocDev/ban-build/index.html',
    nguonZip: '/mau-web/PLNgocDev/nguon.zip',
  },
  {
    id: 'BHGlowSkin',
    ten: 'GlowSkin – Mỹ phẩm thiên nhiên',
    luotBanCoSan: 5, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'lam-dep',
    mau: 'hong',
    gia: 450000,
    moTa: 'Website giới thiệu thương hiệu mỹ phẩm chăm sóc da tông hồng pastel dịu nhẹ, khung bo tròn mềm mại: banner sản phẩm nổi bật, danh mục kem chống nắng, serum, kem dưỡng có lọc và tìm kiếm, chi tiết sản phẩm kèm hướng dẫn dùng, bộ sưu tập theo bộ, cẩm nang dưỡng da, trang đánh giá khách hàng và form đặt lịch tư vấn da.',
    danhGia: { diem: 4.8, luot: 4 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-10',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, khung hồng bo tròn lớn, banner người mẫu bên phải',
    soTrang: '8 trang (Trang chủ, Sản phẩm, Chi tiết, Bộ sưu tập, Dưỡng da, Đánh giá, Giới thiệu, Liên hệ)',
    bienThe: 'Hồng pastel, trắng',
    anh: [layAnh('BHGlowSkin')],
    anhToanTrang: { 'may-tinh': '/mau-web/BHGlowSkin/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/BHGlowSkin/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/BHGlowSkin/anh-trang-tu-dong/02-Sản phẩm.webp' },
      { ten: 'Chi tiết sản phẩm', anh: '/mau-web/BHGlowSkin/anh-trang-tu-dong/03-Chi tiết sản phẩm.webp' },
      { ten: 'Bộ sưu tập', anh: '/mau-web/BHGlowSkin/anh-trang-tu-dong/04-Bộ sưu tập.webp' },
      { ten: 'Dưỡng da', anh: '/mau-web/BHGlowSkin/anh-trang-tu-dong/05-Dưỡng da.webp' },
      { ten: 'Đánh giá', anh: '/mau-web/BHGlowSkin/anh-trang-tu-dong/06-Đánh giá.webp' },
      { ten: 'Về chúng tôi', anh: '/mau-web/BHGlowSkin/anh-trang-tu-dong/07-Về chúng tôi.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/BHGlowSkin/anh-trang-tu-dong/08-Liên hệ.webp' },
    ],
    demo: '/mau-web/BHGlowSkin/ban-build/index.html',
    nguonZip: '/mau-web/BHGlowSkin/nguon.zip',
  },
  {
    id: 'LDDiorama',
    ten: 'Kawaii Diorama – Căn phòng 3D',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'landing-page',
    nganh: 'khac',
    mau: 'hong',
    gia: 150000,
    moTa: 'Landing page 3D tương tác (giao diện tiếng Anh): căn phòng hoạt hình dựng bằng Three.js, nhân vật thỏ Mochi đi lại theo cú bấm, bấm vào TV, khung tranh, tủ đồ, hộp thư để mở từng mục giới thiệu, phòng trưng bày, danh sách tính năng và form gửi lời nhắn. Thiết kế gốc của Tooplate (ghi nguồn ở chân trang).',
    danhGia: { diem: 4.6, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-10',
    moi: true, // nhãn "Mới"
    boCuc: 'Một trang 3D, mỗi đồ vật trong phòng mở một mục nội dung',
    soTrang: '1 trang 3D, 4 mục (Giới thiệu, Phòng trưng bày, Tủ đồ, Hộp thư)',
    bienThe: 'Hồng, xanh mint, tím pastel',
    anh: [layAnh('LDDiorama')],
    anhToanTrang: { 'may-tinh': '/mau-web/LDDiorama/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Căn phòng 3D', anh: '/mau-web/LDDiorama/anh-trang-tu-dong/01-Căn phòng 3D.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/LDDiorama/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Phòng trưng bày', anh: '/mau-web/LDDiorama/anh-trang-tu-dong/03-Phòng trưng bày.webp' },
      { ten: 'Tủ đồ', anh: '/mau-web/LDDiorama/anh-trang-tu-dong/04-Tủ đồ.webp' },
      { ten: 'Hộp thư liên hệ', anh: '/mau-web/LDDiorama/anh-trang-tu-dong/05-Hộp thư liên hệ.webp' },
    ],
    demo: '/mau-web/LDDiorama/ban-build/index.html',
    nguonZip: '/mau-web/LDDiorama/nguon.zip',
  },
  {
    id: 'BHExoSome',
    ten: 'ExoSome – Mỹ phẩm công nghệ sinh học',
    luotBanCoSan: 4, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'lam-dep',
    mau: 'xanh-duong',
    gia: 450000,
    moTa: 'Website giới thiệu thương hiệu mỹ phẩm công nghệ Exosome tông xanh dương khoa học sáng sạch: banner hiệu ứng tế bào, giới thiệu thương hiệu, trang giải thích công nghệ, danh mục serum, kem dưỡng có lọc và sắp xếp, chi tiết sản phẩm, ứng dụng theo vấn đề da, cảm nhận khách hàng, quy trình dùng sáng tối, yêu thích và form tư vấn.',
    danhGia: { diem: 4.8, luot: 3 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-10',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, nền trắng xanh nhạt, banner hình tế bào phát sáng',
    soTrang: '10 trang (Trang chủ, Giới thiệu, Công nghệ, Sản phẩm, Chi tiết, Ứng dụng, Phản hồi, Hướng dẫn, Liên hệ, Yêu thích)',
    bienThe: 'Xanh dương, trắng',
    anh: [layAnh('BHExoSome')],
    anhToanTrang: { 'may-tinh': '/mau-web/BHExoSome/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/BHExoSome/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/BHExoSome/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Công nghệ', anh: '/mau-web/BHExoSome/anh-trang-tu-dong/03-Công nghệ.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/BHExoSome/anh-trang-tu-dong/04-Sản phẩm.webp' },
      { ten: 'Chi tiết sản phẩm', anh: '/mau-web/BHExoSome/anh-trang-tu-dong/05-Chi tiết sản phẩm.webp' },
      { ten: 'Ứng dụng', anh: '/mau-web/BHExoSome/anh-trang-tu-dong/06-Ứng dụng.webp' },
      { ten: 'Phản hồi', anh: '/mau-web/BHExoSome/anh-trang-tu-dong/07-Phản hồi.webp' },
      { ten: 'Hướng dẫn', anh: '/mau-web/BHExoSome/anh-trang-tu-dong/08-Hướng dẫn.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/BHExoSome/anh-trang-tu-dong/09-Liên hệ.webp' },
    ],
    demo: '/mau-web/BHExoSome/ban-build/index.html',
    nguonZip: '/mau-web/BHExoSome/nguon.zip',
  },
  {
    id: 'BHBemiCro',
    ten: 'BemiCro – Dinh dưỡng rau mầm',
    luotBanCoSan: 4, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'ban-hang',
    nganh: 'lam-dep',
    mau: 'xanh-la',
    gia: 400000,
    giaGoc: 500000, // Flash Sale -20%
    moTa: 'Website bán sản phẩm dinh dưỡng rau mầm tự nhiên tông xanh lá tươi mát: banner ưu đãi có mã giảm giá, danh mục sản phẩm có tìm kiếm và lọc, chi tiết sản phẩm kèm thành phần và cách dùng, trang lợi ích dinh dưỡng, đánh giá khách hàng có form gửi cảm nhận, câu hỏi thường gặp, giỏ hàng, thanh toán và form tư vấn.',
    danhGia: { diem: 4.8, luot: 3 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-10',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, nền trắng xanh lá, banner ưu đãi bo cong',
    soTrang: '10 trang (Trang chủ, Sản phẩm, Chi tiết, Lợi ích, Đánh giá, Câu hỏi, Giới thiệu, Liên hệ, Giỏ hàng, Thanh toán)',
    bienThe: 'Xanh lá, trắng',
    anh: [layAnh('BHBemiCro')],
    anhToanTrang: { 'may-tinh': '/mau-web/BHBemiCro/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/BHBemiCro/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/BHBemiCro/anh-trang-tu-dong/02-Sản phẩm.webp' },
      { ten: 'Chi tiết sản phẩm', anh: '/mau-web/BHBemiCro/anh-trang-tu-dong/03-Chi tiết sản phẩm.webp' },
      { ten: 'Lợi ích', anh: '/mau-web/BHBemiCro/anh-trang-tu-dong/04-Lợi ích.webp' },
      { ten: 'Đánh giá', anh: '/mau-web/BHBemiCro/anh-trang-tu-dong/05-Đánh giá.webp' },
      { ten: 'Câu hỏi', anh: '/mau-web/BHBemiCro/anh-trang-tu-dong/06-Câu hỏi.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/BHBemiCro/anh-trang-tu-dong/07-Giới thiệu.webp' },
      { ten: 'Giỏ hàng', anh: '/mau-web/BHBemiCro/anh-trang-tu-dong/08-Giỏ hàng.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/BHBemiCro/anh-trang-tu-dong/09-Liên hệ.webp' },
    ],
    demo: '/mau-web/BHBemiCro/ban-build/index.html',
    nguonZip: '/mau-web/BHBemiCro/nguon.zip',
  },
  {
    id: 'LDTorriden',
    ten: 'Torriden Dive In – Landing serum',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'landing-page',
    nganh: 'lam-dep',
    mau: 'xanh-duong',
    gia: 200000,
    moTa: 'Landing page giới thiệu một sản phẩm serum cấp ẩm tông xanh nước trong trẻo: banner người mẫu và chai serum, lợi ích nổi bật, công nghệ và thành phần có thẻ bấm đổi nội dung, hiệu quả trên làn da kèm quy trình dùng 4 bước, đánh giá khách hàng, câu hỏi thường gặp và khối kêu gọi đặt mua, hộp xem chi tiết sản phẩm.',
    danhGia: { diem: 4.7, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-10',
    moi: true, // nhãn "Mới"
    boCuc: 'Một trang cuộn dọc, menu cuộn tới từng mục, hộp chi tiết sản phẩm',
    soTrang: '1 trang, 7 mục (Trang chủ, Lợi ích, Thành phần, Hiệu quả, Đánh giá, Câu hỏi, Đặt mua)',
    bienThe: 'Xanh nước, trắng',
    anh: [layAnh('LDTorriden')],
    anhToanTrang: { 'may-tinh': '/mau-web/LDTorriden/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/LDTorriden/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Lợi ích', anh: '/mau-web/LDTorriden/anh-trang-tu-dong/02-Lợi ích.webp' },
      { ten: 'Thành phần', anh: '/mau-web/LDTorriden/anh-trang-tu-dong/03-Thành phần.webp' },
      { ten: 'Hiệu quả', anh: '/mau-web/LDTorriden/anh-trang-tu-dong/04-Hiệu quả.webp' },
      { ten: 'Đánh giá', anh: '/mau-web/LDTorriden/anh-trang-tu-dong/05-Đánh giá.webp' },
      { ten: 'Câu hỏi', anh: '/mau-web/LDTorriden/anh-trang-tu-dong/06-Câu hỏi.webp' },
      { ten: 'Đặt mua', anh: '/mau-web/LDTorriden/anh-trang-tu-dong/07-Đặt mua.webp' },
    ],
    demo: '/mau-web/LDTorriden/ban-build/index.html',
    nguonZip: '/mau-web/LDTorriden/nguon.zip',
  },
  {
    id: 'TTNhaTrang247',
    ten: 'Tin Nha Trang 247 – Báo điện tử',
    luotBanCoSan: 4, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'tin-tuc',
    nganh: 'khac',
    mau: 'cam',
    gia: 350000,
    moTa: 'Website tin tức địa phương kiểu báo điện tử tông cam trắng: thanh chuyên mục (giải trí, sức khỏe, thể thao, công nghệ), tin nổi bật và tin mới nhất, trang tất cả tin có lọc theo chuyên mục, chi tiết bài viết kèm tin đọc nhiều, kênh video, tìm kiếm, lưu bài viết để đọc lại, khối quảng cáo, giới thiệu tòa soạn và form gửi tin, đóng góp bài viết.',
    danhGia: { diem: 4.7, luot: 3 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-11',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, đầu trang kiểu báo (ngày giờ, thời tiết, thanh chuyên mục cam), cột phải tin đọc nhiều và quảng cáo',
    soTrang: '9 trang (Trang chủ, Tin tức, Chuyên mục, Chi tiết bài viết, Video, Tìm kiếm, Tin đã lưu, Giới thiệu, Liên hệ)',
    bienThe: 'Cam, trắng, xanh đậm',
    anh: [layAnh('TTNhaTrang247')],
    anhToanTrang: { 'may-tinh': '/mau-web/TTNhaTrang247/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/TTNhaTrang247/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Tin tức', anh: '/mau-web/TTNhaTrang247/anh-trang-tu-dong/02-Tin tức.webp' },
      { ten: 'Chi tiết bài viết', anh: '/mau-web/TTNhaTrang247/anh-trang-tu-dong/03-Chi tiết bài viết.webp' },
      { ten: 'Chuyên mục', anh: '/mau-web/TTNhaTrang247/anh-trang-tu-dong/04-Chuyên mục.webp' },
      { ten: 'Video', anh: '/mau-web/TTNhaTrang247/anh-trang-tu-dong/05-Video.webp' },
      { ten: 'Tin đã lưu', anh: '/mau-web/TTNhaTrang247/anh-trang-tu-dong/06-Tin đã lưu.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/TTNhaTrang247/anh-trang-tu-dong/07-Giới thiệu.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/TTNhaTrang247/anh-trang-tu-dong/08-Liên hệ.webp' },
    ],
    demo: '/mau-web/TTNhaTrang247/ban-build/index.html',
    nguonZip: '/mau-web/TTNhaTrang247/nguon.zip',
  },
  {
    id: 'GTVietPipe',
    ten: 'VietPipe – Ống nhựa PVC',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'xay-dung',
    mau: 'cam',
    gia: 300000,
    moTa: 'Website giới thiệu doanh nghiệp sản xuất ống nhựa PVC tông xanh navy và cam: banner giải pháp, giới thiệu nhà máy kèm số liệu nổi bật, danh mục sản phẩm ống và phụ kiện kèm tiêu chuẩn, cam kết chất lượng, ứng dụng theo lĩnh vực, tải brochure và form nhận báo giá nhanh.',
    danhGia: { diem: 4.7, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-11',
    moi: true, // nhãn "Mới"
    boCuc: 'Một trang cuộn dọc, menu cuộn tới từng mục, thanh thông tin liên hệ trên cùng',
    soTrang: '1 trang, 6 mục (Trang chủ, Về chúng tôi, Sản phẩm, Ưu điểm, Ứng dụng, Liên hệ)',
    bienThe: 'Xanh navy, cam',
    anh: [layAnh('GTVietPipe')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTVietPipe/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTVietPipe/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Về chúng tôi', anh: '/mau-web/GTVietPipe/anh-trang-tu-dong/02-Về chúng tôi.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/GTVietPipe/anh-trang-tu-dong/03-Sản phẩm.webp' },
      { ten: 'Ưu điểm', anh: '/mau-web/GTVietPipe/anh-trang-tu-dong/04-Ưu điểm.webp' },
      { ten: 'Ứng dụng', anh: '/mau-web/GTVietPipe/anh-trang-tu-dong/05-Ứng dụng.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/GTVietPipe/anh-trang-tu-dong/06-Liên hệ.webp' },
    ],
    demo: '/mau-web/GTVietPipe/ban-build/index.html',
    nguonZip: '/mau-web/GTVietPipe/nguon.zip',
  },
  {
    id: 'GTDaiKim',
    ten: 'Đại Kim – Đầu tư & Xây dựng',
    luotBanCoSan: 4, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'xay-dung',
    mau: 'xanh-la',
    gia: 450000,
    moTa: 'Website giới thiệu tập đoàn đầu tư và xây dựng tông xanh rêu sang trọng: banner trình chiếu, giới thiệu doanh nghiệp, lĩnh vực kinh doanh có trang chi tiết từng lĩnh vực, danh mục dự án lọc theo loại kèm thông số kỹ thuật, tin tức hoạt động, trang tuyển dụng và form liên hệ hợp tác.',
    danhGia: { diem: 4.8, luot: 3 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-11',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, menu có danh mục con, banner trang con nền xanh rêu',
    soTrang: '10 trang (Trang chủ, Giới thiệu, Lĩnh vực, Chi tiết lĩnh vực, Dự án, Chi tiết dự án, Tin tức, Chi tiết tin, Tuyển dụng, Liên hệ)',
    bienThe: 'Xanh rêu, trắng',
    anh: [layAnh('GTDaiKim')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTDaiKim/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTDaiKim/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/GTDaiKim/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Lĩnh vực', anh: '/mau-web/GTDaiKim/anh-trang-tu-dong/03-Lĩnh vực.webp' },
      { ten: 'Chi tiết lĩnh vực', anh: '/mau-web/GTDaiKim/anh-trang-tu-dong/04-Chi tiết lĩnh vực.webp' },
      { ten: 'Dự án', anh: '/mau-web/GTDaiKim/anh-trang-tu-dong/05-Dự án.webp' },
      { ten: 'Chi tiết dự án', anh: '/mau-web/GTDaiKim/anh-trang-tu-dong/06-Chi tiết dự án.webp' },
      { ten: 'Tin tức', anh: '/mau-web/GTDaiKim/anh-trang-tu-dong/07-Tin tức.webp' },
      { ten: 'Tuyển dụng', anh: '/mau-web/GTDaiKim/anh-trang-tu-dong/08-Tuyển dụng.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/GTDaiKim/anh-trang-tu-dong/09-Liên hệ.webp' },
    ],
    demo: '/mau-web/GTDaiKim/ban-build/index.html',
    nguonZip: '/mau-web/GTDaiKim/nguon.zip',
  },
  {
    id: 'GTVietRoof',
    ten: 'VietRoof – Giải pháp mái lợp',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'xay-dung',
    mau: 'do',
    gia: 400000,
    moTa: 'Website giới thiệu doanh nghiệp vật liệu mái lợp tông đỏ đậm mạnh mẽ: banner công trình, câu chuyện thương hiệu, 4 nhóm sản phẩm và dịch vụ có trang chi tiết, danh mục dự án lọc theo loại kèm thông tin công trình, bản tin ngành xây dựng và form yêu cầu tư vấn, dự toán.',
    danhGia: { diem: 4.7, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-11',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, logo dạng tab đỏ xéo góc, banner trang con nền đỏ',
    soTrang: '9 trang (Trang chủ, Giới thiệu, Sản phẩm & Dịch vụ, Chi tiết, Dự án, Chi tiết dự án, Tin tức, Chi tiết tin, Liên hệ)',
    bienThe: 'Đỏ đậm, trắng',
    anh: [layAnh('GTVietRoof')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTVietRoof/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTVietRoof/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/GTVietRoof/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Sản phẩm & Dịch vụ', anh: '/mau-web/GTVietRoof/anh-trang-tu-dong/03-Sản phẩm & Dịch vụ.webp' },
      { ten: 'Chi tiết sản phẩm', anh: '/mau-web/GTVietRoof/anh-trang-tu-dong/04-Chi tiết sản phẩm.webp' },
      { ten: 'Dự án', anh: '/mau-web/GTVietRoof/anh-trang-tu-dong/05-Dự án.webp' },
      { ten: 'Chi tiết dự án', anh: '/mau-web/GTVietRoof/anh-trang-tu-dong/06-Chi tiết dự án.webp' },
      { ten: 'Tin tức', anh: '/mau-web/GTVietRoof/anh-trang-tu-dong/07-Tin tức.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/GTVietRoof/anh-trang-tu-dong/08-Liên hệ.webp' },
    ],
    demo: '/mau-web/GTVietRoof/ban-build/index.html',
    nguonZip: '/mau-web/GTVietRoof/nguon.zip',
  },
  {
    id: 'GTAquaVista',
    ten: 'AquaVista – Resort & Villas',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'du-lich',
    mau: 'xanh-la',
    gia: 450000,
    giaGoc: 600000, // Flash Sale -25%
    moTa: 'Website giới thiệu khu nghỉ dưỡng và biệt thự ven biển tông xanh rêu, vàng đồng sang trọng: banner toàn cảnh, câu chuyện thương hiệu, dự án và sơ đồ quy hoạch, bộ sưu tập biệt thự có lọc theo loại kèm trang chi tiết, tiện ích 5 sao, định hướng đầu tư, thư viện ảnh và video, tin tức và form đăng ký tư vấn.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-11',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, banner trang con nền xanh rêu, sơ đồ dự án',
    soTrang: '11 trang (Trang chủ, Giới thiệu, Dự án, Sản phẩm, Chi tiết biệt thự, Tiện ích, Đầu tư, Thư viện, Tin tức, Chi tiết tin, Liên hệ)',
    bienThe: 'Xanh rêu, vàng đồng',
    anh: [layAnh('GTAquaVista')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTAquaVista/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTAquaVista/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/GTAquaVista/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Dự án', anh: '/mau-web/GTAquaVista/anh-trang-tu-dong/03-Dự án.webp' },
      { ten: 'Sản phẩm biệt thự', anh: '/mau-web/GTAquaVista/anh-trang-tu-dong/04-Sản phẩm biệt thự.webp' },
      { ten: 'Chi tiết biệt thự', anh: '/mau-web/GTAquaVista/anh-trang-tu-dong/05-Chi tiết biệt thự.webp' },
      { ten: 'Tiện ích', anh: '/mau-web/GTAquaVista/anh-trang-tu-dong/06-Tiện ích.webp' },
      { ten: 'Đầu tư', anh: '/mau-web/GTAquaVista/anh-trang-tu-dong/07-Đầu tư.webp' },
      { ten: 'Thư viện', anh: '/mau-web/GTAquaVista/anh-trang-tu-dong/08-Thư viện.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/GTAquaVista/anh-trang-tu-dong/09-Liên hệ.webp' },
    ],
    demo: '/mau-web/GTAquaVista/ban-build/index.html',
    nguonZip: '/mau-web/GTAquaVista/nguon.zip',
  },
  {
    id: 'LDSonMinhPhat',
    ten: 'Minh Phát – Thi công sơn',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'landing-page',
    nganh: 'xay-dung',
    mau: 'xanh-dam',
    gia: 250000,
    moTa: 'Landing page dịch vụ thi công sơn nhà nền xanh đậm, chữ in hoa mạnh mẽ: banner dịch vụ, giới thiệu đội thợ và lý do chọn, 6 dịch vụ sơn nội thất, ngoại thất, chống thấm, bảng màu sơn chọn thử trực tiếp, công trình đã làm, đánh giá khách hàng, nút gọi và Zalo nổi, form nhận báo giá.',
    danhGia: { diem: 4.7, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-11',
    moi: true, // nhãn "Mới"
    boCuc: 'Một trang cuộn dọc, menu cuộn tới từng mục, nút liên hệ nổi',
    soTrang: '1 trang, 6 mục (Trang chủ, Giới thiệu, Dịch vụ, Bảng màu, Dự án, Báo giá)',
    bienThe: 'Xanh đậm, xanh dương',
    anh: [layAnh('LDSonMinhPhat')],
    anhToanTrang: { 'may-tinh': '/mau-web/LDSonMinhPhat/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/LDSonMinhPhat/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/LDSonMinhPhat/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Dịch vụ', anh: '/mau-web/LDSonMinhPhat/anh-trang-tu-dong/03-Dịch vụ.webp' },
      { ten: 'Bảng màu sơn', anh: '/mau-web/LDSonMinhPhat/anh-trang-tu-dong/04-Bảng màu sơn.webp' },
      { ten: 'Dự án', anh: '/mau-web/LDSonMinhPhat/anh-trang-tu-dong/05-Dự án.webp' },
      { ten: 'Báo giá', anh: '/mau-web/LDSonMinhPhat/anh-trang-tu-dong/06-Báo giá.webp' },
    ],
    demo: '/mau-web/LDSonMinhPhat/ban-build/index.html',
    nguonZip: '/mau-web/LDSonMinhPhat/nguon.zip',
  },
  {
    id: 'BHLunaFashion',
    ten: 'Luna Fashion – Thời trang nữ',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'ban-hang',
    nganh: 'thoi-trang',
    mau: 'hong',
    gia: 550000,
    moTa: 'Website bán hàng thời trang nữ tông hồng phấn nhẹ nhàng, chữ có chân sang trọng: banner bộ sưu tập, tìm sản phẩm theo phong cách, màu sắc và giá, danh sách có bộ lọc, trang chi tiết chọn màu và size, xem nhanh, yêu thích, mã giảm giá, giỏ hàng, thanh toán mô phỏng, tài khoản và lịch sử đơn hàng, blog phối đồ.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-11',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, nền trắng hồng phấn, thẻ sản phẩm bo góc',
    soTrang: '15 trang (Trang chủ, Sản phẩm, Chi tiết sản phẩm, Bộ sưu tập, Khuyến mãi, Yêu thích, Giỏ hàng, Thanh toán, Tài khoản, Đơn hàng, Blog, Giới thiệu, Liên hệ...)',
    bienThe: 'Hồng phấn, trắng',
    anh: [layAnh('BHLunaFashion')],
    anhToanTrang: { 'may-tinh': '/mau-web/BHLunaFashion/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/BHLunaFashion/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/BHLunaFashion/anh-trang-tu-dong/02-Sản phẩm.webp' },
      { ten: 'Chi tiết sản phẩm', anh: '/mau-web/BHLunaFashion/anh-trang-tu-dong/03-Chi tiết sản phẩm.webp' },
      { ten: 'Bộ sưu tập', anh: '/mau-web/BHLunaFashion/anh-trang-tu-dong/04-Bộ sưu tập.webp' },
      { ten: 'Khuyến mãi', anh: '/mau-web/BHLunaFashion/anh-trang-tu-dong/05-Khuyến mãi.webp' },
      { ten: 'Giỏ hàng', anh: '/mau-web/BHLunaFashion/anh-trang-tu-dong/06-Giỏ hàng.webp' },
      { ten: 'Blog', anh: '/mau-web/BHLunaFashion/anh-trang-tu-dong/07-Blog.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/BHLunaFashion/anh-trang-tu-dong/08-Giới thiệu.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/BHLunaFashion/anh-trang-tu-dong/09-Liên hệ.webp' },
    ],
    demo: '/mau-web/BHLunaFashion/ban-build/index.html',
    nguonZip: '/mau-web/BHLunaFashion/nguon.zip',
  },
  {
    id: 'BHLocoFashion',
    ten: 'LOCO – Thời trang trẻ',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'ban-hang',
    nganh: 'thoi-trang',
    mau: 'do',
    gia: 550000,
    moTa: 'Website bán hàng thời trang trẻ trung phong cách đường phố, chữ in hoa cỡ lớn, tông đỏ cam nổi bật: dải chữ chạy, banner mùa mới, danh mục Nam, Nữ, Trẻ em, bộ lọc size và màu, trang chi tiết sản phẩm, xem nhanh, yêu thích, mã ưu đãi, giỏ hàng có thanh miễn phí vận chuyển, thanh toán mô phỏng và theo dõi đơn hàng.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-11',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, chữ in hoa lớn, banner gradient đỏ cam',
    soTrang: '16 trang (Trang chủ, Sản phẩm, Chi tiết, Nam, Nữ, Trẻ em, Bộ sưu tập, Ưu đãi, Giỏ hàng, Thanh toán, Đơn hàng, Tài khoản, Giới thiệu, Liên hệ...)',
    bienThe: 'Đỏ cam, đen trắng',
    anh: [layAnh('BHLocoFashion')],
    anhToanTrang: { 'may-tinh': '/mau-web/BHLocoFashion/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/BHLocoFashion/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/BHLocoFashion/anh-trang-tu-dong/02-Sản phẩm.webp' },
      { ten: 'Chi tiết sản phẩm', anh: '/mau-web/BHLocoFashion/anh-trang-tu-dong/03-Chi tiết sản phẩm.webp' },
      { ten: 'Thời trang nữ', anh: '/mau-web/BHLocoFashion/anh-trang-tu-dong/04-Thời trang nữ.webp' },
      { ten: 'Bộ sưu tập', anh: '/mau-web/BHLocoFashion/anh-trang-tu-dong/05-Bộ sưu tập.webp' },
      { ten: 'Ưu đãi', anh: '/mau-web/BHLocoFashion/anh-trang-tu-dong/06-Ưu đãi.webp' },
      { ten: 'Giỏ hàng', anh: '/mau-web/BHLocoFashion/anh-trang-tu-dong/07-Giỏ hàng.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/BHLocoFashion/anh-trang-tu-dong/08-Giới thiệu.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/BHLocoFashion/anh-trang-tu-dong/09-Liên hệ.webp' },
    ],
    demo: '/mau-web/BHLocoFashion/ban-build/index.html',
    nguonZip: '/mau-web/BHLocoFashion/nguon.zip',
  },
  {
    id: 'GTSeoAio',
    ten: 'SEO AIO – Agency SEO & AI',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'khac',
    mau: 'tim',
    gia: 400000,
    moTa: 'Website giới thiệu công ty dịch vụ SEO và marketing số ứng dụng AI tông trắng tím hiện đại: banner sự kiện, giới thiệu doanh nghiệp, các gói dịch vụ có trang chi tiết kèm form báo giá, giải pháp công nghệ, dự án và số liệu tăng trưởng, sự kiện hội thảo, tin tức kiến thức và form liên hệ tư vấn.',
    danhGia: { diem: 4.7, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-11',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, nền trắng tím nhạt, thẻ dịch vụ và case study',
    soTrang: '12 trang (Trang chủ, Giới thiệu, Dịch vụ, Chi tiết dịch vụ, Giải pháp, Dự án, Sự kiện, Tin tức, chi tiết từng mục, Liên hệ)',
    bienThe: 'Tím, trắng',
    anh: [layAnh('GTSeoAio')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTSeoAio/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTSeoAio/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/GTSeoAio/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Dịch vụ', anh: '/mau-web/GTSeoAio/anh-trang-tu-dong/03-Dịch vụ.webp' },
      { ten: 'Chi tiết dịch vụ', anh: '/mau-web/GTSeoAio/anh-trang-tu-dong/04-Chi tiết dịch vụ.webp' },
      { ten: 'Giải pháp', anh: '/mau-web/GTSeoAio/anh-trang-tu-dong/05-Giải pháp.webp' },
      { ten: 'Dự án', anh: '/mau-web/GTSeoAio/anh-trang-tu-dong/06-Dự án.webp' },
      { ten: 'Sự kiện', anh: '/mau-web/GTSeoAio/anh-trang-tu-dong/07-Sự kiện.webp' },
      { ten: 'Tin tức', anh: '/mau-web/GTSeoAio/anh-trang-tu-dong/08-Tin tức.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/GTSeoAio/anh-trang-tu-dong/09-Liên hệ.webp' },
    ],
    demo: '/mau-web/GTSeoAio/ban-build/index.html',
    nguonZip: '/mau-web/GTSeoAio/nguon.zip',
  },
  {
    id: 'BHMocVan',
    ten: 'Mộc Vân – Thời trang tối giản',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'ban-hang',
    nganh: 'thoi-trang',
    mau: 'xanh-la',
    gia: 500000,
    moTa: 'Website bán hàng thời trang phong cách tối giản tông xanh ngọc tươi mát: banner trình chiếu, danh mục Nam, Nữ, Phụ kiện, bộ lọc theo loại và giá, trang chi tiết chọn màu và size, bộ sưu tập theo mùa, khuyến mãi, yêu thích, giỏ hàng, thanh toán mô phỏng, tài khoản và lịch sử đơn hàng.',
    danhGia: { diem: 4.7, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-10',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, nền trắng, điểm nhấn xanh ngọc',
    soTrang: '15 trang (Trang chủ, Sản phẩm, Chi tiết sản phẩm, Danh mục, Bộ sưu tập, Khuyến mãi, Yêu thích, Giỏ hàng, Thanh toán, Tài khoản, Đơn hàng, Giới thiệu, Liên hệ...)',
    bienThe: 'Xanh ngọc, trắng',
    anh: [layAnh('BHMocVan')],
    anhToanTrang: { 'may-tinh': '/mau-web/BHMocVan/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/BHMocVan/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/BHMocVan/anh-trang-tu-dong/02-Sản phẩm.webp' },
      { ten: 'Chi tiết sản phẩm', anh: '/mau-web/BHMocVan/anh-trang-tu-dong/03-Chi tiết sản phẩm.webp' },
      { ten: 'Bộ sưu tập', anh: '/mau-web/BHMocVan/anh-trang-tu-dong/04-Bộ sưu tập.webp' },
      { ten: 'Khuyến mãi', anh: '/mau-web/BHMocVan/anh-trang-tu-dong/05-Khuyến mãi.webp' },
      { ten: 'Giỏ hàng', anh: '/mau-web/BHMocVan/anh-trang-tu-dong/06-Giỏ hàng.webp' },
      { ten: 'Tài khoản', anh: '/mau-web/BHMocVan/anh-trang-tu-dong/07-Tài khoản.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/BHMocVan/anh-trang-tu-dong/08-Giới thiệu.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/BHMocVan/anh-trang-tu-dong/09-Liên hệ.webp' },
    ],
    demo: '/mau-web/BHMocVan/ban-build/index.html',
    nguonZip: '/mau-web/BHMocVan/nguon.zip',
  },
  {
    id: 'GTNovaMode',
    ten: 'NOVA MODE – Thời trang đường phố',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'thoi-trang',
    mau: 'toi',
    gia: 450000,
    moTa: 'Website giới thiệu thương hiệu thời trang đường phố nền đen cá tính, chữ in hoa đậm: dải chữ chạy, banner bộ sưu tập, câu chuyện thương hiệu, bộ sưu tập theo mùa có trang chi tiết, lookbook lọc theo phong cách, tin tức chiến dịch và form liên hệ hợp tác.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-10',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, nền đen, chữ in hoa, ảnh khổ lớn',
    soTrang: '10 trang (Trang chủ, Giới thiệu, Bộ sưu tập, Chi tiết bộ sưu tập, Lookbook, Chi tiết lookbook, Câu chuyện, Tin tức, Chi tiết tin, Liên hệ)',
    bienThe: 'Đen, hồng neon',
    anh: [layAnh('GTNovaMode')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTNovaMode/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTNovaMode/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/GTNovaMode/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Bộ sưu tập', anh: '/mau-web/GTNovaMode/anh-trang-tu-dong/03-Bộ sưu tập.webp' },
      { ten: 'Chi tiết bộ sưu tập', anh: '/mau-web/GTNovaMode/anh-trang-tu-dong/04-Chi tiết bộ sưu tập.webp' },
      { ten: 'Lookbook', anh: '/mau-web/GTNovaMode/anh-trang-tu-dong/05-Lookbook.webp' },
      { ten: 'Câu chuyện', anh: '/mau-web/GTNovaMode/anh-trang-tu-dong/06-Câu chuyện.webp' },
      { ten: 'Tin tức', anh: '/mau-web/GTNovaMode/anh-trang-tu-dong/07-Tin tức.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/GTNovaMode/anh-trang-tu-dong/08-Liên hệ.webp' },
    ],
    demo: '/mau-web/GTNovaMode/ban-build/index.html',
    nguonZip: '/mau-web/GTNovaMode/nguon.zip',
  },
  {
    id: 'GTVerdon',
    ten: 'Verdon – Thời trang thể thao thanh lịch',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'thoi-trang',
    mau: 'xanh-dam',
    gia: 400000,
    moTa: 'Website giới thiệu thương hiệu thời trang thể thao thanh lịch tông xanh navy tối giản: banner trình chiếu, câu chuyện thương hiệu, bộ sưu tập có lọc theo loại và trang chi tiết, lookbook, tin tức có bài viết chi tiết, hệ thống cửa hàng và form liên hệ.',
    danhGia: { diem: 4.7, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-10',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, nền trắng, banner trang con xanh navy',
    soTrang: '9 trang (Trang chủ, Giới thiệu, Bộ sưu tập, Chi tiết bộ sưu tập, Lookbook, Tin tức, Chi tiết tin, Cửa hàng, Liên hệ)',
    bienThe: 'Xanh navy, trắng',
    anh: [layAnh('GTVerdon')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTVerdon/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTVerdon/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/GTVerdon/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Bộ sưu tập', anh: '/mau-web/GTVerdon/anh-trang-tu-dong/03-Bộ sưu tập.webp' },
      { ten: 'Chi tiết bộ sưu tập', anh: '/mau-web/GTVerdon/anh-trang-tu-dong/04-Chi tiết bộ sưu tập.webp' },
      { ten: 'Lookbook', anh: '/mau-web/GTVerdon/anh-trang-tu-dong/05-Lookbook.webp' },
      { ten: 'Tin tức', anh: '/mau-web/GTVerdon/anh-trang-tu-dong/06-Tin tức.webp' },
      { ten: 'Cửa hàng', anh: '/mau-web/GTVerdon/anh-trang-tu-dong/07-Cửa hàng.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/GTVerdon/anh-trang-tu-dong/08-Liên hệ.webp' },
    ],
    demo: '/mau-web/GTVerdon/ban-build/index.html',
    nguonZip: '/mau-web/GTVerdon/nguon.zip',
  },
  {
    id: 'DBVitaCare',
    ten: 'VitaCare+ – Quản lý phòng khám',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'admin-dashboard',
    nganh: 'y-te',
    mau: 'xanh-dam',
    gia: 450000,
    moTa: 'Giao diện phần mềm quản lý phòng khám ngoại trú tông xanh navy chuyên nghiệp: tổng quan hàng đợi trong ngày, tiếp nhận bệnh nhân, danh sách lượt khám, lịch trực bác sĩ, khám bệnh và chẩn đoán, chỉ định cận lâm sàng, kê đơn thuốc, thu ngân viện phí, cấp phát thuốc, danh mục thuốc, thống kê doanh thu và phân quyền tài khoản. Kèm mã nguồn C# WinForms và SQL Server. Giao diện dành cho máy tính.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-10',
    moi: true, // nhãn "Mới"
    boCuc: 'Thanh menu bên trái, bảng dữ liệu và thẻ số liệu',
    soTrang: '12 màn hình (Tổng quan, Tiếp nhận, Lượt khám, Lịch trực, Khám bệnh, Cận lâm sàng, Đơn thuốc, Thanh toán, Cấp thuốc, Danh mục, Thống kê, Tài khoản)',
    bienThe: 'Xanh navy, trắng',
    anh: [layAnh('DBVitaCare')],
    anhToanTrang: { 'may-tinh': '/mau-web/DBVitaCare/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Tổng quan', anh: '/mau-web/DBVitaCare/anh-trang-tu-dong/01-Tổng quan.webp' },
      { ten: 'Tiếp nhận bệnh nhân', anh: '/mau-web/DBVitaCare/anh-trang-tu-dong/02-Tiếp nhận bệnh nhân.webp' },
      { ten: 'Danh sách lượt khám', anh: '/mau-web/DBVitaCare/anh-trang-tu-dong/03-Danh sách lượt khám.webp' },
      { ten: 'Phòng khám & Lịch trực', anh: '/mau-web/DBVitaCare/anh-trang-tu-dong/04-Phòng khám & Lịch trực.webp' },
      { ten: 'Khám bệnh', anh: '/mau-web/DBVitaCare/anh-trang-tu-dong/05-Khám bệnh.webp' },
      { ten: 'Cận lâm sàng', anh: '/mau-web/DBVitaCare/anh-trang-tu-dong/06-Cận lâm sàng.webp' },
      { ten: 'Đơn thuốc', anh: '/mau-web/DBVitaCare/anh-trang-tu-dong/07-Đơn thuốc.webp' },
      { ten: 'Thanh toán viện phí', anh: '/mau-web/DBVitaCare/anh-trang-tu-dong/08-Thanh toán viện phí.webp' },
      { ten: 'Cấp phát thuốc', anh: '/mau-web/DBVitaCare/anh-trang-tu-dong/09-Cấp phát thuốc.webp' },
      { ten: 'Quản lý danh mục', anh: '/mau-web/DBVitaCare/anh-trang-tu-dong/10-Quản lý danh mục.webp' },
      { ten: 'Thống kê & Báo cáo', anh: '/mau-web/DBVitaCare/anh-trang-tu-dong/11-Thống kê & Báo cáo.webp' },
      { ten: 'Quản lý tài khoản', anh: '/mau-web/DBVitaCare/anh-trang-tu-dong/12-Quản lý tài khoản.webp' },
    ],
    demo: '/mau-web/DBVitaCare/ban-build/index.html',
    nguonZip: '/mau-web/DBVitaCare/nguon.zip',
  },
  {
    id: 'BHTroNhanh',
    ten: 'TrọNhanh – Tìm phòng trọ',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'ban-hang',
    nganh: 'khac',
    mau: 'xanh-dam',
    gia: 450000,
    moTa: 'Website tìm và thuê phòng trọ tông xanh navy, điểm nhấn xanh chanh: ô tìm phòng theo khu vực, danh sách phòng có bộ lọc giá, diện tích, tiện ích, trang chi tiết phòng có thư viện ảnh và đặt lịch xem phòng, hướng dẫn thuê, giới thiệu, liên hệ, tài khoản khách với phòng yêu thích và theo dõi yêu cầu đặt phòng.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-11',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, ô tìm kiếm lớn ở đầu trang, thẻ phòng có ảnh và giá',
    soTrang: '10 trang (Trang chủ, Tìm phòng, Chi tiết phòng, Hướng dẫn, Giới thiệu, Liên hệ, Đăng nhập, Tài khoản, Phòng yêu thích, Yêu cầu đặt phòng)',
    bienThe: 'Xanh navy, xanh chanh',
    anh: [layAnh('BHTroNhanh')],
    anhToanTrang: { 'may-tinh': '/mau-web/BHTroNhanh/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/BHTroNhanh/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Tìm phòng trọ', anh: '/mau-web/BHTroNhanh/anh-trang-tu-dong/02-Tìm phòng trọ.webp' },
      { ten: 'Chi tiết phòng', anh: '/mau-web/BHTroNhanh/anh-trang-tu-dong/03-Chi tiết phòng.webp' },
      { ten: 'Hướng dẫn thuê', anh: '/mau-web/BHTroNhanh/anh-trang-tu-dong/04-Hướng dẫn thuê.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/BHTroNhanh/anh-trang-tu-dong/05-Giới thiệu.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/BHTroNhanh/anh-trang-tu-dong/06-Liên hệ.webp' },
      { ten: 'Tài khoản', anh: '/mau-web/BHTroNhanh/anh-trang-tu-dong/07-Tài khoản.webp' },
      { ten: 'Phòng yêu thích', anh: '/mau-web/BHTroNhanh/anh-trang-tu-dong/08-Phòng yêu thích.webp' },
      { ten: 'Yêu cầu đặt phòng', anh: '/mau-web/BHTroNhanh/anh-trang-tu-dong/09-Yêu cầu đặt phòng.webp' },
    ],
    demo: '/mau-web/BHTroNhanh/ban-build/index.html',
    nguonZip: '/mau-web/BHTroNhanh/nguon.zip',
  },
  {
    id: 'DBTroNhanh',
    ten: 'TrọNhanh Admin – Quản lý phòng trọ',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'admin-dashboard',
    nganh: 'khac',
    mau: 'xanh-dam',
    gia: 400000,
    moTa: 'Trang quản trị cho sàn cho thuê phòng trọ, thanh menu xanh navy: tổng quan số liệu toàn sàn, duyệt tin đăng, quản lý tài khoản, nhà trọ và phòng trọ, yêu cầu đặt phòng, xử lý báo cáo vi phạm, quản lý khu vực, thống kê và cài đặt hệ thống.',
    danhGia: { diem: 4.7, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-11',
    moi: true, // nhãn "Mới"
    boCuc: 'Thanh menu bên trái, thẻ số liệu, bảng dữ liệu có lọc',
    soTrang: '10 màn hình (Tổng quan, Duyệt tin, Tài khoản, Nhà trọ, Phòng trọ, Yêu cầu đặt phòng, Báo cáo vi phạm, Khu vực, Thống kê, Cài đặt)',
    bienThe: 'Xanh navy, trắng',
    anh: [layAnh('DBTroNhanh')],
    anhToanTrang: { 'may-tinh': '/mau-web/DBTroNhanh/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Tổng quan', anh: '/mau-web/DBTroNhanh/anh-trang-tu-dong/01-Tổng quan.webp' },
      { ten: 'Duyệt tin đăng', anh: '/mau-web/DBTroNhanh/anh-trang-tu-dong/02-Duyệt tin đăng.webp' },
      { ten: 'Quản lý tài khoản', anh: '/mau-web/DBTroNhanh/anh-trang-tu-dong/03-Quản lý tài khoản.webp' },
      { ten: 'Quản lý nhà trọ', anh: '/mau-web/DBTroNhanh/anh-trang-tu-dong/04-Quản lý nhà trọ.webp' },
      { ten: 'Quản lý phòng trọ', anh: '/mau-web/DBTroNhanh/anh-trang-tu-dong/05-Quản lý phòng trọ.webp' },
      { ten: 'Yêu cầu đặt phòng', anh: '/mau-web/DBTroNhanh/anh-trang-tu-dong/06-Yêu cầu đặt phòng.webp' },
      { ten: 'Báo cáo vi phạm', anh: '/mau-web/DBTroNhanh/anh-trang-tu-dong/07-Báo cáo vi phạm.webp' },
      { ten: 'Khu vực', anh: '/mau-web/DBTroNhanh/anh-trang-tu-dong/08-Khu vực.webp' },
      { ten: 'Thống kê', anh: '/mau-web/DBTroNhanh/anh-trang-tu-dong/09-Thống kê.webp' },
      { ten: 'Cài đặt', anh: '/mau-web/DBTroNhanh/anh-trang-tu-dong/10-Cài đặt.webp' },
    ],
    demo: '/mau-web/DBTroNhanh/ban-build/index.html',
    nguonZip: '/mau-web/DBTroNhanh/nguon.zip',
  },
  {
    id: 'GTAnGia',
    ten: 'An Gia – Thiết kế nội thất',
    luotBanCoSan: 5, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'noi-that',
    mau: 'xanh-dam',
    gia: 350000,
    giaGoc: 450000, // Flash Sale -22%
    moTa: 'Website giới thiệu công ty thiết kế và thi công nội thất phong cách Japandi Luxury nền xanh navy sang trọng: banner trình chiếu, giới thiệu công ty, dịch vụ trọn gói, danh mục dự án có bộ lọc theo loại công trình, trang chi tiết từng dự án với thư viện ảnh, tìm kiếm nhanh và form đăng ký tư vấn.',
    danhGia: { diem: 4.8, luot: 4 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-10',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, menu nổi bo góc, banner trình chiếu, lưới dự án có bộ lọc',
    soTrang: '6 trang (Trang chủ, Giới thiệu, Dịch vụ, Dự án, Chi tiết dự án, Liên hệ)',
    bienThe: 'Xanh navy, vàng be',
    anh: [layAnh('GTAnGia')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTAnGia/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTAnGia/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/GTAnGia/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Dịch vụ', anh: '/mau-web/GTAnGia/anh-trang-tu-dong/03-Dịch vụ.webp' },
      { ten: 'Dự án', anh: '/mau-web/GTAnGia/anh-trang-tu-dong/04-Dự án.webp' },
      { ten: 'Chi tiết dự án', anh: '/mau-web/GTAnGia/anh-trang-tu-dong/05-Chi tiết dự án.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/GTAnGia/anh-trang-tu-dong/06-Liên hệ.webp' },
    ],
    demo: '/mau-web/GTAnGia/ban-build/index.html',
    nguonZip: '/mau-web/GTAnGia/nguon.zip',
  },
  {
    id: 'GTElysian',
    ten: 'ELYSIAN – Nội thất tối giản',
    luotBanCoSan: 4, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'noi-that',
    mau: 'cam',
    gia: 350000,
    giaGoc: 450000, // Flash Sale -22%
    moTa: 'Website giới thiệu studio nội thất phong cách Warm Minimalism tông kem ấm, chữ lớn thoáng đãng: bộ sưu tập dự án có lọc theo loại và tìm kiếm, chi tiết dự án, dịch vụ thiết kế và thi công, đội ngũ kiến trúc sư, câu chuyện thương hiệu và form đặt lịch tư vấn, khảo sát.',
    danhGia: { diem: 4.7, luot: 3 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-10',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, tối giản nhiều khoảng trắng, ảnh lớn bo góc',
    soTrang: '7 trang (Trang chủ, Dự án, Chi tiết dự án, Dịch vụ, Đội ngũ, Giới thiệu, Liên hệ)',
    bienThe: 'Kem, nâu đậm',
    anh: [layAnh('GTElysian')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTElysian/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTElysian/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Dự án', anh: '/mau-web/GTElysian/anh-trang-tu-dong/02-Dự án.webp' },
      { ten: 'Chi tiết dự án', anh: '/mau-web/GTElysian/anh-trang-tu-dong/03-Chi tiết dự án.webp' },
      { ten: 'Dịch vụ', anh: '/mau-web/GTElysian/anh-trang-tu-dong/04-Dịch vụ.webp' },
      { ten: 'Đội ngũ', anh: '/mau-web/GTElysian/anh-trang-tu-dong/05-Đội ngũ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/GTElysian/anh-trang-tu-dong/06-Giới thiệu.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/GTElysian/anh-trang-tu-dong/07-Liên hệ.webp' },
    ],
    demo: '/mau-web/GTElysian/ban-build/index.html',
    nguonZip: '/mau-web/GTElysian/nguon.zip',
  },
  {
    id: 'BHSofaStudio',
    ten: 'SofaStudio – Cửa hàng sofa',
    luotBanCoSan: 6, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'ban-hang',
    nganh: 'noi-that',
    mau: 'xanh-duong',
    gia: 500000,
    moTa: 'Website bán ghế sofa hiện đại tông xanh dương bo tròn mềm mại: banner trình chiếu, danh mục sản phẩm, lọc và sắp xếp sản phẩm, trang chi tiết chọn màu vải và số lượng, bộ sưu tập theo phong cách, yêu thích, giỏ hàng, thanh toán, blog cẩm nang và form nhận tư vấn.',
    danhGia: { diem: 4.8, luot: 5 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-10',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, khung bo tròn lớn, logo dạng tab giữa đầu trang',
    soTrang: '12 trang (Trang chủ, Sản phẩm, Chi tiết, Bộ sưu tập, Chi tiết bộ sưu tập, Yêu thích, Giỏ hàng, Thanh toán, Giới thiệu, Blog, Liên hệ, 404)',
    bienThe: 'Xanh dương, trắng',
    anh: [layAnh('BHSofaStudio')],
    anhToanTrang: { 'may-tinh': '/mau-web/BHSofaStudio/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/BHSofaStudio/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/BHSofaStudio/anh-trang-tu-dong/02-Sản phẩm.webp' },
      { ten: 'Chi tiết sản phẩm', anh: '/mau-web/BHSofaStudio/anh-trang-tu-dong/03-Chi tiết sản phẩm.webp' },
      { ten: 'Bộ sưu tập', anh: '/mau-web/BHSofaStudio/anh-trang-tu-dong/04-Bộ sưu tập.webp' },
      { ten: 'Về chúng tôi', anh: '/mau-web/BHSofaStudio/anh-trang-tu-dong/05-Về chúng tôi.webp' },
      { ten: 'Blog', anh: '/mau-web/BHSofaStudio/anh-trang-tu-dong/06-Blog.webp' },
      { ten: 'Giỏ hàng', anh: '/mau-web/BHSofaStudio/anh-trang-tu-dong/07-Giỏ hàng.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/BHSofaStudio/anh-trang-tu-dong/08-Liên hệ.webp' },
    ],
    demo: '/mau-web/BHSofaStudio/ban-build/index.html',
    nguonZip: '/mau-web/BHSofaStudio/nguon.zip',
  },
  {
    id: 'BHTableHome',
    ten: 'TableHome – Nội thất bàn',
    luotBanCoSan: 5, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'ban-hang',
    nganh: 'noi-that',
    mau: 'cam',
    gia: 550000,
    moTa: 'Website bán bàn nội thất cao cấp tông nâu gỗ ấm: bộ lọc theo danh mục, chất liệu, khoảng giá, chi tiết sản phẩm chọn màu, bộ sưu tập theo không gian, trang khuyến mãi có mã giảm giá, yêu thích, giỏ hàng, thanh toán, theo dõi đơn hàng, tài khoản và blog kinh nghiệm.',
    danhGia: { diem: 4.7, luot: 4 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-10',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, thanh thông báo trên cùng, bộ lọc cột trái ở trang sản phẩm',
    soTrang: '16 trang (Trang chủ, Sản phẩm, Chi tiết, Bộ sưu tập, Khuyến mãi, Giới thiệu, Blog, Liên hệ, Giỏ hàng, Thanh toán, Yêu thích, Tài khoản, Theo dõi đơn...)',
    bienThe: 'Nâu gỗ, kem',
    anh: [layAnh('BHTableHome')],
    anhToanTrang: { 'may-tinh': '/mau-web/BHTableHome/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/BHTableHome/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/BHTableHome/anh-trang-tu-dong/02-Sản phẩm.webp' },
      { ten: 'Chi tiết sản phẩm', anh: '/mau-web/BHTableHome/anh-trang-tu-dong/03-Chi tiết sản phẩm.webp' },
      { ten: 'Bộ sưu tập', anh: '/mau-web/BHTableHome/anh-trang-tu-dong/04-Bộ sưu tập.webp' },
      { ten: 'Khuyến mãi', anh: '/mau-web/BHTableHome/anh-trang-tu-dong/05-Khuyến mãi.webp' },
      { ten: 'Blog', anh: '/mau-web/BHTableHome/anh-trang-tu-dong/06-Blog.webp' },
      { ten: 'Giỏ hàng', anh: '/mau-web/BHTableHome/anh-trang-tu-dong/07-Giỏ hàng.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/BHTableHome/anh-trang-tu-dong/08-Liên hệ.webp' },
    ],
    demo: '/mau-web/BHTableHome/ban-build/index.html',
    nguonZip: '/mau-web/BHTableHome/nguon.zip',
  },
  {
    id: 'BHPhoneHub',
    ten: 'PhoneHub – Siêu thị điện thoại',
    luotBanCoSan: 7, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'ban-hang',
    nganh: 'cong-nghe',
    mau: 'vang',
    gia: 550000,
    moTa: 'Website bán điện thoại và phụ kiện công nghệ tông đen vàng nổi bật: menu danh mục nhiều cấp, ô tìm kiếm lớn, banner sản phẩm mới, lọc theo hãng và giá, chi tiết chọn dung lượng và màu, kho mã giảm giá, tin tức công nghệ, giỏ hàng, thanh toán, tài khoản, theo dõi đơn và hệ thống cửa hàng.',
    danhGia: { diem: 4.8, luot: 5 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-10',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, đầu trang 3 tầng (thông báo, tìm kiếm, menu danh mục)',
    soTrang: '15 trang (Trang chủ, Sản phẩm, Chi tiết, Khuyến mãi, Tin tức, Chi tiết tin, Giỏ hàng, Thanh toán, Đặt hàng thành công, Tài khoản, Theo dõi đơn, Yêu thích...)',
    bienThe: 'Đen, vàng',
    anh: [layAnh('BHPhoneHub')],
    anhToanTrang: { 'may-tinh': '/mau-web/BHPhoneHub/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/BHPhoneHub/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/BHPhoneHub/anh-trang-tu-dong/02-Sản phẩm.webp' },
      { ten: 'Chi tiết sản phẩm', anh: '/mau-web/BHPhoneHub/anh-trang-tu-dong/03-Chi tiết sản phẩm.webp' },
      { ten: 'Khuyến mãi', anh: '/mau-web/BHPhoneHub/anh-trang-tu-dong/04-Khuyến mãi.webp' },
      { ten: 'Tin tức', anh: '/mau-web/BHPhoneHub/anh-trang-tu-dong/05-Tin tức.webp' },
      { ten: 'Giỏ hàng', anh: '/mau-web/BHPhoneHub/anh-trang-tu-dong/06-Giỏ hàng.webp' },
      { ten: 'Tài khoản', anh: '/mau-web/BHPhoneHub/anh-trang-tu-dong/07-Tài khoản.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/BHPhoneHub/anh-trang-tu-dong/08-Liên hệ.webp' },
    ],
    demo: '/mau-web/BHPhoneHub/ban-build/index.html',
    nguonZip: '/mau-web/BHPhoneHub/nguon.zip',
  },
  {
    id: 'GTLauAnVien',
    ten: 'Lẩu An Viên – Nhà hàng lẩu',
    luotBanCoSan: 4, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'khac',
    mau: 'do',
    gia: 450000,
    moTa: 'Website giới thiệu nhà hàng lẩu tông đỏ rượu sang trọng: câu chuyện thương hiệu, thực đơn lọc theo nhóm món, trang chi tiết món kèm thành phần, chương trình ưu đãi, không gian nhà hàng, đặt bàn trực tuyến và hệ thống chi nhánh.',
    danhGia: { diem: 4.8, luot: 3 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-12',
    moi: true, // nhãn "Mới"
    boCuc: 'Trang chủ + 7 trang (Giới thiệu, Thực đơn, Chi tiết món, Ưu đãi, Không gian, Đặt bàn, Liên hệ)',
    soTrang: '8 trang',
    bienThe: 'Đỏ rượu, vàng đồng',
    anh: [layAnh('GTLauAnVien')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTLauAnVien/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTLauAnVien/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/GTLauAnVien/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Thực đơn', anh: '/mau-web/GTLauAnVien/anh-trang-tu-dong/03-Thực đơn.webp' },
      { ten: 'Chi tiết món', anh: '/mau-web/GTLauAnVien/anh-trang-tu-dong/04-Chi tiết món.webp' },
      { ten: 'Ưu đãi', anh: '/mau-web/GTLauAnVien/anh-trang-tu-dong/05-Ưu đãi.webp' },
      { ten: 'Không gian', anh: '/mau-web/GTLauAnVien/anh-trang-tu-dong/06-Không gian.webp' },
      { ten: 'Đặt bàn', anh: '/mau-web/GTLauAnVien/anh-trang-tu-dong/07-Đặt bàn.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/GTLauAnVien/anh-trang-tu-dong/08-Liên hệ.webp' },
    ],
    demo: '/mau-web/GTLauAnVien/ban-build/index.html',
    nguonZip: '/mau-web/GTLauAnVien/nguon.zip',
  },
  {
    id: 'GTAnTam',
    ten: 'Bệnh viện Đa khoa An Tâm',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'y-te',
    mau: 'xanh-dam',
    gia: 500000,
    moTa: 'Website giới thiệu bệnh viện đa khoa tông xanh y tế: tổng quan bệnh viện, danh mục chuyên khoa và trang chi tiết từng khoa, đội ngũ bác sĩ có hồ sơ riêng, tin tức sức khỏe, đặt lịch khám trực tuyến và trang liên hệ có bản đồ.',
    danhGia: { diem: 4.9, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-12',
    moi: true, // nhãn "Mới"
    boCuc: 'Trang chủ + 8 trang (Giới thiệu, Chuyên khoa, Chi tiết khoa, Bác sĩ, Hồ sơ bác sĩ, Tin tức, Đặt lịch, Liên hệ)',
    soTrang: '9 trang',
    bienThe: 'Xanh y tế, trắng',
    anh: [layAnh('GTAnTam')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTAnTam/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTAnTam/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/GTAnTam/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Chuyên khoa', anh: '/mau-web/GTAnTam/anh-trang-tu-dong/03-Chuyên khoa.webp' },
      { ten: 'Chi tiết chuyên khoa', anh: '/mau-web/GTAnTam/anh-trang-tu-dong/04-Chi tiết chuyên khoa.webp' },
      { ten: 'Đội ngũ bác sĩ', anh: '/mau-web/GTAnTam/anh-trang-tu-dong/05-Đội ngũ bác sĩ.webp' },
      { ten: 'Chi tiết bác sĩ', anh: '/mau-web/GTAnTam/anh-trang-tu-dong/06-Chi tiết bác sĩ.webp' },
      { ten: 'Tin tức', anh: '/mau-web/GTAnTam/anh-trang-tu-dong/07-Tin tức.webp' },
      { ten: 'Đặt lịch khám', anh: '/mau-web/GTAnTam/anh-trang-tu-dong/08-Đặt lịch khám.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/GTAnTam/anh-trang-tu-dong/09-Liên hệ.webp' },
    ],
    demo: '/mau-web/GTAnTam/ban-build/index.html',
    nguonZip: '/mau-web/GTAnTam/nguon.zip',
  },
  {
    id: 'BHZenvo',
    ten: 'ZENVO Store – Điện thoại & phụ kiện',
    luotBanCoSan: 5, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'ban-hang',
    nganh: 'cong-nghe',
    mau: 'xanh-la',
    gia: 600000,
    moTa: 'Website bán điện thoại và phụ kiện tông xanh lá tươi sáng: danh mục theo dòng máy có bộ lọc giá, trang chi tiết chọn màu và dung lượng, phụ kiện, bộ sưu tập, mã khuyến mãi, tìm kiếm, yêu thích, giỏ hàng, thanh toán, theo dõi đơn hàng và trung tâm hỗ trợ.',
    danhGia: { diem: 4.8, luot: 3 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-12',
    moi: true, // nhãn "Mới"
    boCuc: 'Trang chủ + 13 trang bán hàng đầy đủ',
    soTrang: '14 trang (Điện thoại, Phụ kiện, Chi tiết, Bộ sưu tập, Khuyến mãi, Tìm kiếm, Yêu thích, Giỏ hàng, Thanh toán, Đặt hàng thành công, Tài khoản, Đơn hàng, Hỗ trợ)',
    bienThe: 'Xanh lá, trắng',
    anh: [layAnh('BHZenvo')],
    anhToanTrang: { 'may-tinh': '/mau-web/BHZenvo/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/BHZenvo/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Điện thoại', anh: '/mau-web/BHZenvo/anh-trang-tu-dong/02-Điện thoại.webp' },
      { ten: 'Chi tiết sản phẩm', anh: '/mau-web/BHZenvo/anh-trang-tu-dong/03-Chi tiết sản phẩm.webp' },
      { ten: 'Phụ kiện', anh: '/mau-web/BHZenvo/anh-trang-tu-dong/04-Phụ kiện.webp' },
      { ten: 'Bộ sưu tập', anh: '/mau-web/BHZenvo/anh-trang-tu-dong/05-Bộ sưu tập.webp' },
      { ten: 'Khuyến mãi', anh: '/mau-web/BHZenvo/anh-trang-tu-dong/06-Khuyến mãi.webp' },
      { ten: 'Giỏ hàng', anh: '/mau-web/BHZenvo/anh-trang-tu-dong/07-Giỏ hàng.webp' },
      { ten: 'Tài khoản', anh: '/mau-web/BHZenvo/anh-trang-tu-dong/08-Tài khoản.webp' },
      { ten: 'Hỗ trợ', anh: '/mau-web/BHZenvo/anh-trang-tu-dong/09-Hỗ trợ.webp' },
    ],
    demo: '/mau-web/BHZenvo/ban-build/index.html',
    nguonZip: '/mau-web/BHZenvo/nguon.zip',
  },
  {
    id: 'LDVitaCare',
    ten: 'VitaCare – Chăm sóc sức khỏe',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'landing-page',
    nganh: 'y-te',
    mau: 'xanh-ngoc',
    gia: 350000,
    moTa: 'Landing page phòng khám tông xanh ngọc hiện đại: banner bác sĩ nổi bật, giới thiệu kèm số liệu, các dịch vụ khám, đội ngũ bác sĩ, đánh giá của khách hàng và biểu mẫu đặt lịch tư vấn ngay trên trang.',
    danhGia: { diem: 4.7, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-12',
    moi: true, // nhãn "Mới"
    boCuc: '1 trang cuộn, 6 mục (Trang chủ, Giới thiệu, Dịch vụ, Bác sĩ, Đánh giá, Đặt lịch)',
    soTrang: '1 trang, 6 mục',
    bienThe: 'Xanh ngọc, trắng',
    anh: [layAnh('LDVitaCare')],
    anhToanTrang: { 'may-tinh': '/mau-web/LDVitaCare/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/LDVitaCare/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/LDVitaCare/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Dịch vụ', anh: '/mau-web/LDVitaCare/anh-trang-tu-dong/03-Dịch vụ.webp' },
      { ten: 'Bác sĩ', anh: '/mau-web/LDVitaCare/anh-trang-tu-dong/04-Bác sĩ.webp' },
      { ten: 'Đánh giá', anh: '/mau-web/LDVitaCare/anh-trang-tu-dong/05-Đánh giá.webp' },
      { ten: 'Đặt lịch', anh: '/mau-web/LDVitaCare/anh-trang-tu-dong/06-Đặt lịch.webp' },
    ],
    demo: '/mau-web/LDVitaCare/ban-build/index.html',
    nguonZip: '/mau-web/LDVitaCare/nguon.zip',
  },
  {
    id: 'LDMediCare',
    ten: 'MediCare+ – Phòng khám đa khoa',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'landing-page',
    nganh: 'y-te',
    mau: 'xanh-ngoc',
    gia: 350000,
    moTa: 'Landing page phòng khám tông xanh ngọc điểm nhấn xanh chanh: banner có thẻ số liệu nổi, đối tác y tế, giới thiệu, dịch vụ nổi bật, đội ngũ bác sĩ, câu hỏi thường gặp dạng mở/đóng và biểu mẫu đặt lịch khám.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-12',
    moi: true, // nhãn "Mới"
    boCuc: '1 trang cuộn, 6 mục (Trang chủ, Giới thiệu, Dịch vụ, Bác sĩ, Câu hỏi, Đặt lịch)',
    soTrang: '1 trang, 6 mục',
    bienThe: 'Xanh ngọc, xanh chanh',
    anh: [layAnh('LDMediCare')],
    anhToanTrang: { 'may-tinh': '/mau-web/LDMediCare/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/LDMediCare/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/LDMediCare/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Dịch vụ', anh: '/mau-web/LDMediCare/anh-trang-tu-dong/03-Dịch vụ.webp' },
      { ten: 'Bác sĩ', anh: '/mau-web/LDMediCare/anh-trang-tu-dong/04-Bác sĩ.webp' },
      { ten: 'Câu hỏi thường gặp', anh: '/mau-web/LDMediCare/anh-trang-tu-dong/05-Câu hỏi thường gặp.webp' },
      { ten: 'Đặt lịch', anh: '/mau-web/LDMediCare/anh-trang-tu-dong/06-Đặt lịch.webp' },
    ],
    demo: '/mau-web/LDMediCare/ban-build/index.html',
    nguonZip: '/mau-web/LDMediCare/nguon.zip',
  },
  {
    id: 'LDHueTravel',
    ten: 'HueTravel – Tour du lịch cố đô Huế',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'landing-page',
    nganh: 'du-lich',
    mau: 'xanh-duong',
    gia: 350000,
    moTa: 'Landing page quảng bá tour du lịch Huế tông xanh hoàng gia điểm đỏ: banner cố đô có ảnh polaroid, điểm tham quan nổi bật, ẩm thực và trải nghiệm văn hóa, lịch trình các gói tour kèm giá, biểu mẫu đặt tour ngay trên trang.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-12',
    moi: true, // nhãn "Mới"
    boCuc: '1 trang cuộn (Trang chủ, Giới thiệu, Điểm tham quan, Ẩm thực, Trải nghiệm, Lịch trình tour, Đặt tour)',
    soTrang: '1 trang, 7 mục',
    bienThe: 'Xanh hoàng gia, đỏ, tím',
    anh: [layAnh('LDHueTravel')],
    anhToanTrang: { 'may-tinh': '/mau-web/LDHueTravel/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/LDHueTravel/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Điểm tham quan', anh: '/mau-web/LDHueTravel/anh-trang-tu-dong/02-Điểm tham quan.webp' },
      { ten: 'Ẩm thực và trải nghiệm', anh: '/mau-web/LDHueTravel/anh-trang-tu-dong/03-Ẩm thực và trải nghiệm.webp' },
      { ten: 'Lịch trình tour', anh: '/mau-web/LDHueTravel/anh-trang-tu-dong/04-Lịch trình tour.webp' },
      { ten: 'Đặt tour', anh: '/mau-web/LDHueTravel/anh-trang-tu-dong/05-Đặt tour.webp' },
    ],
    demo: '/mau-web/LDHueTravel/ban-build/index.html',
    nguonZip: '/mau-web/LDHueTravel/nguon.zip',
  },
  {
    id: 'GTMekong',
    ten: 'Vietnam Travel – Du lịch Việt Nam',
    luotBanCoSan: 4, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'du-lich',
    mau: 'xanh-la',
    gia: 500000,
    moTa: 'Website giới thiệu công ty du lịch tông xanh rừng: tìm tour ngay trên banner, câu chuyện thương hiệu, điểm đến lọc theo vùng miền và trang chi tiết điểm đến, danh sách tour có bộ lọc và trang chi tiết lịch trình, trải nghiệm văn hóa, ẩm thực, cẩm nang du lịch, đặt tour và liên hệ.',
    danhGia: { diem: 4.9, luot: 3 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-12',
    moi: true, // nhãn "Mới"
    boCuc: 'Trang chủ + 10 trang (Giới thiệu, Điểm đến, Chi tiết điểm đến, Tour, Chi tiết tour, Trải nghiệm, Ẩm thực, Blog, Đặt tour, Liên hệ)',
    soTrang: '11 trang',
    bienThe: 'Xanh rừng, xanh chanh',
    anh: [layAnh('GTMekong')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTMekong/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTMekong/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/GTMekong/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Điểm đến', anh: '/mau-web/GTMekong/anh-trang-tu-dong/03-Điểm đến.webp' },
      { ten: 'Chi tiết điểm đến', anh: '/mau-web/GTMekong/anh-trang-tu-dong/04-Chi tiết điểm đến.webp' },
      { ten: 'Tour du lịch', anh: '/mau-web/GTMekong/anh-trang-tu-dong/05-Tour du lịch.webp' },
      { ten: 'Chi tiết tour', anh: '/mau-web/GTMekong/anh-trang-tu-dong/06-Chi tiết tour.webp' },
      { ten: 'Trải nghiệm', anh: '/mau-web/GTMekong/anh-trang-tu-dong/07-Trải nghiệm.webp' },
      { ten: 'Ẩm thực', anh: '/mau-web/GTMekong/anh-trang-tu-dong/08-Ẩm thực.webp' },
      { ten: 'Blog', anh: '/mau-web/GTMekong/anh-trang-tu-dong/09-Blog.webp' },
      { ten: 'Đặt tour', anh: '/mau-web/GTMekong/anh-trang-tu-dong/10-Đặt tour.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/GTMekong/anh-trang-tu-dong/11-Liên hệ.webp' },
    ],
    demo: '/mau-web/GTMekong/ban-build/index.html',
    nguonZip: '/mau-web/GTMekong/nguon.zip',
  },
  {
    id: 'LDVietJourney',
    ten: 'VietJourney – Tour trọn gói Việt Nam',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'landing-page',
    nganh: 'du-lich',
    mau: 'xanh-duong',
    gia: 350000,
    moTa: 'Landing page công ty lữ hành tông xanh dương và cam năng động: banner kèm combo vé máy bay và khách sạn, ô ưu đãi dạng lưới, điểm đến nổi bật, tour lọc theo điểm đến, dịch vụ du lịch và phiếu yêu cầu tư vấn.',
    danhGia: { diem: 4.7, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-12',
    moi: true, // nhãn "Mới"
    boCuc: '1 trang cuộn (Trang chủ, Dịch vụ, Tour, Ưu đãi, Điểm đến, Tư vấn, Liên hệ)',
    soTrang: '1 trang, 7 mục',
    bienThe: 'Xanh dương, cam',
    anh: [layAnh('LDVietJourney')],
    anhToanTrang: { 'may-tinh': '/mau-web/LDVietJourney/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/LDVietJourney/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Ưu đãi và điểm đến', anh: '/mau-web/LDVietJourney/anh-trang-tu-dong/02-Ưu đãi và điểm đến.webp' },
      { ten: 'Tour nổi bật', anh: '/mau-web/LDVietJourney/anh-trang-tu-dong/03-Tour nổi bật.webp' },
      { ten: 'Tư vấn', anh: '/mau-web/LDVietJourney/anh-trang-tu-dong/04-Tư vấn.webp' },
    ],
    demo: '/mau-web/LDVietJourney/ban-build/index.html',
    nguonZip: '/mau-web/LDVietJourney/nguon.zip',
  },
  {
    id: 'GTTrangAn',
    ten: 'Trang An Heritage – Du lịch Tràng An',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'du-lich',
    mau: 'xanh-la',
    gia: 500000,
    moTa: 'Website giới thiệu khu du lịch di sản tông xanh rêu huyền bí điểm cam: banner núi non sông nước, giới thiệu di sản UNESCO kèm số liệu, điểm đến lọc theo nhóm và trang chi tiết, lịch trình tour có trang chi tiết, trải nghiệm tham quan, bảo tồn và du lịch bền vững, liên hệ tư vấn tour.',
    danhGia: { diem: 4.9, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-12',
    moi: true, // nhãn "Mới"
    boCuc: 'Trang chủ + 8 trang (Giới thiệu, Điểm đến, Chi tiết điểm đến, Tour, Chi tiết tour, Trải nghiệm, Bảo tồn, Liên hệ)',
    soTrang: '9 trang',
    bienThe: 'Xanh rêu, cam',
    anh: [layAnh('GTTrangAn')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTTrangAn/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTTrangAn/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/GTTrangAn/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Điểm đến', anh: '/mau-web/GTTrangAn/anh-trang-tu-dong/03-Điểm đến.webp' },
      { ten: 'Chi tiết điểm đến', anh: '/mau-web/GTTrangAn/anh-trang-tu-dong/04-Chi tiết điểm đến.webp' },
      { ten: 'Tour tham quan', anh: '/mau-web/GTTrangAn/anh-trang-tu-dong/05-Tour tham quan.webp' },
      { ten: 'Chi tiết tour', anh: '/mau-web/GTTrangAn/anh-trang-tu-dong/06-Chi tiết tour.webp' },
      { ten: 'Trải nghiệm', anh: '/mau-web/GTTrangAn/anh-trang-tu-dong/07-Trải nghiệm.webp' },
      { ten: 'Bảo tồn di sản', anh: '/mau-web/GTTrangAn/anh-trang-tu-dong/08-Bảo tồn di sản.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/GTTrangAn/anh-trang-tu-dong/09-Liên hệ.webp' },
    ],
    demo: '/mau-web/GTTrangAn/ban-build/index.html',
    nguonZip: '/mau-web/GTTrangAn/nguon.zip',
  },
  {
    id: 'PLQuocDinh',
    ten: 'Quoc Dinh – Creative Developer Portfolio',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'portfolio',
    nganh: 'khac',
    mau: 'xanh-duong',
    gia: 200000,
    moTa: 'Portfolio lập trình viên front-end phong cách bàn làm việc sáng tạo tông xanh dương điểm xanh chanh: chữ PORTFOLIO cỡ lớn giữa các vật dụng nổi, sổ tay giới thiệu kèm ảnh tem thư, hành trình phát triển, kỹ năng lọc theo nhóm, dự án nổi bật có xem chi tiết, quy trình làm việc 4 bước và biểu mẫu liên hệ.',
    danhGia: { diem: 4.9, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-12',
    moi: true, // nhãn "Mới"
    boCuc: '1 trang cuộn, 7 mục (Trang chủ, Về mình, Hành trình, Kỹ năng, Dự án, Quy trình, Liên hệ)',
    soTrang: '1 trang, 7 mục',
    bienThe: 'Xanh dương, xanh chanh',
    anh: [layAnh('PLQuocDinh')],
    anhToanTrang: { 'may-tinh': '/mau-web/PLQuocDinh/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/PLQuocDinh/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Về mình', anh: '/mau-web/PLQuocDinh/anh-trang-tu-dong/02-Về mình.webp' },
      { ten: 'Kỹ năng', anh: '/mau-web/PLQuocDinh/anh-trang-tu-dong/03-Kỹ năng.webp' },
      { ten: 'Dự án', anh: '/mau-web/PLQuocDinh/anh-trang-tu-dong/04-Dự án.webp' },
      { ten: 'Quy trình làm việc', anh: '/mau-web/PLQuocDinh/anh-trang-tu-dong/05-Quy trình làm việc.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/PLQuocDinh/anh-trang-tu-dong/06-Liên hệ.webp' },
    ],
    demo: '/mau-web/PLQuocDinh/ban-build/index.html',
    nguonZip: '/mau-web/PLQuocDinh/nguon.zip',
  },
  {
    id: 'PLMinhChau',
    ten: 'Minh Châu – Editorial Media Portfolio',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'portfolio',
    nganh: 'khac',
    mau: 'do',
    gia: 200000,
    moTa: 'Portfolio biên tập viên và nhà sáng tạo nội dung tông đỏ rượu ánh vàng sang trọng: ảnh chân dung khung mạng xã hội, câu chuyện cá nhân, kỹ năng chuyên môn, tác phẩm lọc theo thể loại có xem chi tiết, thư viện khoảnh khắc, hành trình nghề nghiệp, quy trình và liên hệ.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-12',
    moi: true, // nhãn "Mới"
    boCuc: '1 trang cuộn, 8 mục (Trang chủ, Về tôi, Kỹ năng, Tác phẩm, Thư viện, Hành trình, Quy trình, Liên hệ)',
    soTrang: '1 trang, 8 mục',
    bienThe: 'Đỏ rượu, vàng ánh kim',
    anh: [layAnh('PLMinhChau')],
    anhToanTrang: { 'may-tinh': '/mau-web/PLMinhChau/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/PLMinhChau/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Về tôi', anh: '/mau-web/PLMinhChau/anh-trang-tu-dong/02-Về tôi.webp' },
      { ten: 'Kỹ năng', anh: '/mau-web/PLMinhChau/anh-trang-tu-dong/03-Kỹ năng.webp' },
      { ten: 'Tác phẩm', anh: '/mau-web/PLMinhChau/anh-trang-tu-dong/04-Tác phẩm.webp' },
      { ten: 'Thư viện', anh: '/mau-web/PLMinhChau/anh-trang-tu-dong/05-Thư viện.webp' },
      { ten: 'Hành trình', anh: '/mau-web/PLMinhChau/anh-trang-tu-dong/06-Hành trình.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/PLMinhChau/anh-trang-tu-dong/07-Liên hệ.webp' },
    ],
    demo: '/mau-web/PLMinhChau/ban-build/index.html',
    nguonZip: '/mau-web/PLMinhChau/nguon.zip',
  },
  {
    id: 'PLMinhKhoa',
    ten: 'Minh Khoa – Pop Art Creative Portfolio',
    luotBanCoSan: 3, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'portfolio',
    nganh: 'khac',
    mau: 'xanh-duong',
    gia: 200000,
    moTa: 'Portfolio UI/UX designer phong cách Pop Art xanh dương và cam vàng bố cục uốn lượn: chân dung trong khung tròn, giới thiệu và thanh kỹ năng, thành tích, dự án lọc theo loại, sở thích, liên hệ; có nút tùy biến để tự đổi tên, ảnh và thông tin ngay trên trang.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-12',
    moi: true, // nhãn "Mới"
    boCuc: '1 trang cuộn, 7 mục (Trang chủ, Về mình, Kỹ năng, Thành tích, Dự án, Sở thích, Liên hệ)',
    soTrang: '1 trang, 7 mục',
    bienThe: 'Xanh dương, cam vàng',
    anh: [layAnh('PLMinhKhoa')],
    anhToanTrang: { 'may-tinh': '/mau-web/PLMinhKhoa/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/PLMinhKhoa/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Về mình', anh: '/mau-web/PLMinhKhoa/anh-trang-tu-dong/02-Về mình.webp' },
      { ten: 'Thành tích', anh: '/mau-web/PLMinhKhoa/anh-trang-tu-dong/03-Thành tích.webp' },
      { ten: 'Dự án', anh: '/mau-web/PLMinhKhoa/anh-trang-tu-dong/04-Dự án.webp' },
      { ten: 'Sở thích và liên hệ', anh: '/mau-web/PLMinhKhoa/anh-trang-tu-dong/05-Sở thích và liên hệ.webp' },
    ],
    demo: '/mau-web/PLMinhKhoa/ban-build/index.html',
    nguonZip: '/mau-web/PLMinhKhoa/nguon.zip',
  },
  {
    id: 'DBWebDesign',
    ten: 'Website Design – Dashboard quản trị cửa hàng',
    luotBanCoSan: 2, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'admin-dashboard',
    nganh: 'khac',
    mau: 'toi',
    gia: 450000,
    moTa: 'Giao diện trang quản trị tông tối kiểu phần mềm gaming, điểm nhấn xanh dương, dành cho website bán mẫu website hoặc sản phẩm số: tổng quan doanh thu hôm nay và 7 ngày, lối tắt, danh mục bán chạy, biểu đồ doanh thu, quản lý mẫu (thêm, sửa, ẩn, xóa), đơn hàng có xác nhận thanh toán và xuất CSV, khách hàng kèm lịch sử mua, yêu cầu dịch vụ chốt giá đến hoàn thành, chat hỗ trợ và cài đặt cửa hàng. Chạy tốt trên máy tính và điện thoại.',
    danhGia: { diem: 4.9, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-13',
    moi: true, // nhãn "Mới"
    boCuc: 'Thanh menu bên trái thu gọn được, thẻ số liệu, bảng dữ liệu và hộp chi tiết',
    soTrang: '7 màn hình (Tổng quan, Mẫu website, Đơn hàng, Khách hàng, Yêu cầu dịch vụ, Tin nhắn hỗ trợ, Cài đặt)',
    bienThe: 'Nền tối, xanh dương',
    anh: [layAnh('DBWebDesign')],
    anhToanTrang: { 'may-tinh': '/mau-web/DBWebDesign/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Tổng quan', anh: '/mau-web/DBWebDesign/anh-trang-tu-dong/01-Tổng quan.webp' },
      { ten: 'Mẫu website', anh: '/mau-web/DBWebDesign/anh-trang-tu-dong/02-Mẫu website.webp' },
      { ten: 'Đơn hàng', anh: '/mau-web/DBWebDesign/anh-trang-tu-dong/03-Đơn hàng.webp' },
      { ten: 'Khách hàng', anh: '/mau-web/DBWebDesign/anh-trang-tu-dong/04-Khách hàng.webp' },
      { ten: 'Yêu cầu dịch vụ', anh: '/mau-web/DBWebDesign/anh-trang-tu-dong/05-Yêu cầu dịch vụ.webp' },
      { ten: 'Tin nhắn hỗ trợ', anh: '/mau-web/DBWebDesign/anh-trang-tu-dong/06-Tin nhắn hỗ trợ.webp' },
      { ten: 'Cài đặt', anh: '/mau-web/DBWebDesign/anh-trang-tu-dong/07-Cài đặt.webp' },
    ],
    demo: '/mau-web/DBWebDesign/ban-build/index.html',
    nguonZip: '/mau-web/DBWebDesign/nguon.zip',
  },
  {
    id: 'LDAeroCam',
    ten: 'AeroCam – Landing page máy ảnh',
    luotBanCoSan: 2, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'landing-page',
    nganh: 'cong-nghe',
    mau: 'xanh-duong',
    gia: 350000,
    moTa: 'Landing page thương hiệu máy ảnh tông xanh dương điểm vàng tươi sáng: banner lớn kèm 4 dòng sản phẩm nổi, giới thiệu thương hiệu, danh mục sản phẩm lọc theo loại (Mirrorless, DSLR, ống kính, phụ kiện) có xem chi tiết, công nghệ nhiếp ảnh dạng tab, thư viện ảnh lọc theo chủ đề, lý do chọn và biểu mẫu tư vấn.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-13',
    moi: true, // nhãn "Mới"
    boCuc: '1 trang cuộn, 7 mục (Trang chủ, Giới thiệu, Sản phẩm, Công nghệ, Bộ sưu tập, Lý do chọn, Liên hệ)',
    soTrang: '1 trang, 7 mục',
    bienThe: 'Xanh dương, vàng',
    anh: [layAnh('LDAeroCam')],
    anhToanTrang: { 'may-tinh': '/mau-web/LDAeroCam/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/LDAeroCam/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/LDAeroCam/anh-trang-tu-dong/02-Giới thiệu.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/LDAeroCam/anh-trang-tu-dong/03-Sản phẩm.webp' },
      { ten: 'Công nghệ', anh: '/mau-web/LDAeroCam/anh-trang-tu-dong/04-Công nghệ.webp' },
      { ten: 'Bộ sưu tập', anh: '/mau-web/LDAeroCam/anh-trang-tu-dong/05-Bộ sưu tập.webp' },
      { ten: 'Lý do chọn', anh: '/mau-web/LDAeroCam/anh-trang-tu-dong/06-Lý do chọn.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/LDAeroCam/anh-trang-tu-dong/07-Liên hệ.webp' },
    ],
    demo: '/mau-web/LDAeroCam/ban-build/index.html',
    nguonZip: '/mau-web/LDAeroCam/nguon.zip',
  },
  {
    id: 'DBLocoFashion',
    ten: 'LOCO Fashion – Quản trị shop thời trang',
    luotBanCoSan: 2, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'admin-dashboard',
    nganh: 'thoi-trang',
    mau: 'cam',
    gia: 450000,
    moTa: 'Trang quản trị cửa hàng thời trang nền trắng điểm cam đỏ trẻ trung: tổng quan doanh thu kèm biểu đồ 7 ngày và trạng thái đơn, quản lý sản phẩm, danh mục, đơn hàng có trang chi tiết, khách hàng, kho hàng theo size và màu cảnh báo sắp hết, chương trình khuyến mãi, phản hồi đánh giá, báo cáo kinh doanh xuất CSV và cài đặt cửa hàng.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-13',
    moi: true, // nhãn "Mới"
    boCuc: 'Thanh menu bên trái, thẻ số liệu, biểu đồ và bảng dữ liệu',
    soTrang: '10 màn hình (Tổng quan, Sản phẩm, Danh mục, Đơn hàng, Khách hàng, Kho hàng, Khuyến mãi, Đánh giá, Báo cáo, Cài đặt)',
    bienThe: 'Trắng, cam đỏ',
    anh: [layAnh('DBLocoFashion')],
    anhToanTrang: { 'may-tinh': '/mau-web/DBLocoFashion/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Tổng quan', anh: '/mau-web/DBLocoFashion/anh-trang-tu-dong/01-Tổng quan.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/DBLocoFashion/anh-trang-tu-dong/02-Sản phẩm.webp' },
      { ten: 'Danh mục', anh: '/mau-web/DBLocoFashion/anh-trang-tu-dong/03-Danh mục.webp' },
      { ten: 'Đơn hàng', anh: '/mau-web/DBLocoFashion/anh-trang-tu-dong/04-Đơn hàng.webp' },
      { ten: 'Khách hàng', anh: '/mau-web/DBLocoFashion/anh-trang-tu-dong/05-Khách hàng.webp' },
      { ten: 'Kho hàng', anh: '/mau-web/DBLocoFashion/anh-trang-tu-dong/06-Kho hàng.webp' },
      { ten: 'Khuyến mãi', anh: '/mau-web/DBLocoFashion/anh-trang-tu-dong/07-Khuyến mãi.webp' },
      { ten: 'Đánh giá', anh: '/mau-web/DBLocoFashion/anh-trang-tu-dong/08-Đánh giá.webp' },
      { ten: 'Báo cáo', anh: '/mau-web/DBLocoFashion/anh-trang-tu-dong/09-Báo cáo.webp' },
      { ten: 'Cài đặt', anh: '/mau-web/DBLocoFashion/anh-trang-tu-dong/10-Cài đặt.webp' },
    ],
    demo: '/mau-web/DBLocoFashion/ban-build/index.html',
    nguonZip: '/mau-web/DBLocoFashion/nguon.zip',
  },
  {
    id: 'DBWebDesignPro',
    ten: 'Website Design Pro – Quản trị sàn mẫu website',
    luotBanCoSan: 2, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'admin-dashboard',
    nganh: 'khac',
    mau: 'xanh-dam',
    gia: 500000,
    moTa: 'Trang quản trị sàn bán mẫu website tông xanh navy ánh cyan, có thanh khuyến mãi Black Friday đếm ngược: tổng quan doanh thu và lượt bán, quản lý mẫu website, danh mục, đơn hàng có chi tiết, khách hàng, quyền tải mã nguồn, doanh thu và sổ cái thanh toán, khuyến mãi, hỗ trợ khách hàng dạng chat, đánh giá, báo cáo và cài đặt.',
    danhGia: { diem: 4.9, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-13',
    moi: true, // nhãn "Mới"
    boCuc: 'Thanh menu bên trái, thanh tìm kiếm, thẻ số liệu, biểu đồ và bảng dữ liệu',
    soTrang: '12 màn hình (Tổng quan, Mẫu website, Danh mục, Đơn hàng, Khách hàng, Quyền tải, Doanh thu, Khuyến mãi, Hỗ trợ, Đánh giá, Báo cáo, Cài đặt)',
    bienThe: 'Xanh navy, cyan',
    anh: [layAnh('DBWebDesignPro')],
    anhToanTrang: { 'may-tinh': '/mau-web/DBWebDesignPro/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Tổng quan', anh: '/mau-web/DBWebDesignPro/anh-trang-tu-dong/01-Tổng quan.webp' },
      { ten: 'Mẫu website', anh: '/mau-web/DBWebDesignPro/anh-trang-tu-dong/02-Mẫu website.webp' },
      { ten: 'Danh mục', anh: '/mau-web/DBWebDesignPro/anh-trang-tu-dong/03-Danh mục.webp' },
      { ten: 'Đơn hàng', anh: '/mau-web/DBWebDesignPro/anh-trang-tu-dong/04-Đơn hàng.webp' },
      { ten: 'Khách hàng', anh: '/mau-web/DBWebDesignPro/anh-trang-tu-dong/05-Khách hàng.webp' },
      { ten: 'Quyền tải', anh: '/mau-web/DBWebDesignPro/anh-trang-tu-dong/06-Quyền tải.webp' },
      { ten: 'Doanh thu', anh: '/mau-web/DBWebDesignPro/anh-trang-tu-dong/07-Doanh thu.webp' },
      { ten: 'Khuyến mãi', anh: '/mau-web/DBWebDesignPro/anh-trang-tu-dong/08-Khuyến mãi.webp' },
      { ten: 'Hỗ trợ', anh: '/mau-web/DBWebDesignPro/anh-trang-tu-dong/09-Hỗ trợ.webp' },
      { ten: 'Đánh giá', anh: '/mau-web/DBWebDesignPro/anh-trang-tu-dong/10-Đánh giá.webp' },
      { ten: 'Báo cáo', anh: '/mau-web/DBWebDesignPro/anh-trang-tu-dong/11-Báo cáo.webp' },
      { ten: 'Cài đặt', anh: '/mau-web/DBWebDesignPro/anh-trang-tu-dong/12-Cài đặt.webp' },
    ],
    demo: '/mau-web/DBWebDesignPro/ban-build/index.html',
    nguonZip: '/mau-web/DBWebDesignPro/nguon.zip',
  },
  {
    id: 'LDAnNhien',
    ten: 'An Nhiên – Landing page Beauty Spa',
    luotBanCoSan: 2, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'landing-page',
    nganh: 'lam-dep',
    mau: 'vang',
    gia: 350000,
    moTa: 'Landing page spa chăm sóc da tông kem ánh vàng sang trọng, chữ có chân thanh lịch: banner minh họa kèm huy hiệu giảm giá, liệu trình lọc theo nhóm có xem chi tiết, khung giờ vàng ưu đãi, quy trình 4 bước, lý do chọn, cảm nhận khách hàng và biểu mẫu đặt lịch chọn ngày giờ.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-13',
    moi: true, // nhãn "Mới"
    boCuc: '1 trang cuộn, 7 mục (Trang chủ, Dịch vụ, Ưu đãi, Quy trình, Lý do chọn, Đánh giá, Liên hệ)',
    soTrang: '1 trang, 7 mục',
    bienThe: 'Kem, vàng ánh kim',
    anh: [layAnh('LDAnNhien')],
    anhToanTrang: { 'may-tinh': '/mau-web/LDAnNhien/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/LDAnNhien/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Dịch vụ', anh: '/mau-web/LDAnNhien/anh-trang-tu-dong/02-Dịch vụ.webp' },
      { ten: 'Ưu đãi', anh: '/mau-web/LDAnNhien/anh-trang-tu-dong/03-Ưu đãi.webp' },
      { ten: 'Quy trình', anh: '/mau-web/LDAnNhien/anh-trang-tu-dong/04-Quy trình.webp' },
      { ten: 'Lý do chọn', anh: '/mau-web/LDAnNhien/anh-trang-tu-dong/05-Lý do chọn.webp' },
      { ten: 'Đánh giá', anh: '/mau-web/LDAnNhien/anh-trang-tu-dong/06-Đánh giá.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/LDAnNhien/anh-trang-tu-dong/07-Liên hệ.webp' },
    ],
    demo: '/mau-web/LDAnNhien/ban-build/index.html',
    nguonZip: '/mau-web/LDAnNhien/nguon.zip',
  },
  {
    id: 'GTLumiSpa',
    ten: 'LumiSpa – Website Beauty & Spa',
    luotBanCoSan: 2, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'lam-dep',
    mau: 'hong',
    gia: 450000,
    moTa: 'Website giới thiệu spa làm đẹp tông hồng phấn nhẹ nhàng: banner ảnh thật kèm video giới thiệu, lý do chọn, dịch vụ nổi bật có xem chi tiết, bảng giá, quy trình chăm sóc 4 bước, cảm nhận khách hàng dạng trượt, ưu đãi hôm nay và đặt lịch online hoặc qua form.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-13',
    moi: true, // nhãn "Mới"
    boCuc: '1 trang cuộn, các mục Trang chủ, Dịch vụ, Bảng giá, Ưu đãi, Khách hàng, Liên hệ',
    soTrang: '1 trang, 6 mục',
    bienThe: 'Hồng phấn, mận',
    anh: [layAnh('GTLumiSpa')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTLumiSpa/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTLumiSpa/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Dịch vụ', anh: '/mau-web/GTLumiSpa/anh-trang-tu-dong/02-Dịch vụ.webp' },
      { ten: 'Ưu đãi', anh: '/mau-web/GTLumiSpa/anh-trang-tu-dong/03-Ưu đãi.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/GTLumiSpa/anh-trang-tu-dong/04-Liên hệ.webp' },
    ],
    demo: '/mau-web/GTLumiSpa/ban-build/index.html',
    nguonZip: '/mau-web/GTLumiSpa/nguon.zip',
  },
  {
    id: 'DBTableHome',
    ten: 'TableHome – Quản trị cửa hàng nội thất',
    luotBanCoSan: 2, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'admin-dashboard',
    nganh: 'noi-that',
    mau: 'cam',
    gia: 450000,
    moTa: 'Trang quản trị cửa hàng nội thất tông kem nâu gỗ ấm áp: tổng quan doanh thu kèm biểu đồ 7 ngày và trạng thái đơn, quản lý sản phẩm, danh mục, đơn hàng có trang chi tiết, khách hàng, kho hàng theo SKU có nhập kho và cảnh báo sắp hết, khuyến mãi, phản hồi đánh giá, báo cáo kinh doanh xuất CSV và cài đặt.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-13',
    moi: true, // nhãn "Mới"
    boCuc: 'Thanh menu bên trái, thẻ số liệu, biểu đồ và bảng dữ liệu',
    soTrang: '10 màn hình (Tổng quan, Sản phẩm, Danh mục, Đơn hàng, Khách hàng, Kho hàng, Khuyến mãi, Đánh giá, Báo cáo, Cài đặt)',
    bienThe: 'Kem, nâu gỗ',
    anh: [layAnh('DBTableHome')],
    anhToanTrang: { 'may-tinh': '/mau-web/DBTableHome/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Tổng quan', anh: '/mau-web/DBTableHome/anh-trang-tu-dong/01-Tổng quan.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/DBTableHome/anh-trang-tu-dong/02-Sản phẩm.webp' },
      { ten: 'Danh mục', anh: '/mau-web/DBTableHome/anh-trang-tu-dong/03-Danh mục.webp' },
      { ten: 'Đơn hàng', anh: '/mau-web/DBTableHome/anh-trang-tu-dong/04-Đơn hàng.webp' },
      { ten: 'Khách hàng', anh: '/mau-web/DBTableHome/anh-trang-tu-dong/05-Khách hàng.webp' },
      { ten: 'Kho hàng', anh: '/mau-web/DBTableHome/anh-trang-tu-dong/06-Kho hàng.webp' },
      { ten: 'Khuyến mãi', anh: '/mau-web/DBTableHome/anh-trang-tu-dong/07-Khuyến mãi.webp' },
      { ten: 'Đánh giá', anh: '/mau-web/DBTableHome/anh-trang-tu-dong/08-Đánh giá.webp' },
      { ten: 'Báo cáo', anh: '/mau-web/DBTableHome/anh-trang-tu-dong/09-Báo cáo.webp' },
      { ten: 'Cài đặt', anh: '/mau-web/DBTableHome/anh-trang-tu-dong/10-Cài đặt.webp' },
    ],
    demo: '/mau-web/DBTableHome/ban-build/index.html',
    nguonZip: '/mau-web/DBTableHome/nguon.zip',
  },
  {
    id: 'LDTechZone',
    ten: 'TechZone Pulse X1 – Landing page tai nghe',
    luotBanCoSan: 2, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'landing-page',
    nganh: 'cong-nghe',
    mau: 'do',
    gia: 350000,
    moTa: 'Landing page ra mắt tai nghe tông đen đỏ neon mạnh mẽ: banner trượt nhiều ảnh, điểm nổi bật, thông số kỹ thuật, thư viện ảnh có phóng to, giá khuyến mãi kèm thêm vào giỏ và yêu thích, video giới thiệu, câu trích dẫn, sản phẩm liên quan dạng trượt và đăng ký nhận tin.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-13',
    moi: true, // nhãn "Mới"
    boCuc: '1 trang cuộn, các mục Trang chủ, Sản phẩm, Sản phẩm liên quan, Liên hệ',
    soTrang: '1 trang, 5 mục',
    bienThe: 'Đen, đỏ neon',
    anh: [layAnh('LDTechZone')],
    anhToanTrang: { 'may-tinh': '/mau-web/LDTechZone/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/LDTechZone/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Sản phẩm', anh: '/mau-web/LDTechZone/anh-trang-tu-dong/02-Sản phẩm.webp' },
      { ten: 'Sản phẩm liên quan', anh: '/mau-web/LDTechZone/anh-trang-tu-dong/03-Sản phẩm liên quan.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/LDTechZone/anh-trang-tu-dong/04-Liên hệ.webp' },
    ],
    demo: '/mau-web/LDTechZone/ban-build/index.html',
    nguonZip: '/mau-web/LDTechZone/nguon.zip',
  },
  {
    id: 'TTTinXanh',
    ten: 'TinXanh 24h – Cổng tin tức tổng hợp',
    luotBanCoSan: 2, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'tin-tuc',
    nganh: 'khac',
    mau: 'xanh-duong',
    gia: 350000,
    moTa: 'Cổng tin tức tổng hợp tông xanh dương trắng hiện đại: tin tiêu điểm lớn kèm tin phụ, banner tài trợ, thanh tin nhanh chạy chữ, khối chuyển đổi số, video nổi bật, tin đọc nhiều, trang tin mới, chuyên mục (xã hội, giải trí, công nghệ, sức khỏe, giáo dục, du lịch), chi tiết bài viết, chi tiết video, tìm kiếm và lưu tin để đọc lại.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-13',
    moi: true, // nhãn "Mới"
    boCuc: 'Thanh chuyên mục trên cùng, tin tiêu điểm, lưới tin và cột đọc nhiều',
    soTrang: '8 trang',
    bienThe: 'Xanh dương, trắng',
    anh: [layAnh('TTTinXanh')],
    anhToanTrang: { 'may-tinh': '/mau-web/TTTinXanh/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/TTTinXanh/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Tin mới', anh: '/mau-web/TTTinXanh/anh-trang-tu-dong/02-Tin mới.webp' },
      { ten: 'Chi tiết bài viết', anh: '/mau-web/TTTinXanh/anh-trang-tu-dong/03-Chi tiết bài viết.webp' },
      { ten: 'Chuyên mục', anh: '/mau-web/TTTinXanh/anh-trang-tu-dong/04-Chuyên mục.webp' },
      { ten: 'Video', anh: '/mau-web/TTTinXanh/anh-trang-tu-dong/05-Video.webp' },
      { ten: 'Chi tiết video', anh: '/mau-web/TTTinXanh/anh-trang-tu-dong/06-Chi tiết video.webp' },
      { ten: 'Tìm kiếm', anh: '/mau-web/TTTinXanh/anh-trang-tu-dong/07-Tìm kiếm.webp' },
      { ten: 'Tin đã lưu', anh: '/mau-web/TTTinXanh/anh-trang-tu-dong/08-Tin đã lưu.webp' },
    ],
    demo: '/mau-web/TTTinXanh/ban-build/index.html',
    nguonZip: '/mau-web/TTTinXanh/nguon.zip',
  },
  {
    id: 'TTSongXanh',
    ten: 'Tin Xanh 24h – Báo điện tử sống xanh',
    luotBanCoSan: 2, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'tin-tuc',
    nganh: 'khac',
    mau: 'xanh-la',
    gia: 350000,
    moTa: 'Báo điện tử tông xanh lá tươi mát, hình minh họa phẳng nhẹ nhàng: tiêu điểm dạng trượt, tin phụ có chuyên mục, khối Sống xanh khỏe, thanh tin nhanh, banner lan tỏa lối sống xanh, video nổi bật, tin đọc nhiều, trang tin mới, chuyên mục, chi tiết bài viết và video, tìm kiếm, lưu tin và các trang thông tin.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-13',
    moi: true, // nhãn "Mới"
    boCuc: 'Thanh chuyên mục xanh lá, tiêu điểm trượt, lưới tin và cột đọc nhiều',
    soTrang: '8 trang',
    bienThe: 'Xanh lá, trắng',
    anh: [layAnh('TTSongXanh')],
    anhToanTrang: { 'may-tinh': '/mau-web/TTSongXanh/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/TTSongXanh/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Tin mới', anh: '/mau-web/TTSongXanh/anh-trang-tu-dong/02-Tin mới.webp' },
      { ten: 'Chi tiết bài viết', anh: '/mau-web/TTSongXanh/anh-trang-tu-dong/03-Chi tiết bài viết.webp' },
      { ten: 'Chuyên mục', anh: '/mau-web/TTSongXanh/anh-trang-tu-dong/04-Chuyên mục.webp' },
      { ten: 'Video', anh: '/mau-web/TTSongXanh/anh-trang-tu-dong/05-Video.webp' },
      { ten: 'Chi tiết video', anh: '/mau-web/TTSongXanh/anh-trang-tu-dong/06-Chi tiết video.webp' },
      { ten: 'Tìm kiếm', anh: '/mau-web/TTSongXanh/anh-trang-tu-dong/07-Tìm kiếm.webp' },
      { ten: 'Tin đã lưu', anh: '/mau-web/TTSongXanh/anh-trang-tu-dong/08-Tin đã lưu.webp' },
    ],
    demo: '/mau-web/TTSongXanh/ban-build/index.html',
    nguonZip: '/mau-web/TTSongXanh/nguon.zip',
  },
  {
    id: 'TTTinTuc24h',
    ten: 'TinTức 24h – Báo ô tô & đời sống',
    luotBanCoSan: 2, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'tin-tuc',
    nganh: 'khac',
    mau: 'xanh-dam',
    gia: 350000,
    moTa: 'Cổng tin tức tông xanh navy và xanh cyan, ảnh thật về ô tô, xe máy và đời sống: tiêu điểm trượt, thanh tin nhanh, khối chuyên mục ngắn (xã hội, kinh tế, công nghệ, ô tô – xe máy), banner quảng cáo, video nổi bật, tin đọc nhiều, trang tin mới, chuyên mục, chi tiết bài viết và video, tìm kiếm và lưu tin.',
    danhGia: { diem: 4.8, luot: 2 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-13',
    moi: true, // nhãn "Mới"
    boCuc: 'Thanh chuyên mục navy, tiêu điểm trượt, khối chuyên mục và cột đọc nhiều',
    soTrang: '8 trang',
    bienThe: 'Xanh navy, cyan',
    anh: [layAnh('TTTinTuc24h')],
    anhToanTrang: { 'may-tinh': '/mau-web/TTTinTuc24h/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/TTTinTuc24h/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Tin mới', anh: '/mau-web/TTTinTuc24h/anh-trang-tu-dong/02-Tin mới.webp' },
      { ten: 'Chi tiết bài viết', anh: '/mau-web/TTTinTuc24h/anh-trang-tu-dong/03-Chi tiết bài viết.webp' },
      { ten: 'Chuyên mục', anh: '/mau-web/TTTinTuc24h/anh-trang-tu-dong/04-Chuyên mục.webp' },
      { ten: 'Video', anh: '/mau-web/TTTinTuc24h/anh-trang-tu-dong/05-Video.webp' },
      { ten: 'Chi tiết video', anh: '/mau-web/TTTinTuc24h/anh-trang-tu-dong/06-Chi tiết video.webp' },
      { ten: 'Tìm kiếm', anh: '/mau-web/TTTinTuc24h/anh-trang-tu-dong/07-Tìm kiếm.webp' },
      { ten: 'Tin đã lưu', anh: '/mau-web/TTTinTuc24h/anh-trang-tu-dong/08-Tin đã lưu.webp' },
    ],
    demo: '/mau-web/TTTinTuc24h/ban-build/index.html',
    nguonZip: '/mau-web/TTTinTuc24h/nguon.zip',
  },
  {
    id: 'TTBanTinClb',
    ten: 'Bản Tin CLB Sinh Viên – Tạp chí câu lạc bộ',
    luotBanCoSan: 2, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'tin-tuc',
    nganh: 'giao-duc',
    mau: 'do',
    gia: 350000,
    moTa: 'Bản tin câu lạc bộ sinh viên tông đỏ đô trang nhã, trình bày kiểu tạp chí: phỏng vấn thành viên, hoạt động tuyển chọn, kết quả nổi bật, điểm nhấn tháng, trang bản tin, chi tiết bài viết, hoạt động và chi tiết hoạt động, thư viện ảnh, lịch hoạt động, thành tựu, giới thiệu và liên hệ.',
    danhGia: { diem: 0, luot: 0 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-14',
    moi: true, // nhãn "Mới"
    boCuc: 'Bố cục tạp chí 3 cột, khối phỏng vấn, hoạt động và điểm nhấn tháng',
    soTrang: '10 trang',
    bienThe: 'Đỏ đô, kem',
    anh: [layAnh('TTBanTinClb')],
    anhToanTrang: { 'may-tinh': '/mau-web/TTBanTinClb/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/TTBanTinClb/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Bản tin', anh: '/mau-web/TTBanTinClb/anh-trang-tu-dong/02-Bản tin.webp' },
      { ten: 'Chi tiết bài viết', anh: '/mau-web/TTBanTinClb/anh-trang-tu-dong/03-Chi tiết bài viết.webp' },
      { ten: 'Hoạt động', anh: '/mau-web/TTBanTinClb/anh-trang-tu-dong/04-Hoạt động.webp' },
      { ten: 'Chi tiết hoạt động', anh: '/mau-web/TTBanTinClb/anh-trang-tu-dong/05-Chi tiết hoạt động.webp' },
      { ten: 'Thư viện', anh: '/mau-web/TTBanTinClb/anh-trang-tu-dong/06-Thư viện.webp' },
      { ten: 'Lịch hoạt động', anh: '/mau-web/TTBanTinClb/anh-trang-tu-dong/07-Lịch hoạt động.webp' },
      { ten: 'Thành tựu', anh: '/mau-web/TTBanTinClb/anh-trang-tu-dong/08-Thành tựu.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/TTBanTinClb/anh-trang-tu-dong/09-Giới thiệu.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/TTBanTinClb/anh-trang-tu-dong/10-Liên hệ.webp' },
    ],
    demo: '/mau-web/TTBanTinClb/ban-build/index.html',
    nguonZip: '/mau-web/TTBanTinClb/nguon.zip',
  },
  {
    id: 'TTClbHocThuat',
    ten: 'CLB Học Thuật Sáng Tạo – Bản tin học thuật',
    luotBanCoSan: 2, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'tin-tuc',
    nganh: 'giao-duc',
    mau: 'xanh-la',
    gia: 350000,
    moTa: 'Bản tin câu lạc bộ học thuật tông xanh rêu và trắng, tiêu đề chữ có chân sang trọng: bài viết tiêu điểm, bản tin mới nhất dạng thẻ, chi tiết bài viết, hoạt động và chi tiết hoạt động, thư viện ảnh, giới thiệu CLB và liên hệ.',
    danhGia: { diem: 0, luot: 0 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-14',
    moi: true, // nhãn "Mới"
    boCuc: 'Bài tiêu điểm lớn, lưới thẻ bản tin và khối hoạt động',
    soTrang: '8 trang',
    bienThe: 'Xanh rêu, trắng',
    anh: [layAnh('TTClbHocThuat')],
    anhToanTrang: { 'may-tinh': '/mau-web/TTClbHocThuat/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/TTClbHocThuat/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Bản tin', anh: '/mau-web/TTClbHocThuat/anh-trang-tu-dong/02-Bản tin.webp' },
      { ten: 'Chi tiết bài viết', anh: '/mau-web/TTClbHocThuat/anh-trang-tu-dong/03-Chi tiết bài viết.webp' },
      { ten: 'Hoạt động', anh: '/mau-web/TTClbHocThuat/anh-trang-tu-dong/04-Hoạt động.webp' },
      { ten: 'Chi tiết hoạt động', anh: '/mau-web/TTClbHocThuat/anh-trang-tu-dong/05-Chi tiết hoạt động.webp' },
      { ten: 'Thư viện', anh: '/mau-web/TTClbHocThuat/anh-trang-tu-dong/06-Thư viện.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/TTClbHocThuat/anh-trang-tu-dong/07-Giới thiệu.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/TTClbHocThuat/anh-trang-tu-dong/08-Liên hệ.webp' },
    ],
    demo: '/mau-web/TTClbHocThuat/ban-build/index.html',
    nguonZip: '/mau-web/TTClbHocThuat/nguon.zip',
  },
  {
    id: 'PLBaoNgoc',
    ten: 'Bảo Ngọc Portfolio – Designer & Illustrator',
    luotBanCoSan: 2, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'portfolio',
    nganh: 'khac',
    mau: 'hong',
    gia: 350000,
    moTa: 'Portfolio cá nhân trẻ trung tông hồng neon cho sinh viên thiết kế: chữ PORTFOLIO cỡ lớn, ảnh chân dung tách nền ở giữa, thẻ giới thiệu, khối kỹ năng phần mềm thiết kế, ảnh polaroid, trang dự án, chi tiết dự án, giới thiệu và liên hệ.',
    danhGia: { diem: 0, luot: 0 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-14',
    moi: true, // nhãn "Mới"
    boCuc: 'Hero ảnh chân dung ở giữa, thẻ thông tin hai bên, lưới dự án',
    soTrang: '5 trang',
    bienThe: 'Hồng neon, vàng',
    anh: [layAnh('PLBaoNgoc')],
    anhToanTrang: { 'may-tinh': '/mau-web/PLBaoNgoc/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/PLBaoNgoc/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Dự án', anh: '/mau-web/PLBaoNgoc/anh-trang-tu-dong/02-Dự án.webp' },
      { ten: 'Chi tiết dự án', anh: '/mau-web/PLBaoNgoc/anh-trang-tu-dong/03-Chi tiết dự án.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/PLBaoNgoc/anh-trang-tu-dong/04-Giới thiệu.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/PLBaoNgoc/anh-trang-tu-dong/05-Liên hệ.webp' },
    ],
    demo: '/mau-web/PLBaoNgoc/ban-build/index.html',
    nguonZip: '/mau-web/PLBaoNgoc/nguon.zip',
  },
  {
    id: 'PLHiros',
    ten: 'Hiros Toptime – Portfolio nhà sáng tạo nội dung',
    luotBanCoSan: 2, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'portfolio',
    nganh: 'khac',
    mau: 'xanh-la',
    gia: 350000,
    moTa: 'Portfolio cho content creator và video editor tông xanh lá tươi kiểu poster: giới thiệu bản thân, thanh kỹ năng theo phần trăm, dự án nổi bật lọc theo chủ đề (Study With Me, Travel Vlog, Editing Tips), chi tiết dự án, giới thiệu và liên hệ.',
    danhGia: { diem: 0, luot: 0 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-14',
    moi: true, // nhãn "Mới"
    boCuc: 'Hero poster, thẻ về mình và kỹ năng, lưới dự án có bộ lọc',
    soTrang: '5 trang',
    bienThe: 'Xanh lá, trắng',
    anh: [layAnh('PLHiros')],
    anhToanTrang: { 'may-tinh': '/mau-web/PLHiros/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/PLHiros/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Dự án', anh: '/mau-web/PLHiros/anh-trang-tu-dong/02-Dự án.webp' },
      { ten: 'Chi tiết dự án', anh: '/mau-web/PLHiros/anh-trang-tu-dong/03-Chi tiết dự án.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/PLHiros/anh-trang-tu-dong/04-Giới thiệu.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/PLHiros/anh-trang-tu-dong/05-Liên hệ.webp' },
    ],
    demo: '/mau-web/PLHiros/ban-build/index.html',
    nguonZip: '/mau-web/PLHiros/nguon.zip',
  },
  {
    id: 'PLPortaFolio',
    ten: 'PortaFolio – Portfolio phong cách sổ tay',
    luotBanCoSan: 2, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'portfolio',
    nganh: 'khac',
    mau: 'do',
    gia: 350000,
    moTa: 'Portfolio cá nhân phong cách scrapbook tông đỏ và kem: ảnh dán kiểu polaroid, giấy xé, băng dính, sổ gáy lò xo, thông tin nhanh, kỹ năng phần mềm, thế mạnh, dự án nổi bật lọc theo nhóm, chi tiết dự án, giới thiệu và liên hệ. Dễ thay tên, ảnh và thông tin của bạn.',
    danhGia: { diem: 0, luot: 0 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-14',
    moi: true, // nhãn "Mới"
    boCuc: 'Hero dạng sổ tay, dải kỹ năng giấy xé, lưới dự án có bộ lọc',
    soTrang: '5 trang',
    bienThe: 'Đỏ, kem',
    anh: [layAnh('PLPortaFolio')],
    anhToanTrang: { 'may-tinh': '/mau-web/PLPortaFolio/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/PLPortaFolio/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Dự án', anh: '/mau-web/PLPortaFolio/anh-trang-tu-dong/02-Dự án.webp' },
      { ten: 'Chi tiết dự án', anh: '/mau-web/PLPortaFolio/anh-trang-tu-dong/03-Chi tiết dự án.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/PLPortaFolio/anh-trang-tu-dong/04-Giới thiệu.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/PLPortaFolio/anh-trang-tu-dong/05-Liên hệ.webp' },
    ],
    demo: '/mau-web/PLPortaFolio/ban-build/index.html',
    nguonZip: '/mau-web/PLPortaFolio/nguon.zip',
  },
  {
    id: 'TTBaoGiay',
    ten: 'Nhật Báo 24h – Báo điện tử kiểu báo in',
    luotBanCoSan: 2, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'tin-tuc',
    nganh: 'khac',
    mau: 'toi',
    gia: 350000,
    moTa: 'Báo điện tử trình bày như trang nhất báo in: chữ có chân cổ điển, đường kẻ cột, ghi số trang, tin chính lớn kèm tin phụ, chuyên mục (thời sự, xã hội, thể thao, đời sống, giải trí, du lịch), tin mới, chi tiết bài viết, số báo và chi tiết số báo, tin đã lưu, giới thiệu và liên hệ.',
    danhGia: { diem: 0, luot: 0 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-14',
    moi: true, // nhãn "Mới"
    boCuc: 'Trang nhất báo in nhiều cột, tin chính lớn và dải chuyên mục',
    soTrang: '9 trang',
    bienThe: 'Trắng, đen, đỏ',
    anh: [layAnh('TTBaoGiay')],
    anhToanTrang: { 'may-tinh': '/mau-web/TTBaoGiay/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/TTBaoGiay/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Tin mới', anh: '/mau-web/TTBaoGiay/anh-trang-tu-dong/02-Tin mới.webp' },
      { ten: 'Chi tiết bài viết', anh: '/mau-web/TTBaoGiay/anh-trang-tu-dong/03-Chi tiết bài viết.webp' },
      { ten: 'Chuyên mục', anh: '/mau-web/TTBaoGiay/anh-trang-tu-dong/04-Chuyên mục.webp' },
      { ten: 'Số báo', anh: '/mau-web/TTBaoGiay/anh-trang-tu-dong/05-Số báo.webp' },
      { ten: 'Chi tiết số báo', anh: '/mau-web/TTBaoGiay/anh-trang-tu-dong/06-Chi tiết số báo.webp' },
      { ten: 'Tin đã lưu', anh: '/mau-web/TTBaoGiay/anh-trang-tu-dong/07-Tin đã lưu.webp' },
      { ten: 'Giới thiệu', anh: '/mau-web/TTBaoGiay/anh-trang-tu-dong/08-Giới thiệu.webp' },
      { ten: 'Liên hệ', anh: '/mau-web/TTBaoGiay/anh-trang-tu-dong/09-Liên hệ.webp' },
    ],
    demo: '/mau-web/TTBaoGiay/ban-build/index.html',
    nguonZip: '/mau-web/TTBaoGiay/nguon.zip',
  },
  {
    id: 'GTQuanLyHDCLB',
    ten: 'TVU CLUB – Hệ thống quản lý hoạt động CLB sinh viên',
    luotBanCoSan: 0, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'giao-duc',
    mau: 'xanh-duong',
    gia: 450000,
    moTa: 'Hệ thống quản lý hoạt động câu lạc bộ sinh viên Trường Đại học Trà Vinh, có màn hình chào và đăng nhập nhanh theo 4 vai trò (Sinh viên, Ban chủ nhiệm CLB, Ban quản lý trường, Quản trị viên). Gồm trang giới thiệu hệ thống, trang chủ có dải thông báo chạy, danh sách và chi tiết CLB, hoạt động có đăng ký và điểm danh, tin tức, thư viện khoảnh khắc, trang cá nhân sinh viên với điểm rèn luyện; phía quản lý có duyệt hoạt động, duyệt thành lập CLB, quản lý thành viên, nhiệm kỳ, báo cáo thống kê và nhật ký hệ thống.',
    danhGia: { diem: 0, luot: 0 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-16',
    moi: true, // nhãn "Mới"
    boCuc: 'Nhiều trang, banner ảnh trường, dải thông báo chạy, khu quản lý theo vai trò',
    soTrang: '10+ trang (theo 4 vai trò)',
    bienThe: 'Xanh dương, vàng',
    anh: [layAnh('GTQuanLyHDCLB')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTQuanLyHDCLB/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Giới thiệu', anh: '/mau-web/GTQuanLyHDCLB/anh-trang-tu-dong/01-Giới thiệu.webp' },
      { ten: 'Trang chủ', anh: '/mau-web/GTQuanLyHDCLB/anh-trang-tu-dong/02-Trang chủ.webp' },
      { ten: 'Danh sách CLB', anh: '/mau-web/GTQuanLyHDCLB/anh-trang-tu-dong/03-Danh sách CLB.webp' },
      { ten: 'Chi tiết CLB', anh: '/mau-web/GTQuanLyHDCLB/anh-trang-tu-dong/04-Chi tiết CLB.webp' },
      { ten: 'Hoạt động', anh: '/mau-web/GTQuanLyHDCLB/anh-trang-tu-dong/05-Hoạt động.webp' },
      { ten: 'Chi tiết hoạt động', anh: '/mau-web/GTQuanLyHDCLB/anh-trang-tu-dong/06-Chi tiết hoạt động.webp' },
      { ten: 'Tin tức', anh: '/mau-web/GTQuanLyHDCLB/anh-trang-tu-dong/07-Tin tức.webp' },
      { ten: 'Khoảnh khắc', anh: '/mau-web/GTQuanLyHDCLB/anh-trang-tu-dong/08-Khoảnh khắc.webp' },
      { ten: 'Trang cá nhân sinh viên', anh: '/mau-web/GTQuanLyHDCLB/anh-trang-tu-dong/09-Trang cá nhân sinh viên.webp' },
      { ten: 'Điểm rèn luyện', anh: '/mau-web/GTQuanLyHDCLB/anh-trang-tu-dong/10-Điểm rèn luyện.webp' },
    ],
    demo: '/mau-web/GTQuanLyHDCLB/ban-build/index.html',
    nguonZip: '/mau-web/GTQuanLyHDCLB/nguon.zip',
  },
];

// ===== Thay đổi của quản trị (trang /admin/mau-website) =====
// mauGoc ở trên là mẫu khai báo tay. Quản trị thêm / sửa / "xóa" mẫu thì lưu trong localStorage (chưa có backend):
//   wd_quan_ly_mau: { sua: { [id]: các trường đã sửa }, them: [mẫu thêm bằng form], an: [id mẫu đã ẩn] }
// "Xóa" là ẩn khỏi cửa hàng (bán lại được), để đơn hàng / đánh giá cũ của mẫu vẫn còn.
// 2 mảng dưới đây được làm mới tại chỗ (không tạo mảng mới) nên mọi file đang import vẫn thấy dữ liệu mới:
//   mauWeb   : mẫu đang bán (trang bán hàng dùng)
//   tatCaMau : cả mẫu đã ẩn, có thêm daAn (trang quản trị, lịch sử mua hàng)
export const KHOA_QUAN_LY_MAU = 'wd_quan_ly_mau';

export const docQuanLyMau = () => {
  try {
    const g = JSON.parse(localStorage.getItem(KHOA_QUAN_LY_MAU));
    return { sua: g?.sua ?? {}, them: Array.isArray(g?.them) ? g.them : [], an: Array.isArray(g?.an) ? g.an : [] };
  } catch {
    return { sua: {}, them: [], an: [] };
  }
};

export const tatCaMau = [];
const mauWeb = [];

// Phiên bản dữ liệu: tăng mỗi lần quản trị lưu, các context dùng để vẽ lại giao diện (xem useMauWeb)
let phienBan = 0;
const dsNghe = new Set();

export const lamMoiMau = () => {
  const { sua, them, an } = docQuanLyMau();
  // Thứ tự: sự kiện admin tự tạo trước (mẫu nào thuộc sự kiện thì khỏi tính Flash Sale / Black Friday), rồi Black Friday, cuối cùng Flash Sale bốc đủ 5 mẫu trong số còn lại
  const ds = apGiaFlash(apGiaBlackFriday(apGiaSuKien([...mauGoc.map((m) => ({ ...m, tuThuMuc: true, ...sua[m.id] })), ...them].map((m) => ({ ...m, nganh: DOI_NGANH_CU[m.nganh] ?? m.nganh, daAn: an.includes(m.id) })))));
  tatCaMau.splice(0, tatCaMau.length, ...ds);
  mauWeb.splice(0, mauWeb.length, ...ds.filter((m) => !m.daAn));
  phienBan += 1;
  dsNghe.forEach((f) => f());
};
lamMoiMau();

// Dùng với useSyncExternalStore: nghe thay đổi và đọc phiên bản hiện tại
export const ngheThayDoiMau = (f) => {
  dsNghe.add(f);
  return () => dsNghe.delete(f);
};
export const layPhienBanMau = () => phienBan;

// Tab khác của trình duyệt sửa mẫu thì tab này cũng làm mới
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => (e.key === KHOA_QUAN_LY_MAU || e.key === KHOA_SU_KIEN || e.key === KHOA_SUA_GOC) && lamMoiMau());
  // Admin lưu / xóa sự kiện khuyến mãi tự tạo: giá và nhãn mẫu đổi ngay
  window.addEventListener(SU_KIEN_DOI_SK, lamMoiMau);

  // Đang mở trang mà qua 0 giờ thì hết đợt Flash Sale (và sự kiện tự tạo bắt đầu / kết thúc theo ngày): đổi sang 5 mẫu mới, không cần tải lại
  const henQuaNgay = () => {
    const nuaDem = new Date();
    nuaDem.setHours(24, 0, 0, 0);
    setTimeout(() => {
      lamMoiMau();
      henQuaNgay();
    }, nuaDem - Date.now() + 500);
  };
  henQuaNgay();
}

// Tìm cả mẫu đã ẩn, để lịch sử mua / trang chi tiết của người đã mua vẫn mở được
export const timMau = (id) => tatCaMau.find((m) => m.id === id);

export default mauWeb;
