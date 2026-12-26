import { useEffect, useState } from 'react';
import { doc, ghi } from '../luuTru';

export const KHOA_PHIEU = 'wd_phieu_ho_tro';

export const TRANG_THAI_PHIEU = [
    { id: 'cho-ho-tro', ten: 'Chờ hỗ trợ', mau: 'bg-amber-100 text-amber-700' },
    { id: 'dang-xu-ly', ten: 'Đang xử lý', mau: 'bg-violet-100 text-violet-700' },
    { id: 'da-tra-loi', ten: 'Đã trả lời', mau: 'bg-sky-100 text-sky-700' },
    { id: 'da-dong', ten: 'Đã giải quyết', mau: 'bg-emerald-100 text-emerald-700' },
];
export const layTrangThaiPhieu = (id) => TRANG_THAI_PHIEU.find((t) => t.id === id) ?? TRANG_THAI_PHIEU[0];

export const SU_KIEN_DOI_PHIEU = 'wd-phieu-doi';

const chuan = (p) => ({ ...p, trangThai: p.trangThai ?? 'cho-ho-tro', traoDoi: p.traoDoi ?? [{ luc: p.ngay, ai: 'khach', noiDung: p.moTa }], moiChoAdmin: p.moiChoAdmin ?? !p.trangThai });

export const khoaKhach = (p) => p.maKhach || p.emailTaiKhoan || p.email || p.ma;

export const timPhieuCuaYeuCau = (y, ds) => {
    const dung = ds.find((p) => (y.tuTinNhan && p.ma === y.tuTinNhan) || p.maYeuCau === y.ma);
    if (dung) return dung;
    const cung = (a, b) => !!a && !!b && String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
    return [...ds].reverse().find((p) =>
        cung(p.emailTaiKhoan, y.emailTaiKhoan) || cung(p.email, y.email) || cung(p.emailTaiKhoan, y.email) || cung(p.email, y.emailTaiKhoan) || cung(p.sdt, y.sdt));
};

const gopTheoKhach = (ds) => {
    const theoKhach = new Map();
    for (const p of ds) {
        const k = khoaKhach(p);
        const cu = theoKhach.get(k);
        if (!cu) {
            theoKhach.set(k, { ...p });
            continue;
        }
        cu.traoDoi = [...cu.traoDoi, ...p.traoDoi].sort((a, b) => a.luc.localeCompare(b.luc));
        cu.trangThai = p.trangThai;
        cu.moiChoAdmin = cu.moiChoAdmin || p.moiChoAdmin;
        cu.moiChoKhach = cu.moiChoKhach || p.moiChoKhach;
        cu.maKhach = cu.maKhach || p.maKhach;
    }
    return [...theoKhach.values()];
};

export const docPhieu = () => {
    const tho = doc(KHOA_PHIEU, []);
    if (!Array.isArray(tho)) return [];
    const ds = tho.map(chuan);
    const gop = gopTheoKhach(ds);
    if (gop.length !== ds.length) ghi(KHOA_PHIEU, gop);
    return gop;
};

const ghiDs = (ds) => {
    const ok = ghi(KHOA_PHIEU, ds);
    window.dispatchEvent(new Event(SU_KIEN_DOI_PHIEU));
    return ok;
};

export const LOI_CHAO_TU_DONG = 'Chào bạn, đội ngũ đã nhận được vấn đề và đang kiểm tra, sẽ phản hồi sớm nhất.';

export const themPhieu = (duLieu) => {
    const ds = docPhieu();
    const ma = `PH${String(ds.length + 1).padStart(3, '0')}`;
    const luc = new Date().toISOString();
    const moi = {
        ma,
        ngay: luc,
        loai: 'Trò chuyện',
        ...duLieu,
        trangThai: 'cho-ho-tro',
        traoDoi: [
            { luc, ai: 'khach', noiDung: duLieu.moTa },
            { luc, ai: 'admin', noiDung: LOI_CHAO_TU_DONG, tuDong: true },
        ],
        moiChoAdmin: true,
        moiChoKhach: false,
    };
    return ghiDs([...ds, moi]) ? ma : null;
};

export const capNhatPhieu = (ma, thayDoi, ai, tinNhan) =>
    ghiDs(
        docPhieu().map((p) => {
            if (p.ma !== ma) return p;
            const moi = { ...p, ...thayDoi };
            if (tinNhan) {
                moi.traoDoi = [...p.traoDoi, { luc: new Date().toISOString(), ai, ...tinNhan }];
                if (ai === 'admin') moi.moiChoKhach = true;
                else moi.moiChoAdmin = true;
            }
            return moi;
        }),
    );

export const thuHoiTin = (ma, chiSo) =>
    ghiDs(docPhieu().map((p) => (p.ma === ma ? { ...p, traoDoi: p.traoDoi.map((t, i) => (i === chiSo ? { ...t, noiDung: '', thuHoi: true } : t)) } : p)));

export const danhDauDaXemPhieu = (dsMa, phia) => {
    const khoa = phia === 'khach' ? 'moiChoKhach' : 'moiChoAdmin';
    const ds = docPhieu();
    if (!ds.some((p) => dsMa.includes(p.ma) && p[khoa])) return;
    ghiDs(ds.map((p) => (dsMa.includes(p.ma) ? { ...p, [khoa]: false } : p)));
};

export const phieuCuaKhach = (p, maKhach) => !!maKhach && (p.maKhach === maKhach || p.emailTaiKhoan === maKhach || p.email === maKhach);

export const layCuocCuaKhach = (maKhach) => docPhieu().find((p) => phieuCuaKhach(p, maKhach)) ?? null;

export const khachNhanTiep = (p, noiDung) => {
    const daDong = p.trangThai === 'da-dong';
    capNhatPhieu(p.ma, { trangThai: 'cho-ho-tro' }, 'khach', { noiDung });
    if (daDong) capNhatPhieu(p.ma, {}, 'admin', { noiDung: LOI_CHAO_TU_DONG, tuDong: true });
    if (daDong) danhDauDaXemPhieu([p.ma], 'khach');
};

export const SU_KIEN_MO_CHAT = 'wd-mo-chat';
export const moChat = (tinSan) => window.dispatchEvent(new CustomEvent(SU_KIEN_MO_CHAT, { detail: typeof tinSan === 'string' ? tinSan : '' }));

export function useSoPhieuMoi(phia, email) {
    const dem = () => docPhieu().filter((p) => (phia === 'khach' ? phieuCuaKhach(p, email) && p.moiChoKhach : p.moiChoAdmin)).length;
    const [so, setSo] = useState(dem);
    useEffect(() => {
        const capNhat = () => setSo(dem());
        capNhat();
        const doiTab = (e) => e.key === KHOA_PHIEU && capNhat();
        window.addEventListener(SU_KIEN_DOI_PHIEU, capNhat);
        window.addEventListener('storage', doiTab);
        return () => {
            window.removeEventListener(SU_KIEN_DOI_PHIEU, capNhat);
            window.removeEventListener('storage', doiTab);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [phia, email]);
    return so;
}

export const chuaTraLoi = (p) => {
    if (p.trangThai === 'da-dong') return false;
    const cuoi = [...(p.traoDoi ?? [])].reverse().find((t) => !t.heThong && !t.tuDong);
    return cuoi?.ai === 'khach';
};
