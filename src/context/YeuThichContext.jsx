import { createContext, useContext, useState } from 'react';
import mauWeb from '../data/mau/mauWeb';
import { doc, ghi } from '../utils/luuTru';
import { useTaiKhoan } from './TaiKhoanContext';

const KHOA = 'wd_yeu_thich';

const YeuThichContext = createContext(null);

export function YeuThichProvider({ children }) {
    const { user } = useTaiKhoan();
    const [theoEmail, setTheoEmail] = useState(() => doc(KHOA, {}));

    const dsId = user ? (theoEmail[user.email] ?? []) : [];
    const dsYeuThich = [...dsId].reverse().map((id) => mauWeb.find((m) => m.id === id)).filter(Boolean);

    const laYeuThich = (id) => dsId.includes(id);

    const batTatYeuThich = (id) => {
        if (!user) return;
        const moi = { ...theoEmail, [user.email]: laYeuThich(id) ? dsId.filter((x) => x !== id) : [...dsId, id] };
        setTheoEmail(moi);
        ghi(KHOA, moi);
    };

    return <YeuThichContext.Provider value={{ dsYeuThich, laYeuThich, batTatYeuThich }}>{children}</YeuThichContext.Provider>;
}

export const useYeuThich = () => useContext(YeuThichContext);
