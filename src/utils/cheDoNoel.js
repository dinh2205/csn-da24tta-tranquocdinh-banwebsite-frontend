import { useEffect, useSyncExternalStore } from 'react';
import { BAT_TET } from './batTet';

// CHẾ ĐỘ LỄ CHUNG (2 công tắc Noel / Tết cạnh logo ở đầu trang): bật ở bất kỳ trang nào, nhớ trên máy (localStorage).
// Mỗi lúc chỉ 1 chế độ: '' (tắt), 'noel', 'tet'. Bật cái này thì cái kia tự tắt.
// Đang bật: đầu trang đổi tông ở mọi trang, trang Mẫu website tự lọc ưu đãi của lễ đó, giỏ hàng / thanh toán đổi tông theo.
const KHOA = 'wd_che_do_noel'; // '1' = Noel (giá trị cũ, giữ để máy khách đang bật không bị mất), 'tet' = Tết, '0' = tắt
const SU_KIEN = 'wd-doi-che-do-noel';

// Ưu đãi ở trang Mẫu website ⇔ chế độ lễ, và sự kiện khuyến mãi (data/suKienCoSan.js) → ưu đãi
export const LE_CUA_UU_DAI = { giangSinh: 'noel', tet: 'tet' };
export const UU_DAI_CUA_LE = { noel: 'giangSinh', tet: 'tet' };
export const UU_DAI_CUA_SU_KIEN = { 'sk-giang-sinh': 'giangSinh', 'sk-tet': 'tet' };
// Mẫu thuộc sự kiện lễ nào ('' = không)
export const leCuaMau = (mau) => LE_CUA_UU_DAI[UU_DAI_CUA_SU_KIEN[mau?.suKienTuTao?.id]] ?? '';

export const cheDoLe = () => {
    try {
        const v = localStorage.getItem(KHOA);
        return v === '1' ? 'noel' : v === 'tet' && BAT_TET ? 'tet' : '';
    } catch {
        return '';
    }
};
export const datCheDoLe = (le) => {
    try {
        localStorage.setItem(KHOA, le === 'noel' ? '1' : le || '0');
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
export const useCheDoLe = () => useSyncExternalStore(nghe, cheDoLe, () => '');

// Gắn lớp đầu trang lễ lên <body>: dau-giang-sinh (khung chung), Tết thêm dau-tet (đổi màu, index.css).
// leTrang: lễ của riêng trang đang mở; không có thì theo chế độ lễ chung. Rời trang: trả về theo chế độ chung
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
