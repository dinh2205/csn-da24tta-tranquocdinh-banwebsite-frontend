import { createContext, useContext, useEffect, useState, useSyncExternalStore } from 'react';
import { tinhTienDon } from '../data/donHang';
import mauWeb, { layPhienBanMau, ngheThayDoiMau } from '../data/mauWeb';
import { docKhoaQuanTri, doiTrangThaiDonMay, guiDonLenMay, kiemTraThanhToan, layDonTheoMa, layTatCaDonMay, luuKhoaQuanTri, taoMaDon } from '../data/thanhToan';
import { doc, ghi } from '../utils/luuTru';
import { useDongBo } from '../utils/useDongBo';
import { useTaiKhoan } from './TaiKhoanContext';
import { DON_CO_SAN, dungMaSinhNhat, taoDonQua } from '../data/quaTang';
import { danhDauDaDung } from '../utils/voucherDiem';

// Đơn hàng đã thanh toán của mọi tài khoản, lưu chung 1 khóa; mỗi đơn ghi email người mua.
//   wd_don_hang: [{ ma, email, ngay, items: [{ id, gia }], maGiam, giamGia, nguoiMua: { hoTen, sdt, ghiChu }, trangThai, ngayXacNhan }]
// Thanh toán bằng QR chuyển khoản (data/thanhToan.js): SePay báo tiền về → đơn tự 'da-thanh-toan' (tuDong: true).
// Khách bấm "Tôi đã chuyển khoản" trước khi tiền về → 'cho-xac-nhan', web tự hỏi lại máy chủ; admin vẫn chốt tay được.
// Đơn cũ không có trangThai tính là đã thanh toán.
// Chỉ đơn đã thanh toán mới tính doanh thu, lượt bán và mở khóa tải mã nguồn (donHang, donCuaToi, daMua)
export const daThanhToan = (d) => d.trangThai !== 'cho-xac-nhan' && d.trangThai !== 'da-huy';
const SU_KIEN_DON = 'wd-don-hang-doi';
const KHOA_DON = 'wd_don_hang';
// Đơn nháp: mã các lần mở mã QR mà chưa hoàn tất trên trang, [{ ma, email, luc }], giữ 7 ngày như trên máy chủ
const KHOA_NHAP = 'wd_don_nhap';
const docNhap = () => doc(KHOA_NHAP, []).filter((x) => Date.now() - x.luc < 7 * 86400000);
const KHOA_DANH_GIA = 'wd_danh_gia';

const DonHangContext = createContext(null);

