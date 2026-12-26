import { useEffect, useState } from 'react';
import { doc, ghi } from '../luuTru';

export const KHOA_YEU_CAU = 'wd_yeu_cau_dich_vu';

export const ZALO = { so: '0989 264 583', link: 'https://zalo.me/0989264583' };

export const TRANG_THAI = [
    { id: 'dang-xu-ly', ten: 'Đang xử lý', mau: 'bg-amber-100 text-amber-700' },
    { id: 'hoan-thanh', ten: 'Đã hoàn thành', mau: 'bg-emerald-100 text-emerald-700' },
];
export const daXong = (y) => y.trangThai === 'hoan-thanh';
export const layTrangThai = (y) => TRANG_THAI[daXong(y) ? 1 : 0];

export const tinNhanZalo = (y) => `Chào Website Design, mình muốn đặt dịch vụ "${y.dichVu}"${y.tenMau ? ` cho mẫu "${y.tenMau}"` : ''} (mã ${y.ma}). Mình là ${y.hoTen}, SĐT ${y.sdt}.`;

export const SU_KIEN_DOI = 'wd-yeu-cau-doi';

export const daChotGia = (y) => !!y.daChotGia || daXong(y);

export const tienYeuCau = (y) => Number(String(y.giaThoaThuan ?? '').replace(/\D/g, '')) || 0;
export const tinhDoanhThuDichVu = (ds) => ({
    daThu: ds.filter(daXong).reduce((t, y) => t + tienYeuCau(y), 0),
    choThu: ds.filter((y) => !daXong(y)).reduce((t, y) => t + tienYeuCau(y), 0),
});

export const docYeuCau = () => {
    const ds = doc(KHOA_YEU_CAU, []);
    return Array.isArray(ds) ? ds : [];
};

const ghiDs = (ds) => {
    const ok = ghi(KHOA_YEU_CAU, ds);
    window.dispatchEvent(new Event(SU_KIEN_DOI));
    return ok;
};

export const themYeuCau = (duLieu) => {
    const ds = docYeuCau();
    const moi = { ma: `DV-${String(ds.length + 1).padStart(4, '0')}`, ngay: new Date().toISOString(), trangThai: 'dang-xu-ly', moiChoAdmin: true, ...duLieu };
    return ghiDs([...ds, moi]) ? moi : null;
};

export const doiYeuCau = (ma, thayDoi) => ghiDs(docYeuCau().map((y) => (y.ma === ma ? { ...y, ...thayDoi } : y)));

export const danhDauDaXem = () => {
    const ds = docYeuCau();
    if (ds.some((y) => y.moiChoAdmin)) ghiDs(ds.map((y) => ({ ...y, moiChoAdmin: false })));
};

export const cuaKhach = (y, email) => !!email && (y.emailTaiKhoan === email || y.email === email);

export const khachDaXem = (email) => {
    const ds = docYeuCau();
    if (ds.some((y) => y.moiChoKhach && cuaKhach(y, email))) ghiDs(ds.map((y) => (cuaKhach(y, email) ? { ...y, moiChoKhach: false } : y)));
};

export function useSoMoi(phia, email) {
    const dem = () => docYeuCau().filter((y) => (phia === 'admin' ? y.moiChoAdmin : y.moiChoKhach && daChotGia(y) && cuaKhach(y, email))).length;
    const [so, setSo] = useState(dem);
    useEffect(() => {
        const capNhat = () => setSo(dem());
        capNhat();
        const doiTab = (e) => e.key === KHOA_YEU_CAU && capNhat();
        window.addEventListener(SU_KIEN_DOI, capNhat);
        window.addEventListener('storage', doiTab);
        return () => {
            window.removeEventListener(SU_KIEN_DOI, capNhat);
            window.removeEventListener('storage', doiTab);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [phia, email]);
    return so;
}
