# Website bán mẫu website – Frontend

Đồ án **Cơ sở ngành** – Lớp **DA24TTA**

Website giới thiệu và bán các mẫu website dựng sẵn (landing page, website giới thiệu, website bán hàng, tin tức, portfolio, admin dashboard). Người dùng có thể xem mẫu theo danh mục, tìm kiếm mẫu phù hợp và đặt mua mẫu.

Trọng tâm của đồ án là phần **giao diện (frontend)**. Dữ liệu mẫu website được khai báo sẵn trong mã nguồn, dữ liệu phát sinh khi sử dụng (tài khoản, giỏ hàng, yêu thích...) được lưu trên trình duyệt bằng **localStorage**. Phần máy chủ chỉ gồm vài API nhỏ trên Vercel để lưu đơn hàng, tự xác nhận thanh toán và gửi email.

**Bản chạy thật:** https://csn-da24tta-tranquocdinh-banwebsite.vercel.app

## Thông tin sinh viên

| | |
|---|---|
| Họ và tên | Trần Quốc Đỉnh|
| MSSV | 110124033 |
| Lớp | DA24TTA |
| Email | 110124033@st.tvu.edu.vn |
| Điện thoại | [Điền số điện thoại] |
| GitHub | dinh2205 (https://github.com/dinh2205) |

**Giảng viên hướng dẫn:** ThS. Phạm Minh Đương

## Tài liệu đồ án

| Tài liệu | Đường dẫn |
|---|---|
| Quyển báo cáo | [Word](thesis/doc/csntranquocdinh.docx) · [PDF](thesis/pdf/csntranquocdinh.pdf) |
| Slide báo cáo | [PowerPoint](thesis/abs/csntranquocdinh.pptx) |
| Poster | [PDF](thesis/pdf/postercsntranquocdinh.pdf) |
| Tài liệu tham khảo | [Danh sách](thesis/refs/tai-lieu-tham-khao.md) |
| Báo cáo tiến độ | [progress-report](progress-report/) |
| Cài đặt, sơ đồ triển khai, tài khoản thử | [setup](setup/README.md) |
| Phần mềm sử dụng | [soft](soft/README.md) |

## Công nghệ sử dụng

- [React 19](https://react.dev/): xây dựng giao diện theo component
- [Vite](https://vite.dev/): công cụ chạy và build dự án
- [React Router](https://reactrouter.com/): điều hướng giữa các trang
- [Tailwind CSS v4](https://tailwindcss.com/): định dạng giao diện, responsive cho điện thoại và máy tính
- localStorage / sessionStorage: lưu dữ liệu trên trình duyệt thay cho cơ sở dữ liệu
- Google Identity Services: đăng nhập bằng tài khoản Google
- VietQR, SePay: tạo mã chuyển khoản và báo tiền vào
- Upstash Redis: lưu đơn hàng
- Vercel: đưa website lên mạng, chạy các API trong thư mục `api`
- JavaScript / TypeScript

## Tiến độ

Cập nhật ngày 27/12/2026.

Đã hoàn thành:

- [x] Bố cục chung: menu đầu trang (có bản điện thoại), chân trang, dải thông báo chạy chữ, nút lên đầu trang
- [x] Trang chủ: banner tự chuyển, danh mục, mẫu nổi bật, mẫu bán chạy, bộ sưu tập mới, khuyến mãi, Flash Sale
- [x] Tìm kiếm mẫu kèm gợi ý, dùng được ở mọi trang
- [x] Danh sách mẫu: lọc theo lĩnh vực, danh mục, màu sắc, khoảng giá; sắp xếp; phân trang
- [x] Chi tiết mẫu: ảnh từng trang, mô tả, đánh giá khách hàng, mẫu liên quan, xem demo
- [x] Flash Sale: mỗi ngày 5 mẫu, hết ngày tự đổi mẫu khác, mẫu không còn trong đợt trở về giá gốc
- [x] Giỏ hàng, mã giảm giá, thanh toán VietQR tự xác nhận khi tiền vào
- [x] Đăng ký, đăng nhập có mã xác thực (captcha), đăng nhập bằng Google thật
- [x] Tài khoản: tổng quan, thông tin cá nhân, đơn hàng, đánh giá đơn, yêu thích, mẫu đã mua, điểm thưởng
- [x] Trang Giới thiệu
- [x] Trang Hỗ trợ: dịch vụ, câu hỏi thường gặp, form báo lỗi / khó khăn, thông tin liên hệ
- [x] Trang quản trị: tổng quan, quản lý mẫu, đơn hàng, khách hàng, khuyến mãi, yêu cầu dịch vụ, tin nhắn hỗ trợ
- [x] Tối ưu dung lượng ảnh banner

Còn lại:

- [ ] Google: bấm **Publish app** nếu chưa bấm (xem bước 5 ở mục [Đăng nhập Google](#đăng-nhập-google))
- [ ] Đưa phiếu hỗ trợ lên máy chủ (hiện quản trị viên chỉ thấy phiếu gửi từ cùng trình duyệt)
- [ ] Chức năng Quên mật khẩu
- [ ] Bố trí lại thông tin đơn hàng ở trang Hỗ trợ

Giới hạn vì chưa có backend và cơ sở dữ liệu đầy đủ:

- Tài khoản chỉ nằm trên trình duyệt đang dùng. Đổi máy, đổi trình duyệt hoặc đổi địa chỉ web (`localhost` khác Vercel) sẽ là danh sách khác.
- Mật khẩu lưu thẳng trên trình duyệt, kết quả đăng nhập Google không được kiểm tra lại ở máy chủ. Web bán thật phải có backend làm hai việc này.

## Cấu trúc thư mục

```
csn-da24tta-tranquocdinh-banwebsite-frontend/
├── progress-report/          Báo cáo tiến độ
├── setup/                    Hướng dẫn cài đặt, sơ đồ triển khai, tài khoản thử
├── soft/                     Phần mềm, công cụ sử dụng
├── thesis/                   Tài liệu đồ án
│   ├── doc/                  Quyển báo cáo dạng Word
│   ├── pdf/                  Quyển báo cáo và poster dạng PDF
│   ├── html/                 Poster dạng web
│   ├── abs/                  Slide báo cáo
│   └── refs/                 Tài liệu tham khảo
├── public/                   File tĩnh, bản xem thử và file ZIP của các mẫu
├── api/                      API chạy trên Vercel (đơn hàng, thanh toán, email)
├── scripts/                  Tạo dữ liệu mẫu
│
├── src/
│   ├── assets/               Hình ảnh (banner, danh mục, mẫu, giới thiệu, hỗ trợ...)
│   ├── components/
│   │   ├── bieumau/          Ô nhập, captcha, nút Google, khung đăng nhập / đăng ký
│   │   ├── bocuc/            Header, Footer, nút danh mục, dải thông báo, nút lên đầu trang...
│   │   ├── giangsinh/        Hiệu ứng Giáng sinh
│   │   ├── tet/              Hiệu ứng Tết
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
│   │   ├── LienHe/           Liên hệ
│   │   ├── ChinhSach/        Điều khoản, chính sách
│   │   ├── NhanMau/          Nhận mẫu từ liên kết trong email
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

Yêu cầu: đã cài [Node.js](https://nodejs.org/) từ phiên bản 20.19 (hoặc 22.12) trở lên.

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

Tài khoản thử, sơ đồ triển khai và cách đưa lên Vercel xem ở [setup/README.md](setup/README.md).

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

**Trang chủ**

![Trang chủ](thesis/html/anh/trangchu-hotro.jpg)

**Kho mẫu và bộ lọc**

![Kho mẫu và bộ lọc](thesis/html/anh/qt-1.jpg)

**Xem demo trên 3 thiết bị**

![Xem demo trên 3 thiết bị](thesis/html/anh/demo-3tb.jpg)

**Trang quản trị**

![Trang quản trị](thesis/html/anh/quantri.jpg)

## Nguồn ảnh khối "Mẫu web cho mọi ngành nghề"

- Ảnh bìa 10 lĩnh vực: ghép từ ảnh chụp toàn trang của các mẫu trong `public/mau-web`
- Poster trang Liên hệ: [Ha Long Bay, Vietnam3](https://commons.wikimedia.org/wiki/File:Ha_Long_Bay,_Vietnam3.jpg) của Mustang Joe (CC0), đã phủ tông xanh
- Banner Giảm giá website: dựng 3D bằng Blender, bầu trời [Kloofendal 48d Partly Cloudy](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky) của Poly Haven (CC0), chữ [Sigmar](https://fonts.google.com/specimen/Sigmar) (OFL)
