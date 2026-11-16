// Dữ liệu trang Hỗ trợ (/ho-tro)
import logoGmail from '../assets/ho-tro/logo-gmail.webp';
import logoZalo from '../assets/ho-tro/logo-zalo.svg';
import iconHotline from '../assets/ho-tro/icon-hotline.svg';
import nenChinhSua from '../assets/ho-tro/nen-chinh-sua-noi-dung.svg';
import nenBanner from '../assets/ho-tro/nen-thiet-ke-banner.svg';
import nenLogo from '../assets/ho-tro/nen-thiet-ke-logo.svg';
import nenTenMien from '../assets/ho-tro/nen-ten-mien-hosting.svg';
import nenTinhNang from '../assets/ho-tro/nen-them-tinh-nang.svg';
import nenSeo from '../assets/ho-tro/nen-toi-uu-seo.svg';

// Icon (đường vẽ SVG 24x24, dùng với components/chung/Icon)
export const ICON_HT = {
    dienThoai: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z',
    thu: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM22 6l-10 7L2 6',
    chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12ZM8.5 12h.01M12 12h.01M15.5 12h.01',
    donHang: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 13l2 2 4-4',
    muiTen: 'M5 12h14M13 6l6 6-6 6',
};

// Kênh liên hệ (bên trái form ở cuối trang). logo: ảnh logo thương hiệu thay cho ô icon màu, logoDay: logo tự có nền nên lấp kín ô
export const kenhNhanh = [
    { icon: ICON_HT.dienThoai, logo: iconHotline, logoDay: true, ten: 'Hotline 0989 264 583', moTa: '8:00 – 22:00 mỗi ngày', href: 'tel:0989264583', mau: 'bg-blue-600' },
    { icon: ICON_HT.chat, logo: logoZalo, logoDay: true, ten: 'Zalo 0989 264 583', moTa: 'Phản hồi trong vài phút', href: 'https://zalo.me/0989264583', ngoai: true, mau: 'bg-sky-500' },
    { icon: ICON_HT.thu, logo: logoGmail, ten: 'quocdinhvta@gmail.com', moTa: 'Trả lời trong 24 giờ', href: 'mailto:quocdinhvta@gmail.com', mau: 'bg-cyan-600' },
];

// Video hướng dẫn đi kèm mọi mẫu đã mua.
// youtube: mã video YouTube (phần sau "v=" trong link, vd 'dQw4w9WgXcQ'); để trống = khung video báo "đang cập nhật"
export const videoHuongDan = [
    { ten: 'Tải về & mở website trên máy', thoiLuong: '02:30', moTa: 'Tải file zip ở Lịch sử mua hàng, giải nén, bấm đúp index.html. Nên dùng Chrome hoặc Edge. Không cần cài gì thêm.', youtube: '' },
    { ten: 'Đăng nhập quản trị & đổi mật khẩu', thoiLuong: '03:00', moTa: 'Nút "Đăng nhập" trên menu hoặc ở chân trang. Tài khoản admin / admin123. Đổi tên đăng nhập và mật khẩu ngay từ thanh quản trị.', youtube: '' },
    { ten: 'Làm quen chế độ chỉnh sửa', thoiLuong: '05:00', moTa: 'Nút Sửa màu cam, ẩn/hiện, ▲▼ đổi thứ tự, ô "+ Thêm". Khung sửa bên trái, xem trước bên phải, Lưu/Hủy. "Xem như khách". Các nút trên thanh quản trị.', youtube: '' },
    { ten: 'Thay chữ, hình ảnh & thông tin phòng khám', thoiLuong: '10:00', moTa: 'Banner, giới thiệu, dịch vụ; bác sĩ, chuyên khoa, khung giờ, cơ sở; tải ảnh và canh ảnh; tên thương hiệu, logo, hotline, mạng xã hội, SEO.', youtube: '' },
    { ten: 'Sao lưu & chuyển sang máy khác', thoiLuong: '04:00', moTa: 'Nút Sao lưu và Khôi phục. Xóa lịch sử trình duyệt sẽ mất nội dung đã sửa. Bộ nhớ có hạn (khoảng 5MB).', youtube: '' },
    { ten: 'Đưa website lên mạng miễn phí với Vercel', thoiLuong: '06:00', moTa: 'Tạo tài khoản Vercel, tải thư mục website lên để có đường link miễn phí cho mọi người xem. Lưu ý: nội dung đã sửa nằm trong trình duyệt của bạn, nên Sao lưu rồi Khôi phục lại trên trang vừa đưa lên.', youtube: '' },
];

