export const loaiList = [
  { id: 'landing-page', ten: 'Landing page' },
  { id: 'gioi-thieu', ten: 'Website giới thiệu' },
  { id: 'ban-hang', ten: 'Website bán hàng' },
  { id: 'tin-tuc', ten: 'Tin tức' },
  { id: 'portfolio', ten: 'Portfolio' },
  { id: 'admin-dashboard', ten: 'Admin dashboard' },
];

// Lĩnh vực (trường nganh): tên 1 chủ đề đứng trước, tên ghép "A – B" đứng sau, Khác luôn cuối
// Lĩnh vực cũ đã gộp / đổi tên: xem DOI_NGANH_CU bên dưới
export const nganhList = [
  { id: 'giao-duc', ten: 'Giáo dục' },
  { id: 'y-te', ten: 'Y tế' },
  { id: 'thoi-trang', ten: 'Thời trang' },
  { id: 'lam-dep', ten: 'Làm đẹp' },
  { id: 'noi-that', ten: 'Nội thất' },
  { id: 'xay-dung', ten: 'Xây dựng' },
  { id: 'am-thuc', ten: 'Ẩm thực' },
  { id: 'cong-nghe', ten: 'Công nghệ – Điện tử' },
  { id: 'du-lich', ten: 'Du lịch – Văn hóa' },
  // Mẫu không thuộc lĩnh vực nào ở trên (portfolio, báo điện tử...), luôn để cuối
  { id: 'khac', ten: 'Khác' },
];

// Mã lĩnh vực cũ (dữ liệu quản trị đã lưu trên trình duyệt) → mã mới.
// Nhà hàng (nha-hang), Thực phẩm (thuc-pham), Nước giải khát (do-uong) gộp vào Ẩm thực (am-thuc).
// Ô tô – Xe (o-to), Cửa hàng – Bán lẻ (ban-le) đã bỏ: mẫu của các lĩnh vực này chuyển sang Khác
export const DOI_NGANH_CU = { 'thuc-pham': 'am-thuc', 'nha-hang': 'am-thuc', 'do-uong': 'am-thuc', 'o-to': 'khac', 'ban-le': 'khac', 'spa-my-pham': 'lam-dep', 'doanh-nghiep': 'khac', 'truyen-thong': 'khac', 'ca-nhan': 'khac' };

// Màu chủ đạo (trường mau)
export const mauList = [
  { id: 'xanh-duong', ten: 'Xanh dương', swatch: 'bg-blue-600' },
  { id: 'xanh-dam', ten: 'Xanh đậm', swatch: 'bg-blue-900' },
  { id: 'do', ten: 'Đỏ', swatch: 'bg-red-600' },
  { id: 'cam', ten: 'Cam', swatch: 'bg-orange-500' },
  { id: 'nau', ten: 'Nâu', swatch: 'bg-amber-800' },
  { id: 'vang', ten: 'Vàng', swatch: 'bg-yellow-400' },
  { id: 'xanh-la', ten: 'Xanh lá', swatch: 'bg-emerald-600' },
  { id: 'xanh-ngoc', ten: 'Xanh ngọc', swatch: 'bg-teal-600' },
  { id: 'hong', ten: 'Hồng', swatch: 'bg-pink-500' },
  { id: 'tim', ten: 'Tím', swatch: 'bg-violet-600' },
  { id: 'toi', ten: 'Tối', swatch: 'bg-slate-900' },
];

// Giá cao nhất của thanh "Khoảng giá"
export const GIA_TOI_DA = 2000000;

export const sapXepList = [
  // Chỉ hiện khi có từ khóa
  { id: 'phu-hop', ten: 'Phù hợp nhất' },
  { id: 'moi-nhat', ten: 'Mới nhất' },
  { id: 'ban-chay', ten: 'Bán chạy' },
  { id: 'gia-tang', ten: 'Giá thấp đến cao' },
  { id: 'gia-giam', ten: 'Giá cao đến thấp' },
];