// Ngày hôm nay dạng năm-tháng-ngày (theo giờ máy), vd '2026-11-01'
const homNay = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export function DonHangProvider({ children }) {
    const { user, laAdmin } = useTaiKhoan();
    const [donLuu, setTatCa] = useState(() => doc(KHOA_DON, []));
    // Gộp thêm đơn có sẵn của khách mẫu (data/quaTang.js: DON_CO_SAN) – chỉ đọc, không ghi vào localStorage
    const tatCaDon = [...DON_CO_SAN, ...donLuu];
    // Admin xác nhận ở tab khác thì đơn của khách tự cập nhật
    useDongBo(KHOA_DON, SU_KIEN_DON, () => setTatCa(doc(KHOA_DON, [])));
    const tatCa = tatCaDon.filter(daThanhToan);
    const donChoXacNhan = tatCaDon.filter((d) => d.trangThai === 'cho-xac-nhan').reverse();
    const donDaHuy = tatCaDon.filter((d) => d.trangThai === 'da-huy').reverse(); // trang Đơn hàng (quản trị) hiện cả đơn đã hủy
    const donChoCuaToi = user ? donChoXacNhan.filter((d) => d.email === user.email) : [];
    const luuDon = (moi) => {
        setTatCa(moi);
        ghi(KHOA_DON, moi);
        window.dispatchEvent(new Event(SU_KIEN_DON));
    };
    // Quản trị thêm / sửa / ẩn mẫu thì vẽ lại (mauCoLuotBan và các trang dùng mauWeb lấy dữ liệu mới)
    useSyncExternalStore(ngheThayDoiMau, layPhienBanMau);

    // Đơn của người đang đăng nhập, mới nhất trước (đơn tạo sau nằm cuối mảng nên đảo ngược lại)
    const donCuaToi = user ? tatCa.filter((d) => d.email === user.email).reverse() : [];
    const daMua = (id) => donCuaToi.some((d) => d.items.some((it) => it.id === id));

    // Lượt bán thật của từng mẫu = số đơn (mọi tài khoản) có mẫu đó; mauCoLuotBan: mauWeb kèm luotBan đã đếm
    const demLuotBan = {};
    tatCa.forEach((d) => d.items.forEach((it) => (demLuotBan[it.id] = (demLuotBan[it.id] ?? 0) + 1)));
    // luotBanCoSan (mauWeb.js): lượt bán có sẵn cố định của mỗi mẫu, cộng thêm lượt bán đếm từ đơn thật
    const mauCoLuotBan = mauWeb.map((m) => ({ ...m, luotBan: (m.luotBanCoSan ?? 0) + (demLuotBan[m.id] ?? 0) }));

    // Mã đơn mới, ngẫu nhiên DH + 6 ký tự (vd DH7K3F9Q): lấy 1 lần lúc mở hộp QR để in lên nội dung chuyển khoản.
    // Ngẫu nhiên (không đánh số 001, 002) vì đơn lưu trên máy từng khách, đánh số sẽ trùng mã giữa các khách
    const maDonTiep = () => taoMaDon(tatCaDon.map((d) => d.ma));
    // Tạo đơn: daTra = true khi máy chủ đã báo nhận đủ tiền (tự động), false khi khách bấm "Tôi đã chuyển khoản" (chờ đối chiếu)
    const dungDon = ({ ma, items, maGiam, giamGia, nguoiMua, daTra = false }) => {
        const bayGio = new Date().toISOString();
        return {
            ma,
            email: user.email,
            ngay: homNay(),
            items: items.map((m) => ({ id: m.id, ten: m.ten, gia: m.gia })), // ten: ghi trong email gửi khách
            maGiam,
            giamGia,
            nguoiMua,
            trangThai: daTra ? 'da-thanh-toan' : 'cho-xac-nhan',
            lucDat: bayGio,
            ...(daTra && { ngayXacNhan: bayGio, tuDong: true }),
        };
    };
    // Khách vừa mở mã QR: gửi đơn nháp lên máy chủ. Tiền về thì máy chủ tự chốt đơn + gửi email, kể cả khi khách đã đóng trang
    const taoDonNhap = (thongTin) => {
        const don = dungDon(thongTin);
        ghi(KHOA_NHAP, [...docNhap(), { ma: don.ma, email: don.email, luc: Date.now() }]);
        guiDonLenMay(don, true);
    };
    const taoDon = (thongTin) => {
        const don = dungDon(thongTin);
        const { ma } = don;
        ghi(KHOA_NHAP, docNhap().filter((x) => x.ma !== ma));
        luuDon([...doc(KHOA_DON, []).filter((x) => x.ma !== ma), don]);
        // Gửi lên máy chủ để admin ở máy khác thấy (máy chủ luôn lưu là chờ, tự tính đã trả từ tin báo SePay)
        guiDonLenMay(don);
        return ma;
    };
    // Đổi trạng thái 1 đơn trong bản lưu trên trình duyệt
    const datTrangThai = (ma, trangThai, them = {}) =>
        luuDon(doc(KHOA_DON, []).map((x) => (x.ma === ma ? { ...x, trangThai, ...(trangThai === 'da-thanh-toan' && { ngay: homNay(), ngayXacNhan: new Date().toISOString() }), ...them } : x)));

    // Khách quét xong rồi đóng trang QR: lần sau mở web, đơn nháp nào đã có tiền về (máy chủ đã chốt) thì đưa vào đơn của khách
    const emailKhach = user?.email;
    useEffect(() => {
        if (!emailKhach) return;
        const kiem = async () => {
            const nhap = docNhap().filter((x) => x.email === emailKhach).slice(-50);
            if (nhap.length === 0) return;
            const kq = await layDonTheoMa(nhap.map((x) => x.ma));
            if (!kq.ok || kq.don.length === 0) return;
            const daCo = doc(KHOA_DON, []);
            const moi = kq.don.filter((d) => !daCo.some((x) => x.ma === d.ma));
            // Mã giảm giá dùng 1 lần: ghi nhận đã dùng (mã loại khác thì 2 hàm này tự bỏ qua)
            moi.filter((d) => d.maGiam).forEach((d) => {
                danhDauDaDung(d.email, d.maGiam, d.ma);
                dungMaSinhNhat(d.email, d.maGiam, d.ma);
            });
            ghi(KHOA_NHAP, docNhap().filter((x) => !kq.don.some((d) => d.ma === x.ma)));
            if (moi.length) luuDon([...daCo, ...moi]);
        };
        kiem();
        const h = setInterval(kiem, 15000);
        return () => clearInterval(h);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [emailKhach]);

    // Đơn đang chờ của khách: cứ 15 giây hỏi máy chủ 1 lần. Đã trả (SePay báo) / admin chốt / admin hủy thì cập nhật theo
    // (khách bấm "Tôi đã chuyển khoản" trước khi tiền về, hoặc đóng hộp QR giữa chừng)
    const maCho = donChoCuaToi.map((d) => d.ma).join(',');
    useEffect(() => {
        if (!maCho) return;
        const kiem = async () => {
            const cho = doc(KHOA_DON, []).filter((x) => x.trangThai === 'cho-xac-nhan' && maCho.includes(x.ma));
            if (cho.length === 0) return;
            const kq = await layDonTheoMa(cho.map((d) => d.ma));
            if (kq.ok) {
                // Đơn cũ tạo trước khi có máy chủ chung (máy chủ chưa biết): gửi bù lên
                cho.filter((d) => !kq.don.some((x) => x.ma === d.ma)).forEach((d) => guiDonLenMay(d));
                kq.don.filter((x) => x.trangThai !== 'cho-xac-nhan').forEach((x) => datTrangThai(x.ma, x.trangThai, x.tuDong ? { tuDong: true } : {}));
                return;
            }
            // Chưa có kho đơn hàng chung: chỉ hỏi tin báo tiền như trước
            for (const d of cho) {
                const tt = await kiemTraThanhToan(d.ma);
                if (tt.daTra && tt.soTien >= tinhTienDon(d).tong) datTrangThai(d.ma, 'da-thanh-toan', { tuDong: true });
            }
        };
        kiem();
        const h = setInterval(kiem, 15000);
        return () => clearInterval(h);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [maCho]);

    // ADMIN: lấy tất cả đơn của mọi khách từ máy chủ (cần khóa quản trị), 20 giây làm mới 1 lần, gộp vào bản trên máy admin.
    // ketNoi: 'chua-co-khoa' | 'dang-tai' | 'ok' | 'sai-khoa' | 'loi'
    const [khoaQT, setKhoaQT] = useState(docKhoaQuanTri);
    const [ketNoi, setKetNoi] = useState({ trangThai: khoaQT ? 'dang-tai' : 'chua-co-khoa', soDon: 0 });
    useEffect(() => {
        if (!laAdmin || !khoaQT) return;
        const tai = async () => {
            const kq = await layTatCaDonMay(khoaQT);
            if (!kq.ok) return setKetNoi({ trangThai: kq.maLoi === 401 ? 'sai-khoa' : 'loi', soDon: 0 });
            const theoMa = new Map(doc(KHOA_DON, []).map((d) => [d.ma, d]));
            kq.don.forEach((d) => theoMa.set(d.ma, { ...theoMa.get(d.ma), ...d, tuMay: true }));
            luuDon([...theoMa.values()].sort((a, b) => (a.lucDat ?? a.ngay).localeCompare(b.lucDat ?? b.ngay)));
            setKetNoi({ trangThai: 'ok', soDon: kq.don.length });
        };
        tai();
        const h = setInterval(tai, 20000);
        return () => clearInterval(h);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [laAdmin, khoaQT]);
    const datKhoaQuanTri = (k) => {
        luuKhoaQuanTri(k.trim());
        setKhoaQT(k.trim());
        setKetNoi({ trangThai: k.trim() ? 'dang-tai' : 'chua-co-khoa', soDon: 0 });
    };

    // Admin: đã nhận tiền → chốt đơn (tính doanh thu, khách tải được mã nguồn) / khách không chuyển → hủy đơn.
    // Có kết nối máy chủ thì ghi lên máy chủ luôn để máy khách cũng cập nhật
    const doiTrenMay = (ma, trangThai) => khoaQT && doiTrangThaiDonMay(khoaQT, ma, trangThai);
    const xacNhanDon = (ma) => {
        datTrangThai(ma, 'da-thanh-toan');
        doiTrenMay(ma, 'da-thanh-toan');
    };
    const huyDon = (ma) => {
        datTrangThai(ma, 'da-huy');
        doiTrenMay(ma, 'da-huy');
    };

    // Đánh giá của người mua cho từng mẫu đã mua, lưu theo email:
    //   wd_danh_gia: { 'email@gmail.com': { LDBacSi: { sao: 5, nhanXet: '...', ngay: '2026-11-01', hoTen: 'Nguyễn Văn A' } }, ... }
    const [danhGia, setDanhGia] = useState(() => doc(KHOA_DANH_GIA, {}));
    // Trả về { sao, nhanXet, ngay } hoặc null nếu chưa đánh giá
    // (bản cũ chỉ lưu số sao, vd TT001: 4, thì đổi sang dạng mới)
    const chuan = (dg) => (typeof dg === 'number' ? { sao: dg, nhanXet: '' } : dg);
    const danhGiaCuaToi = (id) => {
        const dg = user ? danhGia[user.email]?.[id] : null;
        return dg == null ? null : chuan(dg);
    };
    // Đánh giá của mọi tài khoản cho 1 mẫu (trang chi tiết, thẻ mẫu), mới nhất trước. laCuaToi: của người đang đăng nhập
    // Đánh giá gửi trước khi có lưu hoTen thì lấy tên từ danh sách tài khoản
    const danhGiaCuaMau = (id) => {
        const dsTaiKhoan = doc('wd_tai_khoan', []);
        return Object.entries(danhGia)
            .filter(([, theoMau]) => theoMau[id] != null)
            .map(([email, theoMau]) => {
                const dg = chuan(theoMau[id]);
                const hoTen = dg.hoTen || dsTaiKhoan.find((t) => t.email === email)?.hoTen || email.split('@')[0];
                return { ...dg, hoTen, email, laCuaToi: email === user?.email };
            })
            .sort((a, b) => (b.ngay ?? '').localeCompare(a.ngay ?? ''));
    };
    const guiDanhGia = (id, { sao, nhanXet }) => {
        if (!user || !daMua(id)) return; // mua rồi (đơn đã thanh toán) mới được đánh giá
        const moi = { ...danhGia, [user.email]: { ...danhGia[user.email], [id]: { sao, nhanXet: nhanXet.trim(), ngay: homNay(), hoTen: user.hoTen } } };
        setDanhGia(moi);
        ghi(KHOA_DANH_GIA, moi);
    };

    // Khách thân thiết nhận 1 mẫu quà (đơn 0 đ, xem data/quaTang.js). Trả về mã đơn quà
    const tangMau = (email, hoTen, mau, sinhNhat = false) => {
        const don = taoDonQua(email, hoTen, mau, sinhNhat);
        luuDon([...doc(KHOA_DON, []), don]);
        return don.ma;
    };

    return <DonHangContext.Provider value={{ donHang: tatCa, donCuaToi, daMua, mauCoLuotBan, taoDon, taoDonNhap, maDonTiep, donChoXacNhan, donDaHuy, donChoCuaToi, xacNhanDon, huyDon, ketNoi, khoaQT, datKhoaQuanTri, danhGiaCuaToi, danhGiaCuaMau, guiDanhGia, tangMau }}>{children}</DonHangContext.Provider>;
}

export const useDonHang = () => useContext(DonHangContext);
