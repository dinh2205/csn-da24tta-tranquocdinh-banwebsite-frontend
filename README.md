# Website bán mẫu website – Frontend

Đồ án **Cơ sở ngành** – Lớp **DA24TTA**

Website giới thiệu và bán các mẫu website dựng sẵn (landing page, website giới thiệu, website bán hàng, tin tức, portfolio, admin dashboard). Người dùng có thể xem mẫu theo danh mục, tìm kiếm mẫu phù hợp và đặt mua mẫu.

Đồ án chỉ gồm phần **giao diện (frontend)**, không có backend. Dữ liệu mẫu website được khai báo sẵn trong mã nguồn; dữ liệu phát sinh khi sử dụng (tài khoản, giỏ hàng, đơn hàng...) được lưu trên trình duyệt bằng **localStorage**.

**Bản chạy thật:** https://csn-da24tta-tranquocdinh-banwebsite.vercel.app

## Thông tin sinh viên

| | |
|---|---|
| Họ và tên | Trần Quốc Đỉnh|
| MSSV | 110124033 |
| Lớp | DA24TTA |
| Email | 110124033@st.tvu.edu.vn |
| GitHub | dinh2205 (https://github.com/dinh2205) |

**Giảng viên hướng dẫn:** Phạm Minh Đương

## Công nghệ sử dụng

- [React 19](https://react.dev/): xây dựng giao diện theo component
- [Vite](https://vite.dev/): công cụ chạy và build dự án
- [React Router](https://reactrouter.com/): điều hướng giữa các trang
- [Tailwind CSS v4](https://tailwindcss.com/): định dạng giao diện, responsive cho điện thoại và máy tính
- localStorage / sessionStorage: lưu dữ liệu trên trình duyệt thay cho cơ sở dữ liệu
- Google Identity Services: đăng nhập bằng tài khoản Google
- Vercel: đưa website lên mạng
- JavaScript / TypeScript

## Tiến độ

Cập nhật ngày 08/11/2026.

Đã hoàn thành:

- [x] Bố cục chung: menu đầu trang (có bản điện thoại), chân trang, dải thông báo chạy chữ, nút lên đầu trang
- [x] Trang chủ: banner tự chuyển, danh mục, mẫu nổi bật, mẫu bán chạy, bộ sưu tập mới, khuyến mãi, Flash Sale
- [x] Tìm kiếm mẫu kèm gợi ý, dùng được ở mọi trang
- [x] Danh sách mẫu: lọc theo lĩnh vực, danh mục, màu sắc, khoảng giá; sắp xếp; phân trang
- [x] Chi tiết mẫu: ảnh từng trang, mô tả, đánh giá khách hàng, mẫu liên quan, xem demo
- [x] Flash Sale: mỗi ngày 5 mẫu, hết ngày tự đổi mẫu khác, mẫu không còn trong đợt trở về giá gốc
- [x] Giỏ hàng, mã giảm giá, các bước thanh toán (mô phỏng)
- [x] Đăng ký, đăng nhập có mã xác thực (captcha), đăng nhập bằng Google thật
- [x] Tài khoản: tổng quan, thông tin cá nhân, đơn hàng, đánh giá đơn, yêu thích, mẫu đã mua, điểm thưởng
- [x] Trang Giới thiệu
- [x] Trang Hỗ trợ: dịch vụ, câu hỏi thường gặp, form báo lỗi / khó khăn, thông tin liên hệ
- [x] Trang quản trị: tổng quan, quản lý mẫu, đơn hàng, khách hàng
- [x] Tối ưu dung lượng ảnh banner

Còn lại:

- [ ] Google: bấm **Publish app** nếu chưa bấm (xem bước 5 ở mục [Đăng nhập Google](#đăng-nhập-google))
- [ ] Trang quản trị xem các phiếu gửi từ form báo lỗi (hiện phiếu chỉ lưu trên trình duyệt người gửi)
- [ ] Chức năng Quên mật khẩu
- [ ] Bố trí lại thông tin đơn hàng ở trang Hỗ trợ
- [ ] Chèn ảnh chụp màn hình vào mục Hình ảnh giao diện

Giới hạn vì chưa có backend:

- Tài khoản và đơn hàng chỉ nằm trên trình duyệt đang dùng. Đổi máy, đổi trình duyệt hoặc đổi địa chỉ web (`localhost` khác Vercel) sẽ là danh sách khác.
- Mật khẩu lưu thẳng trên trình duyệt, kết quả đăng nhập Google không được kiểm tra lại ở máy chủ. Web bán thật phải có backend làm hai việc này.

## Cấu trúc thư mục

```
csn-da24tta-tranquocdinh-banwebsite-frontend/
├── progress-report/          Báo cáo tiến độ
├── setup/                    Hướng dẫn cài đặt
├── soft/                     Phần mềm, công cụ sử dụng
├── theirs/                   Báo cáo đồ án (abs, doc, pdf, refs)
├── public/                   File tĩnh
│
├── src/
│   ├── assets/               Hình ảnh (banner, danh mục, mẫu, giới thiệu, hỗ trợ...)
│   ├── components/
│   │   ├── bieumau/          Ô nhập, captcha, nút Google, khung đăng nhập / đăng ký
│   │   ├── bocuc/            Header, Footer, nút danh mục, dải thông báo, nút lên đầu trang...
│   │   ├── chung/            Icon, ảnh đại diện, hộp xác nhận, phân trang, nút chuyển banner
│   │   ├── quantri/          Bảng và hộp sửa của trang quản trị
│   │   ├── sanpham/          Thẻ mẫu, khung bán chạy, ô tìm kiếm, nút thêm giỏ
│   │   ├── taikhoan/         Chặn trang cần đăng nhập, đăng xuất
│   │   ├── thiepqua/         Thiệp và quà tặng khách
│   │   └── trochuyen/        Khung chat hỗ trợ
│   ├── context/              Tài khoản, giỏ hàng, đơn hàng, yêu thích
│   ├── data/                 Dữ liệu khai báo sẵn
│   │   ├── mau/              Mẫu website, danh mục, chi tiết mẫu, từ khóa tìm kiếm
│   │   ├── khuyenmai/        Mã giảm, quà tặng, sự kiện khuyến mãi
│   │   ├── donhang/          Tính tiền đơn, thanh toán
│   │   ├── quantri/          Thống kê, khách mẫu cho trang quản trị
│   │   ├── noidung/          Chính sách, hỗ trợ, trang chủ, xem demo
│   │   └── mauNut.js         Màu nút dùng chung
│   ├── layout/               Bố cục chung, bố cục tài khoản, bố cục quản trị
│   ├── pages/
│   │   ├── TrangChu/         Trang chủ
│   │   ├── MauWeb/           Danh sách mẫu, bộ lọc, tìm kiếm
│   │   ├── ChiTietMau/       Chi tiết mẫu
│   │   ├── XemDemo/          Xem demo mẫu
│   │   ├── GioHang/          Giỏ hàng và thanh toán
│   │   ├── DonHang/          Đơn hàng của khách
│   │   ├── TaiKhoan/         Trang tài khoản
│   │   ├── DangNhap/         Đăng nhập
│   │   ├── DangKy/           Đăng ký
│   │   ├── GioiThieu/        Giới thiệu
│   │   ├── HoTro/            Hỗ trợ và form báo lỗi
│   │   └── QuanTri/          Trang quản trị
│   ├── utils/
│   │   ├── amthanh/          Nhạc Giáng sinh, nhạc nền, âm thanh mở quà
│   │   ├── ngayle/           Bật / tắt và chế độ Noel, Tết
│   │   ├── khuyenmai/        Flash Sale, nhãn mẫu, chương trình khuyến mãi, voucher điểm
│   │   ├── hotro/            Liên hệ, phiếu hỗ trợ, yêu cầu dịch vụ
│   │   ├── hooks/            Các hook dùng lại (useDongBo, useGiongNoi, useHienKhiCuon)
│   │   ├── hieuung/          Tung giấy màu, giả lập cảm ứng
│   │   ├── dangNhapNgoai.js  Đăng nhập Google
│   │   ├── luuTru.js         Đọc / ghi localStorage
│   │   └── chuyenDoi.js      Định dạng giá tiền...
│   ├── App.tsx               Khai báo đường dẫn các trang
│   ├── main.tsx              Điểm khởi chạy ứng dụng
│   └── index.css             Cấu hình Tailwind CSS và CSS chung
│
├── .env.example              Mẫu file cấu hình mã Google
├── vercel.json               Cấu hình Vercel
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Cài đặt và chạy

Yêu cầu: đã cài [Node.js](https://nodejs.org/) phiên bản 20 trở lên.

```bash
# 1. Tải mã nguồn
git clone https://github.com/dinh2205/csn-da24tta-tranquocdinh-banwebsite-frontend.git
cd csn-da24tta-tranquocdinh-banwebsite-frontend

# 2. Cài thư viện
npm install

# 3. Chạy ở chế độ phát triển
npm run dev
```

Sau đó mở trình duyệt tại địa chỉ hiện trong terminal (mặc định `http://localhost:5173`).

Build bản chính thức:

```bash
npm run build
```

Kết quả nằm trong thư mục `dist/`.

## Đăng nhập Google

Website dùng cửa sổ đăng nhập của chính Google, nên không bao giờ thấy mật khẩu Gmail của người dùng. Nút **Tiếp tục với Google** có ở trang Đăng nhập và Đăng ký.

Thông tin đang dùng:

| | |
|---|---|
| Dự án Google Cloud | `website-design` |
| Tên biến | `VITE_GOOGLE_CLIENT_ID` |
| Client ID | `336229806902-imoqinlts7fpmlobscra5vrchea1mudg.apps.googleusercontent.com` |

> Chỉ dùng **Client ID**. Đừng đưa **Client Secret** hay mật khẩu Gmail cho ai, cũng đừng đặt Client Secret vào biến có chữ `VITE_`, vì mọi biến `VITE_` đều lộ ra trên web.

### Bước 1: Tạo mã trên Google Cloud

Đã làm xong, chỉ cần làm lại khi đổi dự án.

1. Vào https://console.cloud.google.com, tạo hoặc chọn dự án.
2. Vào **Google Auth Platform**, điền tên ứng dụng và email hỗ trợ, chọn đối tượng **External**.
3. Vào **Audience**, thêm Gmail cần thử vào **Test users**.
4. Vào **Clients → Create client**, chọn loại **Web application**.
5. Ở **Authorized JavaScript origins**, thêm đúng 2 địa chỉ, không có dấu `/` hay đường dẫn phía sau:
   - `http://localhost:5173`
   - `https://csn-da24tta-tranquocdinh-banwebsite.vercel.app`
6. Bấm **Create**, sao chép **Client ID**.

### Bước 2: Chạy trên máy

Tạo file `.env.local` ở thư mục gốc dự án, có nội dung sau, rồi tắt và chạy lại `npm run dev`. File này không được đưa lên GitHub, nên tải dự án về máy mới phải tạo lại.

```
VITE_GOOGLE_CLIENT_ID=336229806902-imoqinlts7fpmlobscra5vrchea1mudg.apps.googleusercontent.com
```

### Bước 3: Khai báo trên Vercel

Vào dự án trên Vercel → **Settings → Environment Variables**, thêm biến `VITE_GOOGLE_CLIENT_ID` với giá trị là Client ID, chọn **Production**, bấm **Save**.

### Bước 4: Redeploy

Vercel chỉ đưa mã vào lúc build, nên **thêm hoặc đổi biến xong phải build lại**: **Deployments** → **⋯** ở cuối dòng trên cùng → **Redeploy** → đợi **Ready**. Những lần push code sau không cần làm lại bước này.

### Bước 5: Mở cho mọi người

Vào Google Cloud → **Audience → Publish app**. Chưa bấm thì chỉ các Gmail trong **Test users** mới đăng nhập được.

### Khi gặp lỗi

| Hiện tượng | Nguyên nhân | Cách xử lý |
|---|---|---|
| Web báo "chưa được cấu hình mã ứng dụng" | Bản build chưa có mã | Trên máy: kiểm tra `.env.local` rồi chạy lại. Trên Vercel: làm bước 3 và 4 |
| Google báo `origin_mismatch` | Địa chỉ web chưa khai báo | Thêm đúng địa chỉ đang mở ở bước 1.5, đợi vài phút rồi thử lại |
| Google báo `access_denied` hoặc chặn truy cập | Gmail chưa có trong Test users | Thêm Gmail đó hoặc làm bước 5 |
| Web báo trình duyệt chặn cửa sổ | Trình duyệt chặn cửa sổ bật lên | Cho phép bật cửa sổ với trang này |

Địa chỉ Vercel có mã ngẫu nhiên (bản xem trước của từng lần deploy) sẽ báo `origin_mismatch`, hãy thử ở địa chỉ chính.

### Cách hoạt động

- Đăng nhập Google lần đầu sẽ tạo tài khoản mới với tên, email, ảnh từ Google (Google không cung cấp số điện thoại).
- Email đã có tài khoản thì vào đúng tài khoản đó và giữ nguyên thông tin cũ, kể cả khi chưa có ảnh.
- Tài khoản quản trị chỉ đăng nhập bằng mật khẩu.
- Đóng tab là phải đăng nhập Google lại.
- Mã nguồn liên quan: `src/utils/dangNhapNgoai.js`, `src/components/bieumau/NutGoogle.jsx`, hàm `dangNhapMangXaHoi` trong `src/context/TaiKhoanContext.jsx`.

## Hình ảnh giao diện

[Chèn ảnh chụp màn hình trang chủ, danh mục, mẫu nổi bật...]

## Nguồn ảnh khối "Mẫu web cho mọi ngành nghề"

- Du lịch: [Ha Long Bay, Vietnam3](https://commons.wikimedia.org/wiki/File:Ha_Long_Bay,_Vietnam3.jpg) của Mustang Joe (CC0), ghép với [ảnh máy bay Vietnam Airlines](https://commons.wikimedia.org/wiki/File:191A0408.jpg) của Chu Gia Minh ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), đã cắt nền và ghép lại
- Poster trang Liên hệ: cùng ảnh vịnh Hạ Long ở trên của Mustang Joe (CC0), đã phủ tông xanh
- Banner Siêu giảm giá: [Blue Sky White Clouds 17](https://commons.wikimedia.org/wiki/File:BlueSkyWhiteClouds17.jpg) (CC0), đã tách mây và phối lại màu
- Thời trang: [Unsplash](https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5) (Unsplash License)
- Lĩnh vực khác (máy ảnh): [Unsplash](https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f) (Unsplash License)
- Xây dựng, Ẩm thực: StockSnap (CC0) - [Construction Zone](https://stocksnap.io/photo/construction-zone-6EAB6C3900), [Fresh Rolls](https://stocksnap.io/photo/fresh-rolls-YJIGVWFX9L)
