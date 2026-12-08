import bongMai from '../../assets/tet/bong-mai.svg';
import longDen from '../../assets/tet/long-den.svg';

// DÂY HOA MAI trang trí mép trên thanh "Tìm thấy N mẫu" (chế độ Tết), cùng chỗ với dây thông Giáng Sinh (DayThong.jsx):
// dây vàng kết hoa mai + lá xanh, lồng đèn treo ở khoảng giữa (2 bên là chữ và ô sắp xếp nên không treo). Không chặn chuột
const HOA = Array.from({ length: 41 }, (_, i) => ({ trai: i * 2.5, cao: [0, 7, 2, 9, 4][i % 5], co: [30, 22, 27, 20, 25][i % 5], xoay: (i * 47) % 72 }));
const DEN = [['48%', 60], ['54%', 76], ['60%', 76], ['66%', 60]];

function DayMai() {
    return (
        <div className="pointer-events-none absolute inset-x-0 -top-6 z-10 h-0" aria-hidden="true">
            {DEN.map(([trai, cao], i) => (
                <img key={trai} src={longDen} alt="" className="den-long absolute top-4 hidden w-auto -translate-x-1/2 md:block" style={{ left: trai, height: cao, animationDelay: `${-i * 0.9}s` }} />
            ))}
            <span className="absolute inset-x-0 top-4 h-1 rounded-full bg-[#c98a1f]" />
            {HOA.map((h, i) => (
                <span key={h.trai} className={`absolute -translate-x-1/2 ${i % 2 ? 'max-md:hidden' : ''}`} style={{ left: `${h.trai}%`, top: h.cao }}>
                    <span className="absolute -left-2 top-1/2 h-2 w-5 -rotate-[28deg] rounded-[100%_0] bg-[#5f9a2c]" />
                    <span className="absolute -right-2 top-1/3 h-2 w-5 rotate-[24deg] rounded-[0_100%] bg-[#3f7d23]" />
                    <img src={bongMai} alt="" className="relative max-w-none" style={{ width: h.co, height: h.co, rotate: `${h.xoay}deg` }} />
                </span>
            ))}
        </div>
    );
}

export default DayMai;
