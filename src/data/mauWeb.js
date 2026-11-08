import { apGiaFlash } from '../utils/flashSale';

const tatCaAnh = import.meta.glob('../assets/mau-noi-bat/*.webp', { eager: true, import: 'default' });

const layAnh = (id) => tatCaAnh[`../assets/mau-noi-bat/${id}.webp`] ?? '#';

export const mauGoc = [
  {
    id: 'BanCayXanh',
    ten: 'Bán cây xanh',
    luotBanCoSan: 74, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'ban-hang',
    nganh: 'thuc-pham',
    mau: 'xanh-la',
    gia: 500000,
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
    gia: 400000,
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
    loai: 'landing-page',
    nganh: 'thoi-trang',
    mau: 'cam',
    gia: 100000,
    moTa: 'Landing page thương hiệu thời trang hiện đại: bộ sưu tập, sản phẩm nổi bật lọc theo Nam/Nữ/Phụ kiện, xem nhanh sản phẩm, giỏ hàng, danh sách yêu thích và đăng ký nhận tin.',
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
    nganh: 'thuc-pham',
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
    nganh: 'cong-nghe',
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
    ten: 'TVU CLUB – Quản lý CLB sinh viên',
    luotBanCoSan: 21, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'admin-dashboard',
    nganh: 'giao-duc',
    mau: 'xanh-duong',
    gia: 200000,
    giaGoc: 400000, // giá gốc (có = đang khuyến mãi)
    moTa: 'Hệ thống quản lý câu lạc bộ sinh viên Trường Đại học Trà Vinh: sinh viên xem CLB, đăng ký hoạt động, theo dõi điểm rèn luyện; ban chủ nhiệm quản lý thành viên, hoạt động, điểm danh QR; ban quản lý trường duyệt hoạt động và xem báo cáo thống kê; quản trị viên phân quyền tài khoản.',
    danhGia: { diem: 4.8, luot: 5 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-10-15',
    boCuc: 'Trang công khai + khu làm việc có thanh menu bên trái, đổi giao diện theo 5 vai trò',
    soTrang: '20+ trang cho 5 vai trò (khách, sinh viên, ban chủ nhiệm, ban quản lý trường, quản trị viên)',
    bienThe: 'Xanh dương',
    anh: [layAnh('DBclb')],
    anhToanTrang: { 'may-tinh': '/mau-web/DBclb/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/DBclb/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Danh sách CLB', anh: '/mau-web/DBclb/anh-trang-tu-dong/02-Danh sách CLB.webp' },
      { ten: 'Chi tiết CLB', anh: '/mau-web/DBclb/anh-trang-tu-dong/03-Chi tiết CLB.webp' },
      { ten: 'Danh sách hoạt động', anh: '/mau-web/DBclb/anh-trang-tu-dong/04-Danh sách hoạt động.webp' },
      { ten: 'Chi tiết hoạt động', anh: '/mau-web/DBclb/anh-trang-tu-dong/05-Chi tiết hoạt động.webp' },
      { ten: 'Tin tức', anh: '/mau-web/DBclb/anh-trang-tu-dong/06-Tin tức.webp' },
      { ten: 'Đăng nhập', anh: '/mau-web/DBclb/anh-trang-tu-dong/07-Đăng nhập.webp' },
      { ten: 'Trang cá nhân sinh viên', anh: '/mau-web/DBclb/anh-trang-tu-dong/08-Trang cá nhân sinh viên.webp' },
      { ten: 'Quản lý thành viên', anh: '/mau-web/DBclb/anh-trang-tu-dong/09-Quản lý thành viên.webp' },
      { ten: 'Quản lý hoạt động', anh: '/mau-web/DBclb/anh-trang-tu-dong/10-Quản lý hoạt động.webp' },
      { ten: 'Điểm danh QR', anh: '/mau-web/DBclb/anh-trang-tu-dong/11-Điểm danh QR.webp' },
      { ten: 'Duyệt hoạt động', anh: '/mau-web/DBclb/anh-trang-tu-dong/12-Duyệt hoạt động.webp' },
      { ten: 'Báo cáo thống kê', anh: '/mau-web/DBclb/anh-trang-tu-dong/13-Báo cáo thống kê.webp' },
      { ten: 'Quản lý tài khoản', anh: '/mau-web/DBclb/anh-trang-tu-dong/14-Quản lý tài khoản.webp' },
    ],
    demo: '/mau-web/DBclb/ban-build/index.html',
    nguonZip: '/mau-web/DBclb/nguon.zip',
  },
  {
    id: 'GTcar',
    ten: 'AutoVela – Showroom ô tô',
    luotBanCoSan: 128, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'doanh-nghiep',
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
    ten: 'SOUTH – Bất động sản cao cấp',
    luotBanCoSan: 8, // lượt bán có sẵn, cộng thêm lượt bán từ đơn thật
    loai: 'gioi-thieu',
    nganh: 'bat-dong-san',
    mau: 'toi',
    gia: 400000,
    giaGoc: 500000, // giá gốc (có = đang khuyến mãi)
    moTa: 'Website giới thiệu công ty bất động sản cao cấp phong cách sang trọng nền tối: bộ lọc tìm nhà nhiều tiêu chí (thành phố, loại hình, diện tích, phòng ngủ...), danh mục biệt thự và căn hộ bán / cho thuê, xem chi tiết từng bất động sản, lưu yêu thích, đổi giá VND / USD, đội ngũ môi giới, bản tin thị trường và đặt lịch xem nhà.',
    danhGia: { diem: 4.8, luot: 3 }, // sao trung bình, số lượt đánh giá
    ngayTao: '2026-11-08',
    moi: true, // nhãn "Mới"
    boCuc: 'Một trang cuộn dọc nền tối, menu chuyển mục, có hộp chi tiết bất động sản và đặt lịch',
    soTrang: '1 trang, 6 mục (Trang chủ, Tìm kiếm, Danh mục bất động sản, Đội ngũ, Bản tin, Liên hệ) + chi tiết, đã lưu, đặt lịch',
    bienThe: 'Đen, vàng đồng',
    anh: [layAnh('GTSouth')],
    anhToanTrang: { 'may-tinh': '/mau-web/GTSouth/toan-trang/may-tinh.webp' },
    anhTrang: [
      { ten: 'Trang chủ', anh: '/mau-web/GTSouth/anh-trang-tu-dong/01-Trang chủ.webp' },
      { ten: 'Tìm kiếm bất động sản', anh: '/mau-web/GTSouth/anh-trang-tu-dong/02-Tìm kiếm bất động sản.webp' },
      { ten: 'Danh mục bất động sản', anh: '/mau-web/GTSouth/anh-trang-tu-dong/03-Danh mục bất động sản.webp' },
      { ten: 'Đội ngũ môi giới', anh: '/mau-web/GTSouth/anh-trang-tu-dong/04-Đội ngũ môi giới.webp' },
      { ten: 'Bản tin', anh: '/mau-web/GTSouth/anh-trang-tu-dong/05-Bản tin.webp' },
      { ten: 'Đặt lịch xem nhà', anh: '/mau-web/GTSouth/anh-trang-tu-dong/06-Đặt lịch xem nhà.webp' },
    ],
    demo: '/mau-web/GTSouth/ban-build/index.html',
    nguonZip: '/mau-web/GTSouth/nguon.zip',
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
  const ds = apGiaFlash([...mauGoc.map((m) => ({ ...m, tuThuMuc: true, ...sua[m.id] })), ...them].map((m) => ({ ...m, daAn: an.includes(m.id) })));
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
  window.addEventListener('storage', (e) => e.key === KHOA_QUAN_LY_MAU && lamMoiMau());

  // Đang mở trang mà qua 0 giờ thì hết đợt Flash Sale: đổi sang 5 mẫu mới, không cần tải lại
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
