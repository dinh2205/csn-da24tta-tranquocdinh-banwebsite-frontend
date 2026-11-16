import { useState } from 'react';
import { Link } from 'react-router-dom';
import { loaiList } from '../../data/danhmuc';
import { moTaDanhMuc } from '../../data/trangChu';


// Màu dải chú thích theo tông banner từng danh mục: nền dải | chữ nút Xem mẫu
const MAU_DAI = {
    'landing-page': ['bg-[#4a1590]/92', 'text-[#4a1590]'],
    'gioi-thieu': ['bg-[#0b4fc4]/92', 'text-[#0b4fc4]'],
    'ban-hang': ['bg-[#c2410c]/92', 'text-[#c2410c]'],
    'tin-tuc': ['bg-[#b3121d]/92', 'text-[#b3121d]'],
    portfolio: ['bg-[#0f6b2c]/92', 'text-[#0f6b2c]'],
    'admin-dashboard': ['bg-[#1c1a78]/92', 'text-[#1c1a78]'],
};

// 3. DANH MỤC WEBSITE
function DanhMucChinh() {
    // Máy cảm ứng không rê chuột được: bấm nút chấm than để mở dải mô tả của 1 danh mục
    const [dangMo, setDangMo] = useState(null);

    return (
        <section className="relative overflow-hidden bg-[#0f1b45] py-16 sm:py-24">
            <div className="relative mx-auto max-w-trang px-trang">
                <h2 className="pb-1 text-center text-3xl font-extrabold tracking-tight text-[#4fd8ff] drop-shadow-sm sm:text-4xl">
                    Danh mục chính
                </h2>

                {/* 6 danh mục rộng hết nội dung trang, khoảng cách ngang và dọc bằng nhau */}
                <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-10 xl:gap-12">
                    {loaiList.map((l) => (
                        <div key={l.id} className="relative">
                        {/* Link đứng yên để nhận chuột, chỉ khung ảnh bên trong nhích lên nên không bị giật ở sát mép */}
                        <Link to={`/mau-website?loai=${l.id}`} className="group block">
                            <div className="relative overflow-hidden rounded-lg shadow-md shadow-black/30 transition duration-300 ease-out group-hover:-translate-y-1.5 group-hover:shadow-xl group-hover:shadow-black/40">
                                {/* Ảnh đã có sẵn tên danh mục (khung 16:9); rê chuột thì phóng nhẹ */}
                                <img
                                    src={moTaDanhMuc[l.id]?.anh}
                                    alt={l.ten}
                                    loading="lazy"
                                    className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
                                />
                                {/* Rê chuột (máy cảm ứng: bấm nút chấm than): dải màu trượt lên từ đáy ảnh, gồm mô tả và nút Xem mẫu */}
                                <div className={`absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-4 py-3 transition duration-300 ease-out group-hover:translate-y-0 ${dangMo === l.id ? 'translate-y-0' : 'translate-y-full'} ${MAU_DAI[l.id]?.[0] ?? 'bg-[#0f1b45]/92'}`}>
                                    <p className="min-w-0 text-sm font-normal italic leading-snug text-white">{moTaDanhMuc[l.id]?.moTa}</p>
                                    {/* Thẻ hẹp thì ẩn nút để nhường chỗ cho chữ, bấm vào ảnh vẫn sang trang mẫu */}
                                    <span className={`hidden flex-none items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-bold xl:flex ${MAU_DAI[l.id]?.[1] ?? 'text-[#0f1b45]'}`}>
                                        Xem mẫu
                                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <path d="M5 12h14M13 6l6 6-6 6" />
                                        </svg>
                                    </span>
                                </div>
                            </div>
                        </Link>
                        {/* Nút chấm than: chỉ hiện trên máy cảm ứng (điện thoại, iPad); đặt ngoài Link để bấm không chuyển trang */}
                        <button
                            type="button"
                            onClick={() => setDangMo(dangMo === l.id ? null : l.id)}
                            aria-label={`${dangMo === l.id ? 'Đóng' : 'Xem'} mô tả ${l.ten}`}
                            aria-expanded={dangMo === l.id}
                            className={`absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl font-black leading-none shadow-md shadow-black/40 active:scale-90 [@media(hover:hover)]:hidden ${MAU_DAI[l.id]?.[1] ?? 'text-[#0f1b45]'}`}
                        >
                            <span aria-hidden="true">{dangMo === l.id ? '✕' : '!'}</span>
                        </button>
                        </div>
                    ))}
                </div>

                <div className="mt-10 text-center">
                    {/* #khu-loc: cuộn thẳng tới khung lọc + danh sách mẫu */}
                    <Link
                        to="/mau-website#khu-loc"
                        className="inline-block rounded-xl bg-[#4fd8ff] px-6 py-3 text-sm font-bold text-[#0f1b45] shadow-md shadow-cyan-500/30 transition hover:bg-[#8ae6ff] active:scale-95"
                    >
                        Xem tất cả
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default DanhMucChinh;
