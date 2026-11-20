// Từ khóa gợi ý "Tìm nhiều"
export const tuKhoaTimNhieu = ['Landing page', 'Bán hàng', 'Y tế', 'Thời trang', 'Giáo dục'];

// CHỦ ĐỀ LIÊN QUAN (tìm theo ý, không cần đúng chữ): gõ 1 từ thuộc chủ đề nào thì các mẫu thuộc lĩnh vực đó
// + mẫu có tên / mô tả chứa từ cùng chủ đề cũng hiện ra (xếp sau các mẫu khớp đúng chữ).
// nganh: mã lĩnh vực (data/danhmuc.js); tu: các từ / cụm thuộc chủ đề
export const chuDeLienQuan = [
    { nganh: 'giao-duc', tu: ['giáo dục', 'học', 'học tập', 'trường', 'trường học', 'khóa học', 'ielts', 'toeic', 'tiếng anh', 'ngoại ngữ', 'trung tâm', 'đào tạo', 'giáo viên', 'giảng viên', 'học viên', 'học sinh', 'sinh viên', 'lớp', 'lớp học', 'luyện thi', 'thi', 'câu lạc bộ', 'clb', 'đại học', 'mầm non', 'kỹ năng', 'edu', 'thầy cô', 'tri ân', 'văn phòng phẩm', 'sách'] },
    { nganh: 'y-te', tu: ['y tế', 'sức khỏe', 'phòng khám', 'bệnh viện', 'bác sĩ', 'nha khoa', 'khám bệnh', 'thuốc', 'nhà thuốc', 'dược', 'điều trị', 'chăm sóc sức khỏe', 'medical', 'clinic'] },
    { nganh: 'thoi-trang', tu: ['thời trang', 'quần áo', 'áo', 'váy', 'đầm', 'giày', 'túi', 'phụ kiện', 'fashion', 'shop quần áo', 'local brand'] },
    { nganh: 'lam-dep', tu: ['làm đẹp', 'spa', 'mỹ phẩm', 'da', 'chăm sóc da', 'nail', 'tóc', 'salon', 'thẩm mỹ', 'beauty', 'skincare'] },
    { nganh: 'noi-that', tu: ['nội thất', 'sofa', 'bàn', 'ghế', 'giường', 'tủ', 'decor', 'trang trí', 'gỗ', 'nhà cửa', 'phòng khách'] },
    { nganh: 'xay-dung', tu: ['xây dựng', 'công trình', 'thi công', 'kiến trúc', 'vật liệu', 'mái tôn', 'ống nước', 'sơn', 'nhà thầu', 'bất động sản', 'đầu tư'] },
    { nganh: 'am-thuc', tu: ['ẩm thực', 'nhà hàng', 'quán ăn', 'món ăn', 'đồ ăn', 'lẩu', 'cà phê', 'cafe', 'coffee', 'trà sữa', 'đồ uống', 'nước', 'bánh', 'hải sản', 'chay', 'thực phẩm', 'food'] },
    { nganh: 'cong-nghe', tu: ['công nghệ', 'điện tử', 'điện thoại', 'laptop', 'máy tính', 'phụ kiện', 'tech', 'thiết bị', 'camera', 'phần mềm', 'ô tô', 'xe'] },
    { nganh: 'du-lich', tu: ['du lịch', 'tour', 'khách sạn', 'homestay', 'resort', 'nghỉ dưỡng', 'văn hóa', 'di sản', 'travel', 'vé', 'đặt phòng'] },
];

// Từ đồng nghĩa: gõ cụm bên trái thì tìm như cụm bên phải
export const tuDongNghia = {
    'tiếng anh': 'ielts',
    'học tiếng anh': 'ielts',
    'luyện thi': 'ielts',
    'quần áo': 'thời trang',
    'shop quần áo': 'thời trang',
    'shop thời trang': 'thời trang',
    'đồ uống': 'nước',
    'nước uống': 'nước',
    'nước ép': 'nước',
    'bệnh viện': 'phòng khám',
    'khám bệnh': 'phòng khám',
    'cây cảnh': 'cây xanh',
    'báo': 'tin tức',
    'blog': 'tin tức',
    'shop': 'bán hàng',
    'cửa hàng': 'bán hàng',
    'bán online': 'bán hàng',
};
