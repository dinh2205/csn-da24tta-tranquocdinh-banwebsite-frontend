import { useEffect, useSyncExternalStore } from 'react';
import { BAT_NOEL, BAT_TET } from './batTet';

const KHOA = 'wd_che_do_noel';
const SU_KIEN = 'wd-doi-che-do-noel';

export const LE_CUA_UU_DAI = { giangSinh: 'noel', tet: 'tet' };
export const UU_DAI_CUA_LE = { noel: 'giangSinh', tet: 'tet' };
export const UU_DAI_CUA_SU_KIEN = { 'sk-giang-sinh': 'giangSinh', 'sk-tet': 'tet' };
export const leCuaMau = (mau) => LE_CUA_UU_DAI[UU_DAI_CUA_SU_KIEN[mau?.suKienTuTao?.id]] ?? '';

export const cheDoLe = () => {
    try {
        const v = localStorage.getItem(KHOA);
        return v === '1' && BAT_NOEL ? 'noel' : v === 'tet' && BAT_TET ? 'tet' : '';
    } catch {
        return '';
    }
};
export const datCheDoLe = (le) => {
    try {
        localStorage.setItem(KHOA, le === 'noel' ? '1' : le || '0');
    } catch {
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
export const useCheDoLe = () => useSyncExternalStore(nghe, cheDoLe, () => '');

const ganLop = (le) => {
    document.body.classList.toggle('dau-giang-sinh', !!le);
    document.body.classList.toggle('dau-tet', le === 'tet');
};
export const useDauLe = (leTrang = '') => {
    const le = useCheDoLe();
    useEffect(() => {
        ganLop(leTrang || le);
        return () => ganLop(cheDoLe());
    }, [leTrang, le]);
};
