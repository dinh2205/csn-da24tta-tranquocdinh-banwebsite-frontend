import bannerTrangChu from '../../assets/banner-khuyen-mai.avif';
import bannerMauWebsite from '../../assets/banner-mau-website.avif';
import { GIAM_DAC_BIET, thoiGianSieuSale } from '../../utils/khuyenmai/nhanMau';

const ngayThang = (ms) => {
    const d = new Date(ms);
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
};

const KIEU_BANNER = {
    trangChu: { anh: bannerTrangChu, rong: 2400, cao: 573, chu: { x: 590, y: 452 } },
    mauWebsite: { anh: bannerMauWebsite, rong: 2400, cao: 661, chu: { x: 590, y: 466 } },
};

function BannerSieuSale({ kieu = 'trangChu', className = '' }) {
    const { anh, rong: rongAnh, cao: caoAnh, chu } = KIEU_BANNER[kieu];
    const { batDau, ketThuc } = thoiGianSieuSale();
    const ngay = `${ngayThang(batDau)} – ${ngayThang(ketThuc)}`;

    return (
        <svg
            viewBox={`0 0 ${rongAnh} ${caoAnh}`}
            preserveAspectRatio="xMidYMid slice"
            role="img"
            aria-label={`Giảm giá mẫu website, ưu đãi đến ${GIAM_DAC_BIET}%, diễn ra ${ngay}`}
            className={className}
        >
            <image href={anh} width={rongAnh} height={caoAnh} />
            <text
                x={chu.x}
                y={chu.y}
                textAnchor="middle"
                fontFamily="'Baloo 2', 'Be Vietnam Pro', sans-serif"
                fontWeight="800"
                fontSize="50"
                fill="#fff"
                stroke="#1f2027"
                strokeWidth="11"
                letterSpacing="1.5"
                strokeLinejoin="round"
                paintOrder="stroke"
            >
                ƯU ĐÃI ĐẾN {GIAM_DAC_BIET}% · {ngay}
            </text>
        </svg>
    );
}

export default BannerSieuSale;
