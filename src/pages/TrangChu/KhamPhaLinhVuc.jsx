import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { nganhList } from '../../data/mau/danhmuc';
import anhGiaoDuc from '../../assets/linh-vuc/giao-duc.webp';
import anhCongNghe from '../../assets/linh-vuc/cong-nghe.webp';
import anhDuLich from '../../assets/linh-vuc/du-lich.webp';
import anhThoiTrang from '../../assets/linh-vuc/thoi-trang.webp';
import anhLamDep from '../../assets/linh-vuc/lam-dep.webp';
import anhNoiThat from '../../assets/linh-vuc/noi-that.webp';
import anhXayDung from '../../assets/linh-vuc/xay-dung.webp';
import anhAmThuc from '../../assets/linh-vuc/am-thuc.webp';
import anhYTe from '../../assets/linh-vuc/y-te.webp';
import anhKhac from '../../assets/linh-vuc/khac.webp';

const LINH_VUC = {
    'giao-duc': { anh: anhGiaoDuc, mau: '#15803d', viTri: '68%', moTa: 'Trung tâm, khóa học, câu lạc bộ' },
    'cong-nghe': { anh: anhCongNghe, mau: '#4338ca', viTri: '40%', moTa: 'Điện thoại, laptop, phụ kiện' },
    'du-lich': { anh: anhDuLich, mau: '#0e7490', viTri: '50%', moTa: 'Tour, khu nghỉ dưỡng, làng nghề' },
    'thoi-trang': { anh: anhThoiTrang, mau: '#c2410c', viTri: '55%', moTa: 'Cửa hàng quần áo, thương hiệu' },
    'lam-dep': { anh: anhLamDep, mau: '#be185d', viTri: '46%', moTa: 'Spa, mỹ phẩm, chăm sóc da' },
    'noi-that': { anh: anhNoiThat, mau: '#78350f', viTri: '38%', moTa: 'Sofa, bàn ghế, thiết kế nhà' },
    'xay-dung': { anh: anhXayDung, mau: '#1e3a8a', viTri: '44%', moTa: 'Nhà thầu, vật liệu, bất động sản' },
    'am-thuc': { anh: anhAmThuc, mau: '#a16207', viTri: '50%', moTa: 'Nhà hàng, quán ăn, đặt món' },
    'y-te': { anh: anhYTe, mau: '#0369a1', viTri: '78%', moTa: 'Phòng khám, bác sĩ, đặt lịch' },
    khac: { ten: 'Lĩnh vực khác', anh: anhKhac, mau: '#6d28d9', viTri: '20%', moTa: 'Ô tô, đồ uống, báo điện tử, chụp ảnh' },
};

const MuiTen = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
);

function DaiNganh({ nganh, dangMo, onMo }) {
    const mau = nganh.mau ?? '#0f1b45';
    const bam = (e) => {
        if (dangMo || !window.matchMedia('(min-width: 64rem)').matches) return;
        e.preventDefault();
        onMo();
    };
    return (
        <Link
            to={`/mau-website?nganh=${nganh.id}#khu-loc`}
            aria-label={`Xem ${nganh.soMau} mẫu website lĩnh vực ${nganh.ten}`}
            onMouseEnter={onMo}
            onFocus={onMo}
            onClick={bam}
            className={`group relative block h-44 min-w-0 overflow-hidden rounded-xl transition-[flex-grow] duration-500 ease-out focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1863ff] motion-reduce:transition-none sm:h-60 lg:h-full lg:basis-0 ${dangMo ? 'lg:grow-[5.4]' : 'lg:grow'}`}
            style={{ background: mau }}
        >
            {nganh.anh && <img src={nganh.anh} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: `${nganh.viTri} 50%` }} />}
            <span className="absolute inset-0" style={{ background: `linear-gradient(to top, ${mau} 8%, color-mix(in srgb, ${mau} 78%, transparent) 34%, transparent 72%)` }} />

            <span className="absolute inset-x-3 bottom-3 text-white lg:hidden">
                <span className="block text-xs font-semibold text-white/85">{nganh.soMau} mẫu</span>
                <span className="block font-extrabold leading-tight sm:text-xl">{nganh.ten}</span>
            </span>

            <span className={`absolute inset-x-0 bottom-5 hidden flex-col items-center gap-4 text-white transition-opacity duration-200 lg:flex ${dangMo ? 'opacity-0' : 'opacity-100 delay-200'}`}>
                <span className="rotate-180 whitespace-nowrap text-lg font-extrabold [writing-mode:vertical-rl] xl:text-xl">{nganh.ten}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-extrabold tabular-nums" style={{ color: mau }}>{nganh.soMau}</span>
            </span>

            {dangMo && (
                <span className="hien-trang-bst absolute inset-x-5 bottom-5 hidden text-white lg:block xl:inset-x-6 xl:bottom-6">
                    <span className="block whitespace-nowrap text-2xl font-extrabold leading-tight xl:text-4xl">{nganh.ten}</span>
                    <span className="mt-1 block whitespace-nowrap text-sm text-white/90 xl:text-base">{nganh.moTa}</span>
                    <span className="mt-4 grid grid-cols-3 gap-2 xl:gap-3">
                        {nganh.banChay.map((m) => (
                            <img key={m.id} src={m.anh[0]} alt="" className="aspect-[16/10] w-full rounded-md object-cover object-top ring-2 ring-white" />
                        ))}
                    </span>
                    <span className="mt-4 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-sm font-bold" style={{ color: mau }}>
                        Xem {nganh.soMau} mẫu
                        <MuiTen className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                </span>
            )}
        </Link>
    );
}

function KhamPhaLinhVuc() {
    const { mauCoLuotBan } = useDonHang();
    const [moId, setMoId] = useState(null);
    const dsMau = mauCoLuotBan.filter((m) => m.loai !== 'admin-dashboard');
    const dsNganh = nganhList
        .map((n) => {
            const cua = dsMau.filter((m) => m.nganh === n.id).sort((a, b) => b.luotBan - a.luotBan);
            return { ...n, ...LINH_VUC[n.id], soMau: cua.length, banChay: cua.slice(0, 3) };
        })
        .filter((n) => n.soMau > 0)
        .sort((a, b) => (a.id === 'khac') - (b.id === 'khac') || b.soMau - a.soMau);

    if (dsNganh.length === 0) return null;
    const dangMo = moId ?? dsNganh[0].id;
    const dangXem = dsNganh.find((n) => n.id === moId);
    const mauNhan = dangXem?.mau ?? '#1863ff';

    return (
        <section className="khung-giap py-10 sm:py-14">
            <div className="mx-auto max-w-trang px-trang">
                <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0f1b45] sm:text-4xl xl:text-5xl xl:leading-tight">
                        Mẫu web cho{' '}
                        <span className="inline-block transition-colors duration-300" style={{ color: mauNhan }}>mọi ngành nghề</span>
                    </h2>
                    <Link to="/mau-website#khu-loc" className="group/xem inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-bold text-white transition duration-300 hover:brightness-110 active:scale-95" style={{ background: mauNhan }}>
                        Xem tất cả {dsMau.length} mẫu
                        <MuiTen className="h-4 w-4 transition group-hover/xem:translate-x-1" />
                    </Link>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-9 lg:flex lg:h-[28rem] lg:gap-2">
                    {dsNganh.map((n) => (
                        <DaiNganh key={n.id} nganh={n} dangMo={n.id === dangMo} onMo={() => setMoId(n.id)} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default KhamPhaLinhVuc;
