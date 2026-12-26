import bannerTrangChu from '../../assets/banner-khuyen-mai.webp';
import bannerMauWebsite from '../../assets/banner-mau-website.webp';
import { GIAM_DAC_BIET, thoiGianSieuSale } from '../../utils/khuyenmai/nhanMau';

const ngayThang = (ms) => {
    const d = new Date(ms);
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
};

const KIEU_BANNER = {
    trangChu: { anh: bannerTrangChu, rong: 2400, cao: 573, nut: { x: 1153, y: 414, rong: 274, cao: 58, nghieng: -7, coChu: 37, dongChu: 13, mau: '#ee4544' } },
    mauWebsite: { anh: bannerMauWebsite, rong: 2400, cao: 661, nut: { x: 1153, y: 458, rong: 274, cao: 58, nghieng: -7, coChu: 37, dongChu: 13, mau: '#ee4544' } },
};

function BannerSieuSale({ kieu = 'trangChu', className = '' }) {
    const { anh, rong: rongAnh, cao: caoAnh, nut } = KIEU_BANNER[kieu];
    const { batDau, ketThuc } = thoiGianSieuSale();
    const ngay = `${ngayThang(batDau)} – ${ngayThang(ketThuc)}`;

    return (
        <svg
            viewBox={`0 0 ${rongAnh} ${caoAnh}`}
            preserveAspectRatio="xMidYMid slice"
            role="img"
            aria-label={`Siêu giảm giá mẫu website, ưu đãi đến ${GIAM_DAC_BIET}%, diễn ra ${ngay}`}
            className={className}
        >
            <image href={anh} width={rongAnh} height={caoAnh} />
            <g transform={`translate(${nut.x} ${nut.y}) rotate(${nut.nghieng})`}>
                <rect x={-nut.rong / 2} y={-nut.cao / 2} width={nut.rong} height={nut.cao} rx={nut.cao / 2} fill={nut.mau} />
                <text
                    y={nut.dongChu}
                    textAnchor="middle"
                    fontFamily="'Baloo 2', 'Be Vietnam Pro', sans-serif"
                    fontWeight="800"
                    fontSize={nut.coChu}
                    fill="#fff"
                >
                    {ngay}
                </text>
            </g>
        </svg>
    );
}

export default BannerSieuSale;
