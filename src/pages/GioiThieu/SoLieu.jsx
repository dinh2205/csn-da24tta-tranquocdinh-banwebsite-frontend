import { loaiList } from '../../data/danhmuc';
import mauWeb from '../../data/mauWeb';
import { useDonHang } from '../../context/DonHangContext';
import { dinhDangGia } from '../../utils/chuyenDoi';

// 3. SỐ LIỆU
function SoLieu() {

    const { mauCoLuotBan } = useDonHang();
    const tongLuotMua = mauCoLuotBan.reduce((tong, m) => tong + m.luotBan, 0);
    const giaThapNhat = Math.min(...mauWeb.map((m) => m.gia));
   
    const soNganh = new Set(mauWeb.map((m) => m.nganh)).size;

    const soLieu = [
        { so: `${mauWeb.length}+`, nhan: 'Mẫu website' },
        { so: `${loaiList.length}`, nhan: 'Danh mục' },
        { so: `${soNganh}+`, nhan: 'Ngành nghề' },
        { so: `${tongLuotMua}`, nhan: 'Lượt mua thành công' },
        { so: `Từ ${dinhDangGia(giaThapNhat)}`, nhan: 'Mức giá khởi điểm' },
    ];

    return (
        // Nền navy giống khối Mẫu bán chạy ở trang chủ: chấm lưới mờ dần + 2 vệt sáng
        <section className="relative overflow-hidden bg-gradient-to-b from-[#0f2b66] via-[#0a1d47] to-[#02123a]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#3f62b8_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
            <div className="pointer-events-none absolute -left-24 top-1/2 h-40 w-72 -translate-y-1/2 rounded-full bg-cyan-400/15 blur-3xl" />
            <div className="pointer-events-none absolute -right-24 top-1/2 h-40 w-80 -translate-y-1/2 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="relative mx-auto grid max-w-trang grid-cols-2 gap-8 px-4 py-12 sm:px-6 lg:grid-cols-5">
                {soLieu.map((s) => (
                    <div key={s.nhan} className="text-center">
                        <p className="text-2xl font-extrabold text-cyan-300 sm:text-3xl">{s.so}</p>
                        <p className="mt-1 text-sm text-blue-100/80">{s.nhan}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default SoLieu;
