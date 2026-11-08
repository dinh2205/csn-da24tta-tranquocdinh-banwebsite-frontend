import { Link } from 'react-router-dom';
import { loaiList } from '../../data/danhmuc';
import { moTaDanhMuc } from '../../data/trangChu';


// Màu theo tông ảnh từng danh mục: khung chú thích | chữ nút
const tongMau = {
    'ban-hang': ['border-orange-400 bg-orange-50 text-orange-900', 'text-orange-600'],
    portfolio: ['border-emerald-500 bg-emerald-50 text-emerald-900', 'text-emerald-700'],
    'gioi-thieu': ['border-blue-500 bg-blue-50 text-blue-900', 'text-blue-700'],
    'tin-tuc': ['border-red-500 bg-red-50 text-red-900', 'text-red-600'],
    'landing-page': ['border-violet-500 bg-violet-50 text-violet-900', 'text-violet-700'],
    'admin-dashboard': ['border-slate-500 bg-slate-50 text-slate-800', 'text-slate-800'],
};
const TONG_MAC_DINH = tongMau['gioi-thieu'];

// 3. DANH MỤC WEBSITE
function DanhMucChinh() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/80 via-white to-white py-14">
            {/* Nền: chấm lưới mờ dần + 2 vệt sáng */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#c7d7fe_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
            <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-cyan-200/40 blur-3xl" />
            <div className="pointer-events-none absolute -right-24 top-40 h-80 w-80 rounded-full bg-blue-300/30 blur-3xl" />

            <div className="relative mx-auto max-w-trang px-4 sm:px-6">
                <h2 className="mx-auto w-fit bg-gradient-to-r from-[#0b3393] via-blue-700 to-cyan-500 bg-clip-text pb-1 text-center text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
                    Danh mục chính
                </h2>

                <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {loaiList.map((l) => {
                        const [khungChuThich, chuNut] = tongMau[l.id] ?? TONG_MAC_DINH;
                        return (
                        <Link
                            key={l.id}
                            to={`/mau-website?loai=${l.id}`}
                            className="group relative block rounded-2xl shadow-md shadow-blue-900/20 transition duration-300 hover:z-20 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-900/30"
                        >
                            {/* Chỉ hiện ảnh, bo góc */}
                                <div className="relative overflow-hidden rounded-2xl">
                                    {/* Ảnh đã có sẵn tên danh mục (khung 16:9); rê chuột thì phóng nhẹ */}
                                    <img
                                        src={moTaDanhMuc[l.id]?.anh}
                                        alt={l.ten}
                                        loading="lazy"
                                        className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
                                    />
                                    {/* Nút "Xem mẫu" trượt lên khi rê chuột */}
                                    <div className="absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-slate-900/50 to-transparent pb-4 pt-10 opacity-0 transition duration-300 group-hover:opacity-100">
                                        <span className={`flex translate-y-3 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold ${chuNut} shadow-lg transition duration-300 group-hover:translate-y-0`}>
                                            Xem mẫu
                                            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M5 12h14M13 6l6 6-6 6" />
                                            </svg>
                                        </span>
                                    </div>
                                </div>

                            {/* Rê chuột: chú thích hiện phía trên, góc trái thẻ, khung cùng tông màu */}
                            <div className={`pointer-events-none absolute bottom-full left-0 mb-2.5 w-72 max-w-full translate-y-1 rounded-xl border-2 px-4 py-3 text-left text-sm font-semibold leading-relaxed opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 ${khungChuThich}`}>
                                <span className="absolute -bottom-[7px] left-6 h-3 w-3 rotate-45 border-b-2 border-r-2 border-inherit bg-inherit" />
                                {moTaDanhMuc[l.id]?.moTa}
                            </div>
                        </Link>
                        );
                    })}
                </div>

                <div className="mt-10 text-center">
                    {/* #khu-loc: cuộn thẳng tới khung lọc + danh sách mẫu */}
                    <Link
                        to="/mau-website#khu-loc"
                        className="inline-block rounded-xl bg-cyan-400 px-6 py-3 text-sm font-bold text-blue-950 shadow-md transition hover:bg-cyan-300 active:scale-95"
                    >
                        Xem tất cả
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default DanhMucChinh;
