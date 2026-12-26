import lanAnh from '../../assets/khach-mau/lan-anh.avif';
import minhTuan from '../../assets/khach-mau/minh-tuan.webp';
import thuTrang from '../../assets/khach-mau/thu-trang.webp';
import quocBao from '../../assets/khach-mau/quoc-bao.avif';
import hoaiThu from '../../assets/khach-mau/hoai-thu.avif';
import { KHOA_PHIEU, SU_KIEN_DOI_PHIEU } from '../../utils/hotro/phieuHoTro';
import { KHOA_YEU_CAU, SU_KIEN_DOI, docYeuCau } from '../../utils/hotro/yeuCauDichVu';
import { doc, ghi } from '../../utils/luuTru';

export const KHACH_MAU = [
    { email: 'lananh.nguyen@gmail.com', hoTen: 'Nguyễn Lan Anh', anh: lanAnh },
    { email: 'minhtuan.tran@gmail.com', hoTen: 'Trần Minh Tuấn', anh: minhTuan },
    { email: 'thutrang.le@gmail.com', hoTen: 'Lê Thu Trang', anh: thuTrang },
    { email: 'quocbao.pham@gmail.com', hoTen: 'Phạm Quốc Bảo', anh: quocBao },
    { email: 'hoaithu.vo@gmail.com', hoTen: 'Võ Hoài Thu', anh: hoaiThu },
];

export const anhKhachMau = (email) => KHACH_MAU.find((k) => k.email === email)?.anh;

const CUOC = [
    ['lananh.nguyen@gmail.com', 'cho-ho-tro', [['khach', 'Shop ơi mẫu Luna Fashion có chỉnh được màu chủ đạo không ạ?', 25]]],
    ['minhtuan.tran@gmail.com', 'da-tra-loi', [
        ['khach', 'Mình đã thanh toán đơn mà chưa nhận được mã nguồn', 180],
        ['admin', 'Chào bạn, bạn gửi giúp mình mã đơn hàng nhé.', 170],
        ['khach', 'Mã đơn của mình là DH1024 ạ', 165],
        ['admin', 'Mình đã kiểm tra, đơn đã được xác nhận. Bạn vào mục Mẫu đã mua để tải nhé!', 160],
    ]],
    ['thutrang.le@gmail.com', 'dang-xu-ly', [
        ['khach', 'Cho mình hỏi có hỗ trợ đưa web lên hosting không?', 60 * 5],
        ['admin', 'Có bạn nhé, đội ngũ sẽ hỗ trợ cài đặt miễn phí lần đầu.', 60 * 5 - 8],
        ['khach', 'Vậy mình cần chuẩn bị tên miền trước đúng không?', 60 * 4],
    ]],
    ['quocbao.pham@gmail.com', 'da-dong', [
        ['khach', 'Mẫu bán hàng có giỏ hàng chạy thật không shop?', 60 * 26],
        ['admin', 'Có ạ, giỏ hàng và thanh toán đều hoạt động trên bản demo.', 60 * 26 - 10],
        ['khach', 'Ok cảm ơn shop nhiều!', 60 * 25],
    ]],
    ['hoaithu.vo@gmail.com', 'cho-ho-tro', [['khach', 'Mình muốn đặt thiết kế logo riêng thì báo giá thế nào ạ?', 8]]],
];

const KHOA_DA_THEM = 'wd_da_them_khach_mau';

