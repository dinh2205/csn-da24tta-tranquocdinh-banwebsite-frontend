import TheMau from '../../components/sanpham/TheMau';
import { useDonHang } from '../../context/DonHangContext';

// Mẫu liên quan: trùng cả lĩnh vực và loại website. Thẻ nhỏ gọn (nho), 4 thẻ / hàng (điện thoại 2)
function MauLienQuan({ mau }) {
    const { mauCoLuotBan } = useDonHang();
    const lienQuan = mauCoLuotBan
        .filter((m) => m.id !== mau.id && m.nganh === mau.nganh && m.loai === mau.loai)
        .sort((a, b) => b.luotBan - a.luotBan)
        .slice(0, 4);

    if (lienQuan.length === 0) return null;

    return (
        <section className="mt-14 border-t border-slate-200 pt-10">
            <div className="flex items-end justify-between gap-3">
                <div>
                    <h2 className="text-xl font-extrabold text-[#1d4ed8]">Mẫu liên quan</h2>
                </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-4 rounded-[2rem] bg-linear-to-br from-[#e8f0ff] via-[#f2f7ff] to-[#e3edff] p-4 ring-1 ring-[#1863ff]/10 sm:p-6 lg:grid-cols-4 lg:gap-5 lg:p-8">
                {lienQuan.map((m) => (
                    <TheMau key={m.id} mau={m} nho />
                ))}
            </div>
        </section>
    );
}

export default MauLienQuan;
