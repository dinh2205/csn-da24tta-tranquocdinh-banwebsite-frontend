import { useEffect, useState } from 'react';
import { doc, ghi } from './luuTru';

// Cuộc trò chuyện hỗ trợ (khung chat nổi góc dưới phải, components/chung/KhungChat.jsx). Admin trả lời ở Quản trị → Tin nhắn hỗ trợ.
// Lưu trên trình duyệt (chưa có backend):
//   wd_phieu_ho_tro: [{ ma, ngay, maKhach, hoTen, email, sdt, emailTaiKhoan, loai, mau, moTa, trangThai, traoDoi, moiChoKhach, moiChoAdmin }]
// maKhach: người chat (email tài khoản, hoặc mã khách vãng lai lưu ở máy). Mỗi người có 1 cuộc đang mở; đóng rồi nhắn tiếp là cuộc mới
// traoDoi: [{ luc, ai: 'khach' | 'admin', noiDung, heThong?, tuDong? }] (heThong: dòng ghi giữa khung; tuDong: câu chào tự động)
// moiChoKhach / moiChoAdmin: bên kia vừa trả lời mà bên này chưa mở xem → chấm đỏ
export const KHOA_PHIEU = 'wd_phieu_ho_tro';

// Chờ hỗ trợ (khách vừa gửi / vừa nhắn thêm) → Đang xử lý (admin đang kiểm tra) → Đã trả lời (chờ khách xem) → Đã giải quyết
export const TRANG_THAI_PHIEU = [
    { id: 'cho-ho-tro', ten: 'Chờ hỗ trợ', mau: 'bg-amber-100 text-amber-700' },
    { id: 'dang-xu-ly', ten: 'Đang xử lý', mau: 'bg-violet-100 text-violet-700' },
    { id: 'da-tra-loi', ten: 'Đã trả lời', mau: 'bg-sky-100 text-sky-700' },
    { id: 'da-dong', ten: 'Đã giải quyết', mau: 'bg-emerald-100 text-emerald-700' },
];
export const layTrangThaiPhieu = (id) => TRANG_THAI_PHIEU.find((t) => t.id === id) ?? TRANG_THAI_PHIEU[0];

export const SU_KIEN_DOI_PHIEU = 'wd-phieu-doi';

// Phiếu cũ (gửi trước khi có trao đổi) chưa có trạng thái / trao đổi: điền mặc định
const chuan = (p) => ({ ...p, trangThai: p.trangThai ?? 'cho-ho-tro', traoDoi: p.traoDoi ?? [{ luc: p.ngay, ai: 'khach', noiDung: p.moTa }], moiChoAdmin: p.moiChoAdmin ?? !p.trangThai });

// Khóa nhận diện 1 khách (mỗi khách chỉ có 1 mã trò chuyện)
export const khoaKhach = (p) => p.maKhach || p.emailTaiKhoan || p.email || p.ma;

// Cuộc trò chuyện của 1 yêu cầu dịch vụ: đúng cuộc đã "Chốt dịch vụ" ra yêu cầu (tuTinNhan / maYeuCau);
// yêu cầu khách tự gửi (không từ chat) thì lấy cuộc gần nhất của cùng khách (email tài khoản, email hoặc số điện thoại)
export const timPhieuCuaYeuCau = (y, ds) => {
    const dung = ds.find((p) => (y.tuTinNhan && p.ma === y.tuTinNhan) || p.maYeuCau === y.ma);
    if (dung) return dung;
    const cung = (a, b) => !!a && !!b && String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
    return [...ds].reverse().find((p) =>
        cung(p.emailTaiKhoan, y.emailTaiKhoan) || cung(p.email, y.email) || cung(p.emailTaiKhoan, y.email) || cung(p.email, y.emailTaiKhoan) || cung(p.sdt, y.sdt));
};

// Dữ liệu cũ có thể có nhiều mã cho cùng 1 khách: gộp vào mã cũ nhất (tin xếp theo thời gian) rồi lưu lại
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

// Khách gửi phiếu mới, trả về mã (PH001...) hoặc null nếu trình duyệt chặn lưu
// Câu trả lời tự động ngay khi khách nhắn tin đầu tiên của 1 cuộc trò chuyện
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

// Một bên nhắn / đổi trạng thái: thêm vào trao đổi, bật chấm đỏ cho bên kia
//   ai: 'khach' | 'admin'; tinNhan: { noiDung, heThong? } (bỏ trống thì chỉ đổi trạng thái, không báo bên kia)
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

// Thu hồi 1 tin của chính mình: xóa nội dung, 2 bên đều thấy "Tin nhắn đã được thu hồi" (không bật chấm đỏ)
export const thuHoiTin = (ma, chiSo) =>
    ghiDs(docPhieu().map((p) => (p.ma === ma ? { ...p, traoDoi: p.traoDoi.map((t, i) => (i === chiSo ? { ...t, noiDung: '', thuHoi: true } : t)) } : p)));

export const danhDauDaXemPhieu = (dsMa, phia) => {
    const khoa = phia === 'khach' ? 'moiChoKhach' : 'moiChoAdmin';
    const ds = docPhieu();
    if (!ds.some((p) => dsMa.includes(p.ma) && p[khoa])) return;
    ghiDs(ds.map((p) => (dsMa.includes(p.ma) ? { ...p, [khoa]: false } : p)));
};

export const phieuCuaKhach = (p, maKhach) => !!maKhach && (p.maKhach === maKhach || p.emailTaiKhoan === maKhach || p.email === maKhach);

// Cuộc trò chuyện duy nhất của 1 người (kể cả đã giải quyết: vẫn giữ lịch sử, nhắn tiếp là mở lại)
export const layCuocCuaKhach = (maKhach) => docPhieu().find((p) => phieuCuaKhach(p, maKhach)) ?? null;

// Khách nhắn tiếp: nếu cuộc đã giải quyết thì mở lại và gửi lại câu chào tự động
export const khachNhanTiep = (p, noiDung) => {
    const daDong = p.trangThai === 'da-dong';
    capNhatPhieu(p.ma, { trangThai: 'cho-ho-tro' }, 'khach', { noiDung });
    if (daDong) capNhatPhieu(p.ma, {}, 'admin', { noiDung: LOI_CHAO_TU_DONG, tuDong: true });
    if (daDong) danhDauDaXemPhieu([p.ma], 'khach');
};

// Mở khung chat từ bất kỳ đâu (nút "Liên hệ", "Gửi yêu cầu hỗ trợ"...).
// tinSan: câu nhắn điền sẵn vào ô nhập (vd mã yêu cầu dịch vụ), khách chỉ cần bấm Gửi
export const SU_KIEN_MO_CHAT = 'wd-mo-chat';
export const moChat = (tinSan) => window.dispatchEvent(new CustomEvent(SU_KIEN_MO_CHAT, { detail: typeof tinSan === 'string' ? tinSan : '' }));

// Số cuộc có trả lời mới chưa xem (chấm đỏ). Khách: truyền maKhach; admin: không truyền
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

// Phiếu CHƯA TRẢ LỜI: tin cuối cùng (bỏ dòng hệ thống / câu chào tự động) là của khách và phiếu chưa đóng.
// Khác "chưa đọc" (moiChoAdmin): admin mở xem rồi mà chưa nhắn lại thì vẫn tính là chưa trả lời
export const chuaTraLoi = (p) => {
    if (p.trangThai === 'da-dong') return false;
    const cuoi = [...(p.traoDoi ?? [])].reverse().find((t) => !t.heThong && !t.tuDong);
    return cuoi?.ai === 'khach';
};