export const themKhachMauMotLan = () => {
    if (doc(KHOA_DA_THEM, false)) return;
    const ds = doc(KHOA_PHIEU, []);
    const co = new Set(ds.map((p) => p.maKhach || p.email));
    let so = ds.reduce((m, p) => Math.max(m, Number(String(p.ma).replace(/\D/g, '')) || 0), 0);
    const bayGio = Date.now();
    for (const [email, trangThai, tin] of CUOC) {
        if (co.has(email)) continue;
        const k = KHACH_MAU.find((x) => x.email === email);
        const traoDoi = tin.map(([ai, noiDung, phut]) => ({ ai, noiDung, luc: new Date(bayGio - phut * 60000).toISOString() }));
        so += 1;
        ds.push({
            ma: `PH${String(so).padStart(3, '0')}`,
            maKhach: email,
            hoTen: k.hoTen,
            email,
            emailTaiKhoan: email,
            loai: 'Trò chuyện',
            trangThai,
            ngay: traoDoi[0].luc,
            traoDoi,
            moiChoAdmin: trangThai === 'cho-ho-tro',
        });
    }
    ghi(KHOA_PHIEU, ds);
    ghi(KHOA_DA_THEM, true);
    window.dispatchEvent(new Event(SU_KIEN_DOI_PHIEU));
};

const YEU_CAU = [
    { email: 'quocbao.pham@gmail.com', sdt: '0900000204', dichVu: 'Tối ưu SEO & tốc độ', giaTu: '350.000 đ', maMau: 'BHTechBazaar', tenMau: 'TechBazaar – Cửa hàng công nghệ', ghiChu: 'Trang chủ tải hơi chậm trên điện thoại, cần nén ảnh và thêm mô tả cho Google.', gio: 24 * 9, gia: '350.000 đ', xong: 24 * 6, ghiChuHoanThanh: 'Đã nén ảnh, thêm tiêu đề và mô tả cho từng trang, gửi khách kết quả đo tốc độ.' },
    { email: 'minhtuan.tran@gmail.com', sdt: '0900000202', dichVu: 'Thêm tính năng', giaTu: '400.000 đ', maMau: 'GTDaiKim', tenMau: 'Đại Kim – Đầu tư & Xây dựng', ghiChu: 'Thêm trang tuyển dụng có form nộp hồ sơ.', gio: 24 * 4, gia: '600.000 đ' },
    { email: 'thutrang.le@gmail.com', sdt: '0900000203', dichVu: 'Đăng ký tên miền & hosting', giaTu: '250.000 đ', ghiChu: 'Muốn dùng tên miền .vn, nhờ gắn vào website luôn.', gio: 24 * 2, gia: '250.000 đ' },
    { email: 'lananh.nguyen@gmail.com', sdt: '0900000201', dichVu: 'Chỉnh sửa nội dung', giaTu: '150.000 đ', maMau: 'BHLunaFashion', tenMau: 'Luna Fashion – Thời trang nữ', ghiChu: 'Đổi màu chủ đạo sang hồng pastel, thay logo và ảnh banner.', gio: 5, moi: true },
    { email: 'hoaithu.vo@gmail.com', sdt: '0900000205', dichVu: 'Thiết kế logo', giaTu: '300.000 đ', ghiChu: 'Logo tiệm bánh, thích kiểu vẽ tay dễ thương.', gio: 1, moi: true },
];
const KHOA_DA_THEM_YC = 'wd_da_them_yeu_cau_mau';

export const themYeuCauMauMotLan = () => {
    if (doc(KHOA_DA_THEM_YC, false)) return;
    const luc = (gio) => new Date(Date.now() - gio * 3600000).toISOString();
    const that = docYeuCau();
    const mau = YEU_CAU.map(({ gio, gia, xong, moi, ...y }, i) => ({
        ma: `DV-${String(that.length + i + 1).padStart(4, '0')}`,
        ngay: luc(gio),
        hoTen: KHACH_MAU.find((k) => k.email === y.email).hoTen,
        emailTaiKhoan: y.email,
        trangThai: xong ? 'hoan-thanh' : 'dang-xu-ly',
        moiChoAdmin: !!moi,
        duLieuMau: true,
        ...(gia && { giaThoaThuan: gia, daChotGia: true, ngayChot: luc(gio - 3) }),
        ...(xong && { ngayXong: luc(xong) }),
        ...y,
    }));
    ghi(KHOA_YEU_CAU, [...that, ...mau].sort((a, b) => a.ngay.localeCompare(b.ngay)));
    ghi(KHOA_DA_THEM_YC, true);
    window.dispatchEvent(new Event(SU_KIEN_DOI));
};
