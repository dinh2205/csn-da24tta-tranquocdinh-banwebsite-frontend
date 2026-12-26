import logoGmail from '../../assets/ho-tro/logo-gmail.avif';
import logoZalo from '../../assets/ho-tro/logo-zalo.svg';
import iconHotline from '../../assets/ho-tro/icon-hotline.svg';
import videoBai1 from '../../assets/ho-tro/bai-1-tai-ve-va-mo-website.mp4';
import videoBai2 from '../../assets/ho-tro/bai-2-dang-nhap-quan-tri.mp4';
import videoBai3 from '../../assets/ho-tro/bai-3-che-do-chinh-sua.mp4';
import videoBai4 from '../../assets/ho-tro/bai-4-thay-chu-hinh-anh.mp4';
import videoBai5 from '../../assets/ho-tro/bai-5-sao-luu-chuyen-may.mp4';
import videoBai6 from '../../assets/ho-tro/bai-6-dua-len-mang-vercel.mp4';
import anhNoiDung from '../../assets/ho-tro/ket-qua-noi-dung.avif';
import anhBanner from '../../assets/ho-tro/ket-qua-banner.avif';
import anhLogo from '../../assets/ho-tro/ket-qua-logo.avif';
import anhTenMien from '../../assets/ho-tro/ket-qua-ten-mien.avif';
import anhTinhNang from '../../assets/ho-tro/ket-qua-tinh-nang.avif';
import anhSeo from '../../assets/ho-tro/ket-qua-seo.avif';

export const ICON_HT = {
    dienThoai: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z',
    thu: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM22 6l-10 7L2 6',
    chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12ZM8.5 12h.01M12 12h.01M15.5 12h.01',
    donHang: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 13l2 2 4-4',
    muiTen: 'M5 12h14M13 6l6 6-6 6',
};

export const kenhNhanh = [
    { icon: ICON_HT.dienThoai, logo: iconHotline, logoDay: true, ten: 'Hotline 0989 264 583', moTa: '8:00 – 22:00 mỗi ngày', href: 'tel:0989264583', mau: 'bg-blue-600' },
    { icon: ICON_HT.chat, logo: logoZalo, logoDay: true, ten: 'Zalo 0989 264 583', moTa: 'Phản hồi trong vài phút', href: 'https://zalo.me/0989264583', ngoai: true, mau: 'bg-sky-500' },
    { icon: ICON_HT.thu, logo: logoGmail, ten: 'quocdinhvta@gmail.com', moTa: 'Trả lời trong 24 giờ', href: 'mailto:quocdinhvta@gmail.com', mau: 'bg-cyan-600' },
];

export const videoHuongDan = [
    { ten: 'Tải về & mở website trên máy', thoiLuong: '01:14', moTa: 'Tải file zip ở Lịch sử mua hàng, giải nén, bấm đúp index.html. Nên dùng Chrome hoặc Edge. Không cần cài gì thêm.', video: videoBai1 },
    { ten: 'Đăng nhập quản trị & đổi mật khẩu', thoiLuong: '01:28', moTa: 'Nút "Đăng nhập" trên menu hoặc ở chân trang. Tài khoản admin / admin123. Đổi tên đăng nhập và mật khẩu ngay từ thanh quản trị.', video: videoBai2 },
    { ten: 'Làm quen chế độ chỉnh sửa', thoiLuong: '01:34', moTa: 'Nút Sửa màu cam, ẩn/hiện, ▲▼ đổi thứ tự, ô "+ Thêm". Khung sửa bên trái, xem trước bên phải, Lưu/Hủy. "Xem như khách". Các nút trên thanh quản trị.', video: videoBai3 },
    { ten: 'Thay chữ, hình ảnh & thông tin website', thoiLuong: '02:04', moTa: 'Banner, giới thiệu, sản phẩm / dịch vụ; tải ảnh và canh ảnh; tên thương hiệu, logo, hotline, mạng xã hội, SEO.', video: videoBai4 },
    { ten: 'Sao lưu & chuyển sang máy khác', thoiLuong: '01:21', moTa: 'Nút Sao lưu và Khôi phục. Xóa lịch sử trình duyệt sẽ mất nội dung đã sửa. Bộ nhớ có hạn (khoảng 5MB).', video: videoBai5 },
    { ten: 'Đưa website lên mạng miễn phí với Vercel', thoiLuong: '01:57', moTa: 'Tạo tài khoản Vercel, tải thư mục website lên để có đường link miễn phí cho mọi người xem. Lưu ý: nội dung đã sửa nằm trong trình duyệt của bạn, nên Sao lưu rồi Khôi phục lại trên trang vừa đưa lên.', video: videoBai6 },
];

