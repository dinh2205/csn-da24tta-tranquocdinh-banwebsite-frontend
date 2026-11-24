import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// Đổi trang thì cuộn lên đầu; link có #id thì cuộn tới khung đó.
// Trang tải chậm (lazy) nên khung #id có thể chưa có ngay: thử lại mỗi 100ms tối đa 3 giây;
// tìm thấy thì cuộn, rồi cuộn lại vài lần trong ~1,5 giây vì ảnh phía trên tải xong làm khung bị đẩy xuống.
// Vẫn ở trang cũ mà chỉ mất #... (vd bộ lọc đổi ?loai= làm rơi #khu-loc) thì đứng yên, không kéo lên đầu
function CuonTrang() {
  const { pathname, hash } = useLocation();
  const trangTruoc = useRef(null);

  useEffect(() => {
    const doiTrang = trangTruoc.current !== pathname;
    trangTruoc.current = pathname;

    if (!hash) {
      if (doiTrang) window.scrollTo(0, 0);
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    const hen = [];
    let lan = 0;
    let daThay = false;
    const thu = setInterval(() => {
      const khung = document.getElementById(id);
      lan += 1;
      if (khung) {
        clearInterval(thu);
        daThay = true;
        khung.scrollIntoView();
        // Cuộn lại sau khi ảnh / nội dung phía trên tải xong
        [300, 800, 1500].forEach((ms) => hen.push(setTimeout(() => document.getElementById(id)?.scrollIntoView(), ms)));
      } else if (lan >= 30) {
        clearInterval(thu);
        if (doiTrang && !daThay) window.scrollTo(0, 0);
      }
    }, 100);
    // Người dùng tự cuộn thì thôi không kéo lại nữa
    const huy = () => hen.forEach(clearTimeout);
    window.addEventListener('wheel', huy, { once: true, passive: true });
    window.addEventListener('touchmove', huy, { once: true, passive: true });
    return () => {
      clearInterval(thu);
      huy();
      window.removeEventListener('wheel', huy);
      window.removeEventListener('touchmove', huy);
    };
  }, [pathname, hash]);

  return null;
}

export default CuonTrang;
