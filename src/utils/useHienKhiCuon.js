import { useEffect } from 'react';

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
            { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
        );
        ds.forEach((el) => theoDoi.observe(el));
        return () => theoDoi.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, phuThuoc);
}