export const chuDeMeo = [
    { id: 'mau-sac', ten: 'Màu sắc', mau: 'from-fuchsia-500 to-violet-600', icon: 'M12 3a9 9 0 1 0 0 18c1 0 1.5-.8 1.5-1.5 0-.4-.2-.8-.4-1.1-.3-.3-.4-.6-.4-1 0-.8.7-1.4 1.5-1.4H16a5 5 0 0 0 5-5c0-4.4-4-8-9-8ZM7.5 11h.01M10 7.5h.01M14.5 7.5h.01M17 11h.01' },
    { id: 'hinh-anh', ten: 'Hình ảnh', mau: 'from-sky-500 to-blue-600', icon: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM21 15l-5-5L5 20' },
    { id: 'chu-noi-dung', ten: 'Chữ & nội dung', mau: 'from-amber-400 to-orange-500', icon: 'M4 7V5h16v2M9 19h6M12 5v14' },
    { id: 'toc-do', ten: 'Tốc độ web', mau: 'from-emerald-400 to-teal-600', icon: 'M13 2 3 14h9l-1 8 10-12h-9l1-8Z' },
];

export const meoHay = [
    { ten: '7 cách phối màu cơ bản với vòng tròn màu', chuDe: 'mau-sac', ngay: '2026-10-20', thoiLuong: '08:19', moTa: 'Đơn sắc, tương đồng, bổ túc, bộ ba… dùng vòng tròn màu để chọn bảng màu hài hòa cho website.', youtube: 'e-mo4ORKUt8', kenh: 'Hieu On The Go', kenhLink: 'https://www.youtube.com/@HieuOnTheGoBlog', kenhDangKy: '78,5 N' },
    { ten: 'Kiểm tra tốc độ web bằng PageSpeed Insights', chuDe: 'toc-do', ngay: '2026-10-24', thoiLuong: '02:56', moTa: 'Chấm điểm tốc độ website miễn phí của Google, đọc kết quả và biết nên sửa chỗ nào trước.', youtube: 'JwOGnIT9qJc', kenh: 'EZ Marketing', kenhLink: 'https://www.youtube.com/@ezmarketingvn', kenhDangKy: '3,14 N' },
    { ten: 'Top 7 công cụ phối màu online miễn phí', chuDe: 'mau-sac', ngay: '2026-10-28', thoiLuong: '06:56', moTa: 'Các trang tạo bảng màu có sẵn mã màu, chỉ cần chép vào website là dùng được.', youtube: 'pNs5QIXjn0Q', kenh: 'colorME', kenhLink: 'https://www.youtube.com/@hocthietkecungcolorme', kenhDangKy: '13,1 N' },
    { ten: 'Xóa nền ảnh trong 30 giây', chuDe: 'hinh-anh', ngay: '2026-11-01', thoiLuong: '02:25', moTa: 'Tách nền ảnh sản phẩm trên điện thoại hoặc máy tính, xuất ảnh nền trong suốt để đặt lên website.', youtube: 'aJHEf2j9mQw', kenh: 'LÂM THANH THIỆN', kenhLink: 'https://www.youtube.com/@chuyengiadigitalmarketing', kenhDangKy: '26 N' },
    { ten: 'Chọn được font chữ sau 3 phút', chuDe: 'chu-noi-dung', ngay: '2026-11-04', thoiLuong: '03:21', moTa: 'Cách nhanh để chọn font hợp với phong cách thương hiệu, tránh dùng quá nhiều font trên một trang.', youtube: 'zguTXj4XFAQ', kenh: 'Nghé Design', kenhLink: 'https://www.youtube.com/@nghedesign', kenhDangKy: '850' },
    { ten: 'Nén ảnh bằng TinyPNG, nhẹ mà vẫn nét', chuDe: 'toc-do', ngay: '2026-11-07', thoiLuong: '03:34', moTa: 'Giảm dung lượng ảnh miễn phí trước khi đưa lên web để trang tải nhanh hơn mà mắt thường không thấy khác.', youtube: 'wMf7QyU3x_0', kenh: 'Châu Bạch', kenhLink: 'https://www.youtube.com/@chaubnm', kenhDangKy: '772' },
    { ten: 'Làm nét ảnh mờ gấp 4 lần bằng AI', chuDe: 'hinh-anh', ngay: '2026-11-10', thoiLuong: '04:01', moTa: 'Phóng to và làm rõ ảnh chụp điện thoại, ảnh nhỏ bằng công cụ AI miễn phí, không bị vỡ hạt.', youtube: 'Jy_nkUWNUU4', kenh: 'Hưởng', kenhLink: 'https://www.youtube.com/@t.vanhuong', kenhDangKy: '85' },
    { ten: '6 nguyên tắc phối màu trong 3 phút', chuDe: 'mau-sac', ngay: '2026-11-13', thoiLuong: '03:02', moTa: 'Tóm gọn những nguyên tắc phối màu cơ bản nhất để thiết kế nhìn hài hòa, chuyên nghiệp.', youtube: 'Jz0TyHkyrKY', kenh: 'Xuân Hoàng Designer', kenhLink: 'https://www.youtube.com/@xuanhoangdesigner', kenhDangKy: '1,77 N' },
    { ten: 'Mẹo chọn font chữ tiếng Việt cho website', chuDe: 'chu-noi-dung', ngay: '2026-11-15', thoiLuong: '03:22', moTa: 'Font nào hiển thị đủ dấu tiếng Việt, gợi ý font đẹp và dễ đọc cho tiêu đề và nội dung website.', youtube: 'gidPIzJeU_8', kenh: 'Phan Văn Cương Official', kenhLink: 'https://www.youtube.com/@cuongpv', kenhDangKy: '1,61 N' },
];

export const dichVuThem = [
    {
        ten: 'Chỉnh sửa nội dung',
        anh: anhNoiDung,
        moTaAnh: 'Trang web trước và sau khi thay chữ, hình ảnh',
        nhuCau: 'Mua mẫu rồi, chưa biết sửa chữ và ảnh',
        lam: ['Thay chữ và hình ảnh', 'Cập nhật số điện thoại, địa chỉ, email'],
        canGui: ['Nội dung muốn thay', 'Hình ảnh, thông tin liên hệ'],
        moTa: 'Thay chữ, hình ảnh, thông tin liên hệ theo nội dung bạn gửi.',
        gia: '150.000 đ',
        icon: 'M4 20h4L18.5 9.5a2.8 2.8 0 0 0-4-4L4 16v4ZM13.5 6.5l4 4',
    },
    {
        ten: 'Thiết kế banner',
        anh: anhBanner,
        moTaAnh: 'Bốn banner đã thiết kế: Black Friday, 20/11, Flash Sale và tương thích mọi thiết bị',
        nhuCau: 'Trang chủ cần ảnh lớn thu hút khách',
        lam: ['Banner cho trang chủ', 'Ảnh khuyến mãi đúng màu thương hiệu'],
        canGui: ['Logo, màu thương hiệu', 'Nội dung cần đưa lên ảnh'],
        moTa: 'Banner trang chủ, ảnh khuyến mãi đúng màu thương hiệu.',
        gia: '200.000 đ',
        icon: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM3 16l5-5 4 4 3-3 6 6M15.5 9.5h.01',
    },
    {
        ten: 'Thiết kế logo',
        anh: anhLogo,
        moTaAnh: 'Logo Website Design trên áo nhân viên, trang web và danh thiếp',
        nhuCau: 'Chưa có logo riêng cho thương hiệu',
        lam: ['Logo đơn giản, dễ nhận diện', 'Giao file nhiều kích thước'],
        canGui: ['Tên thương hiệu, ngành nghề', 'Màu sắc, kiểu logo bạn thích'],
        moTa: 'Logo đơn giản, dễ nhận diện, giao file nhiều kích thước.',
        gia: '300.000 đ',
        icon: 'M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8-4.3-4.1 5.9-.9L12 3Z',
    },
    {
        ten: 'Đăng ký tên miền & hosting',
        anh: anhTenMien,
        moTaAnh: 'Website có địa chỉ riêng, mở được trên máy tính và điện thoại',
        nhuCau: 'Muốn đưa website lên mạng',
        lam: ['Mua tên miền, cài hosting', 'Đưa website lên mạng'],
        canGui: ['Tên miền bạn muốn đặt', 'Mẫu website cần đưa lên'],
        moTa: 'Mua tên miền, cài hosting, đưa website lên mạng giúp bạn.',
        gia: '250.000 đ',
        icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c2.5 2.4 3.8 5.4 3.8 9s-1.3 6.6-3.8 9c-2.5-2.4-3.8-5.4-3.8-9S9.5 5.4 12 3Z',
    },
    {
        ten: 'Thêm tính năng',
        anh: anhTinhNang,
        moTaAnh: 'Trang liên hệ có form gửi tin nhắn, bản đồ, nút chat Zalo và Messenger',
        nhuCau: 'Muốn khách nhắn tin, để lại thông tin',
        lam: ['Form liên hệ, nút chat Zalo, Messenger', 'Bản đồ hoặc trang mới'],
        canGui: ['Tính năng bạn cần thêm', 'Số Zalo, link Messenger, địa chỉ'],
        moTa: 'Form liên hệ, nút chat Zalo / Messenger, bản đồ, trang mới...',
        gia: '400.000 đ',
        icon: 'M12 5v14M5 12h14',
    },
    {
        ten: 'Tối ưu SEO & tốc độ',
        anh: anhSeo,
        moTaAnh: 'Kết quả tìm kiếm có tiêu đề, mô tả rõ ràng và ảnh nhẹ hơn sau khi tối ưu',
        nhuCau: 'Web mở chậm, khó tìm trên Google',
        lam: ['Nén ảnh để web mở nhanh hơn', 'Khai báo tiêu đề, mô tả cho Google'],
        canGui: ['Địa chỉ website hiện tại', 'Từ khóa khách hay tìm'],
        moTa: 'Nén ảnh, khai báo tiêu đề, mô tả để web nhanh và dễ lên Google.',
        gia: '350.000 đ',
        icon: 'M13 2 3 14h9l-1 8 10-12h-9l1-8Z',
    },
];

export const nhomCauHoi = [
    { id: 'mua-hang', ten: 'Mua hàng & thanh toán' },
    { id: 'su-dung', ten: 'Cài đặt & sử dụng' },
    { id: 'ky-thuat', ten: 'Kỹ thuật & lỗi' },
];

export const cauHoi = [
    { id: 'hoi-thanh-toan', nhom: 'mua-hang', hoi: 'Thanh toán như thế nào?', dap: 'Thêm mẫu vào giỏ hàng, đăng nhập rồi bấm thanh toán. Web hiện mã QR đã điền sẵn số tiền và nội dung chuyển khoản, bạn quét bằng app ngân hàng, ZaloPay hoặc MoMo. Tiền về là đơn tự chuyển sang "Đã thanh toán", thường chỉ mất vài giây.' },
    { id: 'hoi-cho-xac-nhan', nhom: 'mua-hang', hoi: 'Đã chuyển khoản mà đơn vẫn báo "Chờ xác nhận thanh toán"?', dap: 'Thường do tiền chưa về kịp. Web sẽ tự kiểm tra lại, hoặc đội ngũ đối chiếu và xác nhận giúp bạn. Nếu chờ quá lâu, gọi hotline 0989 264 583 kèm mã đơn (dạng DH + 6 ký tự).' },
    { id: 'hoi-nhan-file', nhom: 'mua-hang', hoi: 'Mua mẫu xong thì nhận file ở đâu?', dap: 'Khi đơn đã thanh toán, vào Tài khoản → Lịch sử mua hàng và bấm "Tải xuống" ở mẫu đã mua. Bạn nhận 1 file .zip chứa toàn bộ mã nguồn website. Có thể tải lại bất cứ lúc nào.' },
    { id: 'hoi-ban-quyen', nhom: 'mua-hang', hoi: 'Mua mẫu rồi tôi được dùng như thế nào?', dap: 'Mỗi tài khoản mua một mẫu một lần, sau đó dùng lâu dài. Bạn được sửa thoải mái và đưa lên mạng làm website của mình. Không được bán lại hay chia sẻ mã nguồn cho người khác.' },
    { id: 'hoi-bao-mat', nhom: 'mua-hang', hoi: 'Thông tin cá nhân của tôi được bảo mật thế nào?', dap: 'Thông tin tài khoản và đơn hàng chỉ dùng để giao mẫu và hỗ trợ bạn, không chia sẻ cho bên thứ ba. Bạn có thể sửa thông tin hoặc đổi mật khẩu bất cứ lúc nào ở Tài khoản → Thông tin cá nhân.' },
    { id: 'hoi-dieu-khoan', nhom: 'mua-hang', hoi: 'Điều khoản sử dụng mẫu gồm những gì?', dap: 'Bạn được tự do chỉnh sửa và dùng mẫu cho website của mình. Không được bán lại, chia sẻ mã nguồn hay đăng lại mẫu dưới dạng mẫu website.' },
    { id: 'hoi-hoan-tien', nhom: 'mua-hang', hoi: 'Tôi có được hoàn tiền không?', dap: 'Nếu mẫu có lỗi sẵn mà đội ngũ không sửa được trong 7 ngày kể từ lúc mua, bạn được hoàn tiền 100%. Liên hệ hotline hoặc email kèm mã đơn để được xử lý.' },
    { id: 'hoi-khong-biet-code', nhom: 'su-dung', hoi: 'Tôi không biết lập trình, có tự dùng được không?', dap: 'Mẫu là mã nguồn React, nên cần biết lập trình web cơ bản để tự sửa. Nếu không rành, bạn đặt dịch vụ "Chỉnh sửa nội dung" ở trang này, đội ngũ sẽ thay chữ, hình ảnh, thông tin giúp bạn.' },
    { id: 'hoi-chay-thu', nhom: 'su-dung', hoi: 'Tải về rồi làm sao mở website trên máy?', dap: 'Giải nén file .zip, cài Node.js, mở thư mục bằng Terminal rồi chạy "npm install" và "npm run dev". Website sẽ mở ở trình duyệt để bạn xem và sửa.' },
    { id: 'hoi-ten-mien', nhom: 'su-dung', hoi: 'Làm sao đưa website lên mạng?', dap: 'Cách đơn giản nhất là tải thư mục mẫu lên Vercel hoặc Netlify (miễn phí) để có đường link. Muốn dùng tên miền riêng, bạn mua tên miền rồi gắn vào, hoặc đặt dịch vụ "Đăng ký tên miền & hosting" để đội ngũ làm giúp.' },
    { id: 'hoi-doi-mau', nhom: 'su-dung', hoi: 'Có thể đổi màu chủ đạo và font chữ không?', dap: 'Có, vì bạn nhận đầy đủ mã nguồn. Màu và font thường nằm trong file src/index.css hoặc các file giao diện của mẫu. Nếu không rành, bạn đặt dịch vụ "Chỉnh sửa nội dung" để đội ngũ đổi giúp.' },
    { id: 'hoi-trang-trang', nhom: 'ky-thuat', hoi: 'Website bị trắng trang sau khi tải lên hosting?', dap: 'Thường do đường dẫn gốc chưa đúng. Kiểm tra mục base trong vite.config và cấu hình chuyển mọi đường dẫn về index.html trên hosting.' },
    { id: 'hoi-anh-cham', nhom: 'ky-thuat', hoi: 'Hình ảnh tải chậm, phải làm sao?', dap: 'Đổi ảnh sang định dạng WebP và giảm kích thước về đúng khung hiển thị. Bạn cũng có thể đặt dịch vụ "Tối ưu SEO & tốc độ" để đội ngũ làm giúp.' },
    { id: 'hoi-gap-loi', nhom: 'ky-thuat', hoi: 'Gặp lỗi không có trong hướng dẫn thì liên hệ ai?', dap: 'Gửi email kèm ảnh chụp lỗi tới quocdinhvta@gmail.com hoặc gọi 0989 264 583. Lỗi có sẵn trong mẫu được sửa miễn phí.' },
];
