import { useEffect, useRef } from 'react';

// Gọi capNhat mỗi khi dữ liệu 1 khóa lưu trữ đổi, KHÔNG cần tải lại trang:
//   - suKien: sự kiện tự phát trong cùng tab (vd khung chat vừa gửi tin)
//   - 'storage': tab khác ghi vào cùng khóa (vd khách nhắn ở tab này, admin mở ở tab kia)
export function useDongBo(khoa, suKien, capNhat) {
    const hamMoiNhat = useRef(capNhat);
    hamMoiNhat.current = capNhat;
    useEffect(() => {
        const goi = () => hamMoiNhat.current();
        const doiTab = (e) => e.key === khoa && goi();
        window.addEventListener(suKien, goi);
        window.addEventListener('storage', doiTab);
        return () => {
            window.removeEventListener(suKien, goi);
            window.removeEventListener('storage', doiTab);
        };
    }, [khoa, suKien]);
}
