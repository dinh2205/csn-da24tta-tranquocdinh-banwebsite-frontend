import { Link } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { loaiList } from '../../data/danhmuc';
import { moTaDanhMuc } from '../../data/trangChu';

// Mỗi danh mục: mô tả ngắn 1 dòng, màu nền vòng tròn biểu tượng, biểu tượng nét (path SVG 24x24)
const THE_DM = {
    'landing-page': { ngan: 'Một trang, chốt khách nhanh', nen: '#ede9fe', mau: '#7c3aed', icon: 'M4 4h16v16H4zM4 9h16M8 13h8M8 16h5' },
    'gioi-thieu': { ngan: 'Giới thiệu công ty, cửa hàng', nen: '#dbeafe', mau: '#2563eb', icon: 'M3 21h18M5 21V7l7-4 7 4v14M9 21v-5h6v5M9 10h.01M15 10h.01' },
    'ban-hang': { ngan: 'Giỏ hàng, thanh toán đầy đủ', nen: '#ffedd5', mau: '#ea580c', icon: 'M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6.2M9.5 19.5h.01M17 19.5h.01' },
    'tin-tuc': { ngan: 'Báo, blog, trang tin tức', nen: '#fee2e2', mau: '#dc2626', icon: 'M4 5h12v14H6a2 2 0 0 1-2-2zM16 9h4v8a2 2 0 0 1-2 2M7 9h6M7 12h6M7 15h4' },
    portfolio: { ngan: 'Trưng bày dự án cá nhân', nen: '#dcfce7', mau: '#16a34a', icon: 'M4 7h16v12H4zM9 7V5h6v2M4 12h16' },
    'admin-dashboard': { ngan: 'Quản trị, biểu đồ, bảng dữ liệu', nen: '#e0e7ff', mau: '#4f46e5', icon: 'M4 20V10M10 20V4M16 20v-7M22 20H2' },
};

// 3. DANH MỤC WEBSITE: lưới 3 x 2 thẻ (máy tính bảng 2 cột, điện thoại 1 cột).
// Mỗi thẻ: tên danh mục đậm ở giữa, mô tả ngắn + số mẫu, 2 link "Mới nhất" · "Bán chạy" (trang Mẫu website lọc sẵn loại + cách sắp xếp),
// dưới cùng là ảnh danh mục bị cắt ở mép thẻ, vòng tròn biểu tượng đè lên mép trên ảnh. Rê chuột: thẻ trắng, ảnh nhích lên
function DanhMucChinh() {
    const { mauCoLuotBan } = useDonHang();
    const soMau = (id) => mauCoLuotBan.filter((m) => m.loai === id && !m.daAn).length;

    return (
        // Đệm dưới nhỏ vì ngay sau là mục Khám phá theo lĩnh vực (cùng nền trắng)
        <section className="bg-white pb-14 pt-16 sm:pb-20 sm:pt-20">
            <div className="mx-auto max-w-trang px-trang">
                <div className="text-center">
                    {/* Tiêu đề chữ đậm xanh dương (cùng phông các tiêu đề khác) */}
                    <h2 className="text-3xl font-extrabold tracking-tight text-[#1863ff] sm:text-4xl">Danh mục chính</h2>
                </div>

                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                    {loaiList.map((l) => {
                        const t = THE_DM[l.id] ?? { ngan: '', nen: '#e2e8f0', mau: '#475569', icon: 'M4 4h16v16H4z' };
                        return (
                            <article key={l.id} className="group relative flex h-[26rem] flex-col overflow-hidden rounded-xl bg-[#f3f4f8] px-6 pt-10 text-center transition duration-300 ring-1 ring-transparent hover:bg-white hover:ring-slate-200 sm:h-[28rem]">
                                <h3 className="text-2xl font-extrabold tracking-tight text-[#1f2937] sm:text-3xl">{l.ten}</h3>
                                <p className="mt-2 text-base text-slate-600">
                                    {t.ngan} · {soMau(l.id)} mẫu
                                </p>
                                <p className="mt-2 flex justify-center gap-6 text-base font-semibold">
                                    <Link to={`/mau-website?loai=${l.id}#khu-loc`} className="text-[#0e7490] hover:underline">
                                        Mới nhất
                                    </Link>
                                    <Link to={`/mau-website?loai=${l.id}&sapxep=ban-chay#khu-loc`} className="text-[#0e7490] hover:underline">
                                        Bán chạy
                                    </Link>
                                </p>

                                {/* Ảnh danh mục bị cắt ở đáy thẻ + vòng tròn biểu tượng đè lên mép trên ảnh */}
                                <Link to={`/mau-website?loai=${l.id}#khu-loc`} aria-label={`Xem mẫu ${l.ten}`} className="relative mx-auto mt-auto block w-[88%] translate-y-6 transition duration-500 group-hover:translate-y-2">
                                    <span
                                        aria-hidden="true"
                                        className="absolute left-1/2 top-0 z-10 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full ring-4 ring-white transition duration-300 group-hover:scale-105"
                                        style={{ background: t.nen, color: t.mau }}
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10">
                                            <path d={t.icon} />
                                        </svg>
                                    </span>
                                    <img
                                        src={moTaDanhMuc[l.id]?.anh}
                                        alt={l.ten}
                                        loading="lazy"
                                        className="aspect-video w-full rounded-t-lg object-cover object-top ring-1 ring-slate-200"
                                    />
                                </Link>
                            </article>
                        );
                    })}
                </div>

                <div className="mt-12 text-center">
                    {/* #khu-loc: cuộn thẳng tới khung lọc + danh sách mẫu */}
                    <Link
                        to="/mau-website#khu-loc"
                        className="inline-block rounded-md bg-[#1863ff] px-7 py-3 text-base font-semibold text-white transition hover:bg-[#0f57f0] active:scale-95"
                    >
                        Xem tất cả danh mục
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default DanhMucChinh;
