import { useEffect } from 'react';

// Hiệu ứng "hiện dần khi cuộn" (scroll reveal): phần tử có thuộc tính data-hien bắt đầu mờ + lệch xuống,
// cuộn tới đâu thì trượt lên và rõ dần tới đó. CSS ở index.css (mục [data-hien]).
// Tối ưu để không lag:
//  - 1 IntersectionObserver cho cả trang (không nghe sự kiện scroll, không tính toán mỗi khung hình)
//  - chỉ đổi opacity + transform (card đồ họa xử lý, không làm trình duyệt tính lại bố cục)
//  - hiện xong thì bỏ theo dõi luôn, cuộn lên xuống không chạy lại
//  - máy bật "giảm chuyển động" hoặc trình duyệt cũ: hiện ngay, không hiệu ứng
// Dùng: gọi useHienKhiCuon() ở trang, gắn data-hien (hoặc data-hien="trai" / "phai" / "to") vào phần tử,
// style={{ '--tre': '120ms' }} để lệch nhịp các phần tử cạnh nhau
export function useHienKhiCuon(phuThuoc = []) {
    useEffect(() => {
        const ds = [...document.querySelectorAll('[data-hien]:not(.da-hien)')];
        if (!ds.length) return undefined;
        const giamChuyenDong = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (giamChuyenDong || !('IntersectionObserver' in window)) {
            ds.forEach((el) => el.classList.add('da-hien'));
            return undefined;
        }
        const theoDoi = new IntersectionObserver(
            (cacMuc) => {
                for (const m of cacMuc) {
                    if (!m.isIntersecting) continue;
                    m.target.classList.add('da-hien');
                    theoDoi.unobserve(m.target);
                }
            },
            // Hiện khi phần tử vào màn hình khoảng 10%, chừa 60px đáy để không hiện quá sớm
            { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
        );
        ds.forEach((el) => theoDoi.observe(el));
        return () => theoDoi.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, phuThuoc);
}
