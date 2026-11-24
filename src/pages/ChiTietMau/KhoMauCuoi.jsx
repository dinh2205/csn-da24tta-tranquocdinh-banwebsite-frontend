import { Link } from 'react-router-dom';
import logo from '../../assets/logo-website-design.webp';
import { useDonHang } from '../../context/DonHangContext';
import { nganhList } from '../../data/danhmuc';

// KHO MẪU (cuối trang chi tiết, cảm hứng khối "toolkit" của Envato): trái = logo, tiêu đề, 2 lợi ích, nút;
// phải = 4 cột thẻ ảnh mẫu thật xếp so le, mỗi thẻ có nhãn lĩnh vực, mờ dần ở đáy. Nền xanh nhạt tràn 2 mép màn hình, sát footer
// Nhãn ngắn: lĩnh vực tên ghép (vd 'Công nghệ – Điện tử') chỉ lấy phần đầu cho vừa thẻ
const tenNganh = (id) => (nganhList.find((n) => n.id === id)?.ten ?? 'Khác').split(' – ')[0];

function KhoMauCuoi({ boQua }) {
    const { mauCoLuotBan } = useDonHang();
    // Mỗi lĩnh vực lấy 1 mẫu bán chạy nhất (khác mẫu đang xem) trước
    const daCo = new Set();
    const ung = [...mauCoLuotBan]
        .filter((m) => m.id !== boQua && m.loai !== 'admin-dashboard' && m.anh?.[0])
        .sort((a, b) => b.luotBan - a.luotBan);
    const motMoiNganh = ung.filter((m) => !daCo.has(m.nganh) && daCo.add(m.nganh));
    // Đủ 12 thẻ (4 cột x 3): thiếu thì bù mẫu bán chạy tiếp theo
    const the = [...motMoiNganh, ...ung.filter((m) => !motMoiNganh.includes(m))].slice(0, 12);
    const cot = [0, 1, 2, 3].map((c) => the.filter((_, i) => i % 4 === c));
    const lech = ['mt-2', 'mt-3', '-mt-1', 'mt-5'];

    return (
        <section className="overflow-hidden bg-[#eaf2ff] pb-28 lg:pb-0">
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-12 lg:py-24">
                {/* Trái */}
                <div>
                    <img src={logo} alt="Website Design" className="h-12 w-auto" />
                    <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#0f1b45] sm:text-[2.15rem]">
                        <span className="whitespace-nowrap">Kho mẫu website <span className="text-[#1863ff]">trọn gói</span></span>
                        <br />
                        cho mọi ngành nghề
                    </h2>
                    <ul className="mt-5 space-y-2.5 text-base text-slate-700">
                        <li className="flex items-center gap-3">
                            <svg viewBox="0 0 24 24" className="h-6 w-6 flex-none text-[#1863ff]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                                <path d="M12 12c-2-2.7-3.6-4-5.5-4a4 4 0 0 0 0 8c1.9 0 3.5-1.3 5.5-4Zm0 0c2 2.7 3.6 4 5.5 4a4 4 0 0 0 0-8c-1.9 0-3.5 1.3-5.5 4Z" />
                            </svg>
                            {mauCoLuotBan.filter((m) => !m.daAn).length}+ mẫu, tải mã nguồn dùng lâu dài
                        </li>
                        <li className="flex items-center gap-3">
                            <svg viewBox="0 0 24 24" className="h-6 w-6 flex-none text-[#f7b733]" fill="currentColor" aria-hidden="true">
                                <path d="M10 2c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7Zm8 11c.3 2 1.3 3 3.3 3.3-2 .3-3 1.3-3.3 3.3-.3-2-1.3-3-3.3-3.3 2-.3 3-1.3 3.3-3.3Z" />
                            </svg>
                            Hỗ trợ chỉnh sửa nội dung theo yêu cầu
                        </li>
                    </ul>
                    <p className="mt-4 text-slate-600">Xem demo miễn phí, ưng mẫu nào mua mẫu đó.</p>
                    <Link
                        to="/mau-website#khu-loc"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#1863ff] px-7 py-3.5 text-base font-bold text-white transition hover:bg-[#0f57f0] active:scale-95"
                    >
                        Khám phá ngay
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
                        </svg>
                    </Link>
                </div>

                {/* Phải: thẻ ảnh mẫu xếp so le, mờ dần ở đáy */}
                <div className="relative h-96 overflow-hidden sm:h-[32rem] lg:h-[36rem]">
                    <div className="absolute inset-0 grid grid-cols-3 gap-3.5 [mask-image:linear-gradient(180deg,#000_78%,transparent)] sm:grid-cols-4">
                        {cot.map((ds, c) => (
                            <div key={c} className={`flex flex-col gap-3.5 ${lech[c]} ${c === 3 ? 'hidden sm:flex' : ''}`}>
                                {ds.map((m, i) => (
                                    <Link
                                        key={m.id}
                                        to={`/mau-website?nganh=${m.nganh}#khu-loc`}
                                        className={`group relative block overflow-hidden rounded-lg bg-white p-1.5 ring-1 ring-slate-200 transition hover:-translate-y-1 ${(c + i) % 2 ? 'rotate-1' : '-rotate-1'}`}
                                    >
                                        <span className="mb-1.5 inline-block max-w-full truncate rounded-md bg-[#4fd8ff] px-2.5 py-0.5 text-xs font-bold text-[#0f1b45]">{tenNganh(m.nganh)}</span>
                                        <img src={m.anh[0]} alt={m.ten} loading="lazy" className={`w-full rounded-lg object-cover object-top ${i % 2 ? 'aspect-[4/3]' : 'aspect-[3/4]'}`} />
                                    </Link>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default KhoMauCuoi;
