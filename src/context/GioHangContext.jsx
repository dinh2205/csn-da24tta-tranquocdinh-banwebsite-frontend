import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import mauWeb from '../data/mau/mauWeb';
import { doc, ghi } from '../utils/luuTru';
import { useDonHang } from './DonHangContext';

const KHOA_GIO = 'wd_gio_hang';

const GioHangContext = createContext(null);

export function GioHangProvider({ children }) {
    const { daMua } = useDonHang();
    const [dsId, setDsId] = useState(() => doc(KHOA_GIO, []));
    const [thongBao, setThongBao] = useState(null);
    const baoThongBao = (loai, mau) => setThongBao({ loai, ten: mau.ten, anh: mau.anh?.[0], lan: Date.now() });

    const luuGio = (ds) => {
        setDsId(ds);
        ghi(KHOA_GIO, ds);
    };

    useEffect(() => {
        const trung = dsId.filter((id) => daMua(id));
        if (trung.length === 0) return;
        luuGio(dsId.filter((id) => !daMua(id)));
        const mau = mauWeb.find((m) => m.id === trung[0]);
        if (mau) baoThongBao('bo-da-mua', { ...mau, ten: trung.length > 1 ? `${mau.ten} và ${trung.length - 1} mẫu khác` : mau.ten });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [daMua]);

    const items = dsId.map((id) => mauWeb.find((m) => m.id === id)).filter(Boolean);
    const tamTinh = items.reduce((tong, m) => tong + m.gia, 0);

    const coTrongGio = (id) => dsId.includes(id);

    const themVaoGio = (mau) => {
        const bao = (loai) => baoThongBao(loai, mau);
        if (daMua(mau.id)) return bao('da-mua');
        if (coTrongGio(mau.id)) return bao('da-trong-gio');
        luuGio([...dsId, mau.id]);
        bao('da-them');
    };

    const xoaKhoiGio = (id) => luuGio(dsId.filter((x) => x !== id));
    const xoaNhieu = (ids) => luuGio(dsId.filter((x) => !ids.includes(x)));
    const xoaHet = () => luuGio([]);
    const dongThongBao = useCallback(() => setThongBao(null), []);

    return (
        <GioHangContext.Provider value={{ items, soLuong: items.length, tamTinh, coTrongGio, themVaoGio, xoaKhoiGio, xoaNhieu, xoaHet, thongBao, baoThongBao, dongThongBao }}>
            {children}
        </GioHangContext.Provider>
    );
}

export const useGioHang = () => useContext(GioHangContext);
