import nenTet from '../../assets/tet/nen-tet.svg';
import deVang from '../../assets/tet/de-vang.svg';
import longDen from '../../assets/tet/long-den.svg';
import ChuXuan from './ChuXuan';

// BANNER TẾT ĐINH MÙI 2027 (nền đỏ): cùng bố cục với banner Giáng Sinh (BannerGiangSinh.jsx).
// Nền hoa đỏ + cành mai (assets/tet/nen-tet.svg) vẽ lại theo ảnh chủ web cung cấp cho nét ở mọi cỡ màn hình; dê vàng kiểu tranh cắt giấy, lồng đèn tự vẽ SVG.
// Dê đứng bên trái nhìn về phía chữ, giữa là cụm chữ Xuân Đinh Mùi (ChuXuan.jsx), cành mai bên phải.
// tiLe: class tỉ lệ khung; giam: hiện nhãn "Giảm đến x%"; children: nội dung thêm dưới cụm chữ
function BannerTet({ tiLe = 'aspect-2560/705', giam, children }) {
    return (
        <div className={`relative w-full overflow-hidden bg-[#9b0a10] bg-cover bg-top ${tiLe}`} style={{ backgroundImage: `url(${nenTet})` }}>
            <img src={longDen} alt="" className="den-long pointer-events-none absolute left-[25.5%] top-0 h-[31%] w-auto select-none" />
            <img src={longDen} alt="" className="den-long pointer-events-none absolute left-[22.5%] top-0 h-[22%] w-auto select-none [animation-delay:-1.6s]" />
            <img src={deVang} alt="Dê vàng – linh vật năm Đinh Mùi 2027" className="pointer-events-none absolute bottom-[6%] left-[5%] h-[85%] w-auto select-none drop-shadow-[0_8px_14px_rgb(60_0_0/0.5)]" />
            <div className="absolute inset-y-0 left-[24%] right-[28%] flex flex-col items-center justify-center text-center">
                <ChuXuan className="w-[80%] -translate-x-[2%]" />
                {children}
            </div>
            {giam && (
                // Đồng tiền vàng "Giảm đến x%", nằm dưới cành mai
                <div className="absolute bottom-[8%] right-[9%] flex aspect-square w-[11%] min-w-12 flex-col items-center justify-center rounded-full bg-linear-to-b from-[#fff9c4] to-[#ffec7a] text-center text-[#8f0a10] shadow-[0_6px_14px_rgb(60_0_0/0.5)] outline-2 outline-offset-[-6px] outline-[#8f0a10]/70">
                    <span className="font-extrabold uppercase leading-none text-[clamp(0.4rem,0.8vw,0.95rem)]">Giảm đến</span>
                    <span className="font-sticker font-extrabold leading-none text-[clamp(0.95rem,2.6vw,2.9rem)]">{giam}%</span>
                </div>
            )}
        </div>
    );
}

export default BannerTet;
