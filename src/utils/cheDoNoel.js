import { useEffect, useSyncExternalStore } from 'react';

// CHẾ ĐỘ NOEL CHUNG (công tắc cạnh logo ở đầu trang): bật ở bất kỳ trang nào, nhớ trên máy (localStorage).
// Đang bật: đầu trang tông Giáng Sinh ở mọi trang, trang Mẫu website tự vào chế độ Giáng Sinh, giỏ hàng / thanh toán đổi tông Giáng Sinh.
const KHOA = 'wd_che_do_noel';
const SU_KIEN = 'wd-doi-che-do-noel';

export const cheDoNoel = () => {
    try {
        return localStorage.getItem(KHOA) === '1';
    } catch {
        return false;
    }
};
export const datCheDoNoel = (bat) => {
    try {
        localStorage.setItem(KHOA, bat ? '1' : '0');
    } catch {
        /* bỏ qua */
    }
    window.dispatchEvent(new Event(SU_KIEN));
};
const nghe = (fn) => {
    window.addEventListener(SU_KIEN, fn);
    window.addEventListener('storage', fn);
    return () => {
        window.removeEventListener(SU_KIEN, fn);
        window.removeEventListener('storage', fn);
    };
};
export const useCheDoNoel = () => useSyncExternalStore(nghe, cheDoNoel, () => false);

// Gắn lớp đầu trang Giáng Sinh lên <body> khi trang đang ở Giáng Sinh (bat) hoặc chế độ Noel chung đang bật.
// Rời trang: chỉ gỡ lớp nếu chế độ Noel chung đang tắt
export const useDauGiangSinh = (bat) => {
    const noel = useCheDoNoel();
    useEffect(() => {
        document.body.classList.toggle('dau-giang-sinh', bat || noel);
        return () => {
            if (!cheDoNoel()) document.body.classList.remove('dau-giang-sinh');
        };
    }, [bat, noel]);
};
