import canhMai from '../../assets/tet/canh-mai.svg';
import deVang from '../../assets/tet/de-vang.svg';
import dayPhao from '../../assets/tet/day-phao.svg';

// BANNER TẾT – BỐ CỤC CHÍNH (slider trang chủ), khác banner đỏ (BannerTet) để khỏi 2 banner giống nhau:
// nền kem nắng xuân, cành mai vươn từ góc phải, chữ đỏ bên trái, dê vàng đứng trên vầng tròn đỏ bên phải.
// children: nút đặt dưới dòng ưu đãi
function BannerTetChinh({ children }) {
    return (
        <div className="relative aspect-255/100 w-full overflow-hidden bg-[radial-gradient(circle_at_72%_55%,#fffaf0,#ffeec9_55%,#fbd98f)]">
            <span className="absolute right-[7%] top-[13%] aspect-square h-[82%] rounded-full bg-radial from-[#d3191f] to-[#970a10]" aria-hidden="true" />
            <img src={canhMai} alt="" className="pointer-events-none absolute -right-[2%] -top-[9%] h-[50%] w-auto select-none" />
            <img src={deVang} alt="Dê vàng – linh vật năm Đinh Mùi 2027" className="pointer-events-none absolute right-[13.5%] top-[30%] h-[57%] w-auto -scale-x-100 select-none" />
            <img src={dayPhao} alt="" className="pointer-events-none absolute right-[3.5%] top-[6%] h-[46%] w-auto select-none" />
            <div className="absolute inset-y-0 left-[6%] flex w-[50%] flex-col items-start justify-center text-left">
                <span className="rounded-full bg-[#b3121a] px-[1em] py-[0.3em] font-extrabold uppercase tracking-[0.14em] text-[#fff07a] text-[clamp(0.55rem,1vw,0.95rem)]">Xuân Đinh Mùi 2027</span>
                <p className="mt-[2.5%] whitespace-nowrap font-co-chu leading-[1.1] text-[#b3121a] text-[clamp(1.3rem,4.3vw,4rem)]">Tết đến, web mới</p>
                <p className="mt-[2%] whitespace-nowrap font-extrabold text-[#6b2a0c] text-[clamp(0.7rem,1.6vw,1.5rem)]">
                    20 mẫu đón xuân · Giảm đến <span className="rounded-md bg-[#b3121a] px-[0.3em] text-[#fff07a]">50%</span>
                </p>
                {children}
            </div>
        </div>
    );
}

export default BannerTetChinh;
