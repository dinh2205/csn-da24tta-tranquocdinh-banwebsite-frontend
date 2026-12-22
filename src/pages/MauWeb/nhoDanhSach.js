import { useLocation, useNavigationType } from 'react-router-dom';

const KHOA = 'mau-web-danh-sach';

export function docDanhSach() {
    try {
        return JSON.parse(sessionStorage.getItem(KHOA)) ?? {};
    } catch {
        return {};
    }
}

export function luuDanhSach(them) {
    try {
        sessionStorage.setItem(KHOA, JSON.stringify({ ...docDanhSach(), ...them }));
    } catch {
    }
}

export function useLaQuayLai() {
    const kieu = useNavigationType();
    const { state } = useLocation();
    return kieu === 'POP' || state?.quayLai === true;
}
