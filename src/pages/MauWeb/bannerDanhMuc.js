import { loaiList } from '../../data/mau/danhmuc';

const bannerTheoLoai = import.meta.glob('../../assets/banner-danh-muc/*.{avif,webp}', { eager: true, import: 'default' });

export const layBannerDanhMuc = (loai) => bannerTheoLoai[`../../assets/banner-danh-muc/${loai}.avif`] ?? bannerTheoLoai[`../../assets/banner-danh-muc/${loai}.webp`];

export const MAU_CHON = 'bg-blue-600 text-white';

export const mauNhanTheoLoai = {
    'landing-page': 'bg-violet-100 text-violet-700',
    'gioi-thieu': 'bg-blue-100 text-blue-700',
    'ban-hang': 'bg-orange-100 text-orange-700',
    'tin-tuc': 'bg-red-100 text-red-700',
    'portfolio': 'bg-green-100 text-green-700',
    'admin-dashboard': 'bg-indigo-100 text-indigo-800',
};

export const MAU_THANH = `${MAU_CHON} border-transparent lg:before:border-transparent lg:before:bg-inherit [&>p]:!text-inherit`;

export const MAU_THANH_UU_DAI = {
    dacBiet: 'border-green-700 bg-green-700 text-white lg:before:border-green-700 lg:before:bg-green-700 [&>p]:!text-white',
    flashSale: '[background-origin:border-box] lg:before:[background-origin:border-box] border-transparent bg-[#2440aa] text-white sm:bg-[linear-gradient(100deg,#2440aa_0_60%,#fbd43b_60%_100%)] lg:bg-none lg:before:border-transparent lg:before:bg-[linear-gradient(100deg,#2440aa_0_calc(100%_-_100vw_-_340px),#fbd43b_calc(100%_-_100vw_-_340px)_100%)] sm:[&_label]:text-[#1f277d] [&>p]:!text-white',
    blackFriday: 'border-transparent bg-[linear-gradient(90deg,#03185a,#0b47c4)] text-white lg:bg-none lg:before:border-transparent lg:before:bg-[linear-gradient(90deg,#03185a,#06308f_45%,#0b47c4)] [&>p]:!text-white',
};

export const tatCaBannerDanhMuc = loaiList
    .map((l) => ({ loai: l.id, ten: l.ten, src: layBannerDanhMuc(l.id) }))
    .filter((b) => b.src);
