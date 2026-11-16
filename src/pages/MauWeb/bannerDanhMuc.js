import { loaiList } from '../../data/danhmuc';

// Banner theo danh mục (?loai=): assets/banner-danh-muc/<mã loại>.webp, vd landing-page.webp
// Loại chưa có ảnh thì trả về undefined (không hiện banner)
const bannerTheoLoai = import.meta.glob('../../assets/banner-danh-muc/*.webp', { eager: true, import: 'default' });

export const layBannerDanhMuc = (loai) => bannerTheoLoai[`../../assets/banner-danh-muc/${loai}.webp`];

// Màu cố định (xanh ngọc chữ navy) cho mọi danh mục: nút lĩnh vực, dòng danh mục đang chọn, nút Xóa tất cả bộ lọc
export const MAU_CHON = 'bg-blue-600 text-white';

// Chữ tên danh mục (chuyển màu) theo tông banner, dùng ở thẻ Danh mục chính trang chủ
export const mauChuTheoLoai = {
    'landing-page': 'from-violet-700 via-purple-600 to-fuchsia-500',
    'gioi-thieu': 'from-blue-700 via-blue-600 to-cyan-500',
    'ban-hang': 'from-orange-600 via-orange-500 to-amber-500',
    'tin-tuc': 'from-red-700 via-red-600 to-rose-500',
    portfolio: 'from-green-700 via-emerald-600 to-green-500',
    'admin-dashboard': 'from-[#06184a] via-indigo-700 to-blue-600',
};

// Nhãn danh mục (nền nhạt + chữ đậm) theo tông banner, dùng ở thẻ đơn hàng
export const mauNhanTheoLoai = {
    'landing-page': 'bg-violet-100 text-violet-700',
    'gioi-thieu': 'bg-blue-100 text-blue-700',
    'ban-hang': 'bg-orange-100 text-orange-700',
    'tin-tuc': 'bg-red-100 text-red-700',
    portfolio: 'bg-green-100 text-green-700',
    'admin-dashboard': 'bg-indigo-100 text-indigo-800',
};

// Thanh "Tìm thấy … mẫu" + thanh phân trang: màu cố định giống dòng danh mục đang chọn ở Bộ lọc (xanh dương, chữ trắng).
// Có cả lớp before: (nền kéo tràn trên máy tính) và [&>p] (dòng mô tả của PhanTrang)
export const MAU_THANH = 'border-blue-600 bg-blue-600 text-white lg:before:border-blue-600 lg:before:bg-blue-600 [&>p]:!text-white';

// Màu thanh kết quả khi đang lọc ưu đãi, theo banner của từng sự kiện
export const MAU_THANH_UU_DAI = {
    dacBiet: 'border-cyan-400 bg-cyan-400 text-blue-950 lg:before:border-cyan-400 lg:before:bg-cyan-400 [&>p]:!text-blue-950',
    flashSale: '[background-origin:border-box] lg:before:[background-origin:border-box] border-transparent bg-[#2440aa] text-white sm:bg-[linear-gradient(100deg,#2440aa_0_60%,#fbd43b_60%_100%)] lg:bg-none lg:before:border-transparent lg:before:bg-[linear-gradient(100deg,#2440aa_0_calc(100%_-_100vw_-_340px),#fbd43b_calc(100%_-_100vw_-_340px)_100%)] sm:[&_label]:text-[#1f277d] [&>p]:!text-white', // xanh + vàng như banner; nền máy tính kéo dài 100vw về bên phải nên mốc vàng tính từ mép phải
    blackFriday: 'border-transparent bg-[linear-gradient(90deg,#03185a,#0b47c4)] text-white lg:bg-none lg:before:border-transparent lg:before:bg-[linear-gradient(90deg,#03185a,#06308f_45%,#0b47c4)] [&>p]:!text-white', // navy + xanh điện như banner
};

// Tất cả banner đang có, theo thứ tự danh mục (cho slider khi chọn "Tất cả")
export const tatCaBannerDanhMuc = loaiList
    .map((l) => ({ loai: l.id, ten: l.ten, src: layBannerDanhMuc(l.id) }))
    .filter((b) => b.src);
