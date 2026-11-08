// Đăng nhập bằng tài khoản Google / Facebook thật: mở cửa sổ của chính Google, Facebook, web không bao giờ thấy mật khẩu.
// Mã ứng dụng đặt trong file .env.local (xem .env.example): VITE_GOOGLE_CLIENT_ID, VITE_FACEBOOK_APP_ID.
// Hai hàm đăng nhập trả về { hoTen, email, anh }; người dùng đóng cửa sổ thì trả về null; lỗi thì ném Error có câu báo tiếng Việt.
// Lưu ý: chưa có backend nên kết quả không được kiểm tra lại ở máy chủ, web chạy thật cần thêm bước đó.
export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '';
export const FACEBOOK_APP_ID = import.meta.env.VITE_FACEBOOK_APP_ID ?? '';

const SDK_GOOGLE = 'https://accounts.google.com/gsi/client';
const SDK_FACEBOOK = 'https://connect.facebook.net/vi_VN/sdk.js';
const PHIEN_BAN_API_FACEBOOK = 'v23.0';

const dangNap = {};

// Nạp script 1 lần; nạp lỗi thì xóa để lần sau thử lại
const napScript = (src) => {
  dangNap[src] ??= new Promise((xong, loi) => {
    const the = document.createElement('script');
    the.src = src;
    the.async = true;
    the.onload = xong;
    the.onerror = () => {
      delete dangNap[src];
      the.remove();
      loi(new Error('Không tải được trang đăng nhập, bạn kiểm tra mạng rồi thử lại.'));
    };
    document.head.appendChild(the);
  });
  return dangNap[src];
};

// Nạp sẵn khi mở trang: bấm nút là mở cửa sổ ngay, tránh trình duyệt chặn cửa sổ bật lên
export const napSanSdk = () => {
  if (GOOGLE_CLIENT_ID) napScript(SDK_GOOGLE).catch(() => {});
  if (FACEBOOK_APP_ID) napScript(SDK_FACEBOOK).catch(() => {});
};

export const dangNhapGoogle = async () => {
  await napScript(SDK_GOOGLE);
  return new Promise((xong, loi) => {
    const baoLoi = () => loi(new Error('Chưa đăng nhập được bằng Google, bạn vui lòng thử lại.'));
    window.google.accounts.oauth2
      .initTokenClient({
        client_id: GOOGLE_CLIENT_ID,
        scope: 'openid email profile',
        callback: async (kq) => {
          if (kq.error) return kq.error === 'access_denied' ? xong(null) : baoLoi();
          try {
            const tl = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: `Bearer ${kq.access_token}` } });
            if (!tl.ok) return baoLoi();
            const u = await tl.json();
            xong({ hoTen: u.name ?? u.email, email: u.email, anh: u.picture ?? '' });
          } catch {
            baoLoi();
          }
        },
        // Đóng cửa sổ giữa chừng thì không báo lỗi
        error_callback: (e) => (e.type === 'popup_closed' ? xong(null) : e.type === 'popup_failed_to_open' ? loi(new Error('Trình duyệt đang chặn cửa sổ đăng nhập, bạn cho phép bật cửa sổ rồi thử lại.')) : baoLoi()),
      })
      .requestAccessToken();
  });
};

let daKhoiTaoFacebook = false;

export const dangNhapFacebook = async () => {
  await napScript(SDK_FACEBOOK);
  if (!daKhoiTaoFacebook) {
    window.FB.init({ appId: FACEBOOK_APP_ID, version: PHIEN_BAN_API_FACEBOOK });
    daKhoiTaoFacebook = true;
  }
  return new Promise((xong, loi) => {
    window.FB.login(
      (kq) => {
        if (!kq.authResponse) return xong(null);
        window.FB.api('/me', { fields: 'name,email,picture.width(200)' }, (u) => {
          if (!u || u.error) return loi(new Error('Chưa lấy được thông tin Facebook, bạn vui lòng thử lại.'));
          if (!u.email) return loi(new Error('Tài khoản Facebook này không chia sẻ email, bạn vui lòng dùng cách đăng nhập khác.'));
          xong({ hoTen: u.name, email: u.email, anh: u.picture?.data?.url ?? '' });
        });
      },
      { scope: 'public_profile,email' },
    );
  });
};