// GÓC MẸO HAY: video mẹo thiết kế, xem miễn phí (không cần mua mẫu). Mới nhất tự xếp lên đầu.
// Có video mới thì THÊM 1 DÒNG vào cuối danh sách:
//   ten: tên video · chuDe: 1 trong các id ở chuDeMeo · ngay: ngày đăng 'năm-tháng-ngày' (đăng trong 14 ngày gần nhất hiện nhãn "Mới")
//   thoiLuong: độ dài · moTa: 1-2 câu · youtube: mã video YouTube (phần sau "v=" trong link); để trống = "Video đang cập nhật"
//   kenh: tên kênh YouTube gốc · kenhLink: link kênh · kenhDangKy: số người đăng ký (vd "4,68 N")
//   ảnh kênh: public/kenh-yt/<mã video>.webp (không có thì hiện chữ cái đầu tên kênh)
export const chuDeMeo = [
    { id: 'mau-sac', ten: 'Màu sắc', mau: 'from-fuchsia-500 to-violet-600', icon: 'M12 3a9 9 0 1 0 0 18c1 0 1.5-.8 1.5-1.5 0-.4-.2-.8-.4-1.1-.3-.3-.4-.6-.4-1 0-.8.7-1.4 1.5-1.4H16a5 5 0 0 0 5-5c0-4.4-4-8-9-8ZM7.5 11h.01M10 7.5h.01M14.5 7.5h.01M17 11h.01' },
    { id: 'hinh-anh', ten: 'Hình ảnh', mau: 'from-sky-500 to-blue-600', icon: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM21 15l-5-5L5 20' },
    { id: 'chu-noi-dung', ten: 'Chữ & nội dung', mau: 'from-amber-400 to-orange-500', icon: 'M4 7V5h16v2M9 19h6M12 5v14' },
    { id: 'toc-do', ten: 'Tốc độ web', mau: 'from-emerald-400 to-teal-600', icon: 'M13 2 3 14h9l-1 8 10-12h-9l1-8Z' },
];

export const meoHay = [
    { ten: 'Chọn tone màu hợp với ngành nghề', chuDe: 'mau-sac', ngay: '2026-10-12', thoiLuong: '06:40', moTa: 'Ngành nào hợp màu nào: xanh cho công nghệ, xanh lá cho thực phẩm sạch, hồng pastel cho mỹ phẩm và cách tránh phối màu rối mắt.', youtube: 'nRYOc7GQtnA', kenh: 'Thầy Hộ Fpoly', kenhLink: 'https://www.youtube.com/@ThayHoFpoly', kenhDangKy: '9,12 N' },
    { ten: 'Phối màu theo quy tắc 60 – 30 – 10', chuDe: 'mau-sac', ngay: '2026-10-19', thoiLuong: '05:10', moTa: 'Chia tỉ lệ màu nền, màu phụ và màu nhấn để website nhìn hài hòa, nút bấm nổi bật đúng chỗ.', youtube: 'QpfnhvKhK2w', kenh: 'Paige Brunton Business', kenhLink: 'https://www.youtube.com/@PaigeBrunton', kenhDangKy: '23,9 N' },
    { ten: 'Xóa phông nền ảnh sản phẩm miễn phí', chuDe: 'hinh-anh', ngay: '2026-10-26', thoiLuong: '04:55', moTa: 'Tách nền ảnh chỉ vài giây bằng công cụ miễn phí trên web, xuất ảnh nền trong suốt để đặt lên website.', youtube: 'nnpFd8fSCR4', kenh: 'Phần mềm dạy học online', kenhLink: 'https://www.youtube.com/@Phầnmềmdạyhọconline', kenhDangKy: '344' },
    { ten: 'Cải thiện chất lượng ảnh mờ, ảnh vỡ', chuDe: 'hinh-anh', ngay: '2026-11-02', thoiLuong: '07:20', moTa: 'Làm nét ảnh chụp điện thoại, phóng to ảnh nhỏ mà không vỡ hạt, chỉnh sáng cho ảnh tối.', youtube: 'nJrceG6qC7s', kenh: 'Yohuy Vlog', kenhLink: 'https://www.youtube.com/@YohuyVlog', kenhDangKy: '12,1 N' },
    { ten: 'Chọn font chữ tiếng Việt đẹp, dễ đọc', chuDe: 'chu-noi-dung', ngay: '2026-11-05', thoiLuong: '05:35', moTa: 'Font nào hiển thị đủ dấu tiếng Việt, cách ghép 1 font tiêu đề với 1 font nội dung cho chuyên nghiệp.', youtube: 'IkwXbw-BFj4', kenh: 'Something Good Channel', kenhLink: 'https://www.youtube.com/@SomethingGoodChannel', kenhDangKy: '4,68 N' },
    { ten: 'Nén ảnh nhẹ mà vẫn nét để web tải nhanh', chuDe: 'toc-do', ngay: '2026-11-08', thoiLuong: '04:30', moTa: 'Đổi ảnh sang WebP, giảm kích thước đúng khung hiển thị: ảnh nhẹ hơn tới 80% mà mắt thường không thấy khác.', youtube: 'uvlDg2JiQgs', kenh: 'Phan Văn Cương', kenhLink: 'https://www.youtube.com/@hocwebdilam', kenhDangKy: '1,61 N' },
];

// Dịch vụ làm thêm: khách không tự làm được thì đặt đội ngũ làm giúp. gia: giá khởi điểm
// nen: ảnh nền thẻ (assets/ho-tro/nen-*.svg, cùng màu icon), chuNut: màu chữ nút trắng "Đặt dịch vụ"
export const dichVuThem = [
    {
        ten: 'Chỉnh sửa nội dung',
        moTa: 'Thay chữ, hình ảnh, thông tin liên hệ theo nội dung bạn gửi.',
        gia: '150.000 đ',
        nen: nenChinhSua,
        chuNut: 'text-blue-700',
        icon: 'M4 20h4L18.5 9.5a2.8 2.8 0 0 0-4-4L4 16v4ZM13.5 6.5l4 4',
    },
    {
        ten: 'Thiết kế banner',
        moTa: 'Banner trang chủ, ảnh khuyến mãi đúng màu thương hiệu.',
        gia: '200.000 đ',
        nen: nenBanner,
        chuNut: 'text-violet-700',
        icon: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM3 16l5-5 4 4 3-3 6 6M15.5 9.5h.01',
    },
    {
        ten: 'Thiết kế logo',
        moTa: 'Logo đơn giản, dễ nhận diện, giao file nhiều kích thước.',
        gia: '300.000 đ',
        nen: nenLogo,
        chuNut: 'text-pink-700',
        icon: 'M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8-4.3-4.1 5.9-.9L12 3Z',
    },
    {
        ten: 'Đăng ký tên miền & hosting',
        moTa: 'Mua tên miền, cài hosting, đưa website lên mạng giúp bạn.',
        gia: '250.000 đ',
        nen: nenTenMien,
        chuNut: 'text-cyan-800',
        icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c2.5 2.4 3.8 5.4 3.8 9s-1.3 6.6-3.8 9c-2.5-2.4-3.8-5.4-3.8-9S9.5 5.4 12 3Z',
    },
    {
        ten: 'Thêm tính năng',
        moTa: 'Form liên hệ, nút chat Zalo / Messenger, bản đồ, trang mới...',
        gia: '400.000 đ',
        nen: nenTinhNang,
        chuNut: 'text-emerald-700',
        icon: 'M12 5v14M5 12h14',
    },
    {
        ten: 'Tối ưu SEO & tốc độ',
        moTa: 'Nén ảnh, khai báo tiêu đề, mô tả để web nhanh và dễ lên Google.',
        gia: '350.000 đ',
        nen: nenSeo,
        chuNut: 'text-orange-700',
        icon: 'M13 2 3 14h9l-1 8 10-12h-9l1-8Z',
    },
];

// Câu hỏi thường gặp theo nhóm
export const nhomCauHoi = [
    { id: 'mua-hang', ten: 'Mua hàng & thanh toán' },
    { id: 'su-dung', ten: 'Cài đặt & sử dụng' },
    { id: 'ky-thuat', ten: 'Kỹ thuật & lỗi' },
];

// id: mã để link thẳng tới câu hỏi (vd /ho-tro#hoi-hoan-tien mở sẵn câu đó, dùng ở footer)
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
