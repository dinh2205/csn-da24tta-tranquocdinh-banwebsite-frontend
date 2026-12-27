# Hướng dẫn cài đặt và triển khai

Bản chạy thật: https://csn-da24tta-tranquocdinh-banwebsite.vercel.app

## 1. Sơ đồ triển khai

```mermaid
flowchart LR
    LT[Máy lập trình] -->|git push| GH[GitHub]
    GH -->|Tự động build| VC

    subgraph VC[Vercel]
        FE[Giao diện React]
        API[API serverless, thư mục api]
    end

    KH[Khách hàng] --> FE
    QT[Quản trị viên] --> FE
    FE --> LS[(localStorage của trình duyệt)]
    FE -->|Đăng nhập| GG[Google]
    FE -->|Lấy mã QR| VQ[VietQR]
    FE -->|Gửi và đọc đơn hàng| API
    API --> UP[(Upstash Redis)]
    NH[Ngân hàng] -->|Báo có tiền| SP[SePay]
    SP -->|Gọi webhook| API
    API -->|Gửi email xác nhận| GM[Gmail]
```

## 2. Chạy trên máy

Cần cài trước: [Node.js](https://nodejs.org/) từ 20.19 (hoặc từ 22.12) trở lên và [Git](https://git-scm.com/).

```bash
git clone https://github.com/dinh2205/csn-da24tta-tranquocdinh-banwebsite-frontend.git
cd csn-da24tta-tranquocdinh-banwebsite-frontend
npm install
npm run dev
```

Mở địa chỉ hiện trong terminal, mặc định là `http://localhost:5173`. Không cần cài cơ sở dữ liệu.

Muốn dùng nút đăng nhập Google thì tạo file `.env.local` ở thư mục gốc theo mẫu `.env.example`. Không có file này, các chức năng còn lại vẫn dùng được.

Đóng gói và xem thử bản chính thức:

```bash
npm run build
npm run preview
```

### Khác nhau giữa chạy trên máy và chạy trên Vercel

`npm run dev` chỉ chạy phần giao diện, không chạy các API trong thư mục `api`. Vì vậy khi chạy trên máy:

- Đơn hàng được lưu trên trình duyệt đang dùng.
- Đơn không tự chuyển sang "Đã thanh toán" sau khi chuyển khoản, quản trị viên phải bấm xác nhận.
- Không có email xác nhận.

**Khi chạy thử, đừng chuyển khoản theo mã QR vì đây là tài khoản ngân hàng thật.**

## 3. Tài khoản và dữ liệu thử

| Vai trò | Trang đăng nhập | Tài khoản | Mật khẩu |
|---|---|---|---|
| Quản trị viên | `/admin/dang-nhap` | `adminws` | `admin123` |
| Khách hàng | `/dang-nhap` | `truclam@gmail.com` | `truclam123` |

Tài khoản khách hàng có sẵn các đơn đã thanh toán để xem trang đơn hàng, mẫu đã mua và quà tặng.

Dữ liệu thử nằm ở:

| Vị trí | Nội dung |
|---|---|
| `src/data/mau/mauWeb.js` | 89 mẫu website đang bán |
| `src/data/khuyenmai/` | Mã giảm giá, sự kiện khuyến mãi, đơn có sẵn của khách thử |
| `src/data/quantri/` | Khách hàng và số liệu của trang quản trị |
| `public/mau-web/` | Bản xem thử và file mã nguồn ZIP của các mẫu |
| `scripts/du-lieu-mau-admin/` | 8 file JSON dữ liệu mẫu, tạo bằng `scripts/tao-du-lieu-mau.mjs` |

Muốn đưa dữ liệu về ban đầu: mở công cụ lập trình của trình duyệt (F12), vào **Application → Local Storage**, xóa dữ liệu của trang rồi tải lại.

### Thử quy trình mua hàng trên máy

1. Đăng nhập bằng tài khoản khách hàng, thêm một mẫu vào giỏ. Trong giỏ hàng, tick chọn mẫu rồi bấm **Thanh toán bằng QR**. Khi hiện mã QR, bấm **Để sau** để ghi nhận đơn hàng.
2. Đăng xuất, đăng nhập bằng tài khoản quản trị viên trên cùng trình duyệt.
3. Vào **Đơn hàng**, mở đơn vừa đặt và bấm **Đã nhận tiền**.
4. Đăng nhập lại tài khoản khách hàng, vào **Đơn hàng**, mở đơn và tải mã nguồn.

## 4. Triển khai lên Vercel

1. Vào https://vercel.com, tạo dự án mới và chọn repository này. Vercel tự nhận ra Vite, giữ nguyên các thiết lập build.
2. Tạo kho Upstash Redis trong mục **Storage** và kết nối với dự án.
3. Khai báo các biến ở bảng dưới trong **Settings → Environment Variables**.
4. Bấm **Redeploy** để các biến có hiệu lực. Từ đó mỗi lần push lên nhánh `main`, Vercel tự build lại.

| Biến | Dùng để | Thiếu thì |
|---|---|---|
| `VITE_GOOGLE_CLIENT_ID` | Đăng nhập Google | Nút Google báo chưa được cấu hình |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Kết nối Upstash Redis để lưu đơn hàng | Đơn chỉ lưu trên trình duyệt, không tự xác nhận |
| `SEPAY_API_KEY` | Kiểm tra thông báo tiền vào từ SePay | Từ chối mọi thông báo của SePay |
| `ADMIN_API_KEY` | Quản trị viên xem đơn đặt từ mọi máy | Chỉ thấy đơn trên trình duyệt đang dùng |
| `GMAIL_USER`, `GMAIL_APP_PASSWORD` | Gửi email xác nhận đơn và lời chúc sinh nhật | Không gửi email |
| `CRON_SECRET` | Bảo vệ tác vụ gửi email sinh nhật hằng ngày | Tác vụ không chạy |

Giá trị của các biến này là thông tin bí mật (trừ `VITE_GOOGLE_CLIENT_ID`), chỉ nhập trên Vercel và không đưa lên GitHub.

### Kết nối SePay

Trong trang quản lý SePay, tạo webhook cho giao dịch tiền vào:

- Địa chỉ: `https://<tên miền của bạn>/api/sepay-webhook`
- Kiểu xác thực: API Key, dùng đúng giá trị của `SEPAY_API_KEY`

Các bước tạo mã Google nằm trong mục **Đăng nhập Google** của [README](../README.md#đăng-nhập-google).
