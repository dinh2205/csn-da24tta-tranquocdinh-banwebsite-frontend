import { useEffect, useRef } from 'react';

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
