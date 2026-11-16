import { loaiList } from '../../data/danhmuc';
import mauWeb from '../../data/mauWeb';
import { useDonHang } from '../../context/DonHangContext';
import { dinhDangGia } from '../../utils/chuyenDoi';

// 2. KHUNG SỐ LIỆU: khung bo tròn xanh dương #2563EB → #3B82F6 nằm giữa nền xanh nhạt (nối "Hình thành" với "Sứ mệnh"),
// 5 con số lấy từ dữ liệu thật, vòng tròn xanh nhạt trang trí hai góc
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
        <section className="bg-white">
            <div className="mx-auto max-w-trang px-trang pb-4 pt-2">
                <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#2563EB] to-[#3B82F6] px-5 py-9 shadow-[0_24px_50px_-24px_rgb(37_99_235/0.75)] sm:px-8 sm:py-11">
                    <span className="pointer-events-none absolute -left-12 -top-16 h-44 w-44 rounded-full bg-[#93C5FD]/25" aria-hidden="true" />
                    <span className="pointer-events-none absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-[#93C5FD]/20" aria-hidden="true" />
                    <div className="relative grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-5">
                        {soLieu.map((s, i) => (
                            <div key={s.nhan} data-hien style={{ '--tre': `${i * 90}ms` }} className="text-center last:col-span-2 lg:border-l lg:border-white/25 lg:first:border-l-0 lg:last:col-span-1">
                                <p className="whitespace-nowrap text-3xl font-black tracking-tight text-white sm:text-4xl">{s.so}</p>
                                <p className="mt-1.5 text-sm font-semibold text-[#F0F9FF]/90">{s.nhan}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default SoLieu;
