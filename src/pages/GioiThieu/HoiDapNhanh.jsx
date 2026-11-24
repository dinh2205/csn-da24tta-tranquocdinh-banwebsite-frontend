import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import anhTuVan from '../../assets/gioi-thieu/tu-van-vien-laptop.webp';

// HỎI ĐÁP NHANH: khung trái xanh đậm (tiêu đề + ảnh tư vấn viên), khung phải trắng gồm các câu hỏi mở / đóng (mở 1 câu 1 lúc).
// id="hoi-dap" để footer link tới; link có #id của câu (vd /gioi-thieu#hd-nhan-gi) thì mở sẵn câu đó.
// Nội dung khớp với câu hỏi thường gặp ở trang Hỗ trợ (data/hoTro.js)
const CAU_HOI = [
    { id: 'hd-nhan-gi', hoi: 'Mua mẫu xong tôi nhận được gì?', dap: 'Bạn nhận 1 file .zip chứa toàn bộ mã nguồn website (React). Khi đơn đã thanh toán, vào Tài khoản → Lịch sử mua hàng và bấm "Tải xuống"; có thể tải lại bất cứ lúc nào.' },
    { id: 'hd-xem-truoc', hoi: 'Tôi có được xem trước mẫu không?', dap: 'Có. Mỗi mẫu đều có nút "Xem demo" để chạy thử website thật, kèm ảnh từng trang và thông tin chi tiết. Bạn xem kỹ rồi mới quyết định mua.' },
    { id: 'hd-thanh-toan', hoi: 'Thanh toán bằng cách nào?', dap: 'Thêm mẫu vào giỏ, đăng nhập rồi bấm thanh toán. Web hiện mã QR đã điền sẵn số tiền, bạn quét bằng app ngân hàng, ZaloPay hoặc MoMo. Có thể dùng mã giảm giá ở bước giỏ hàng.' },
    { id: 'hd-khong-biet-code', hoi: 'Tôi không rành code, có chỉnh sửa được không?', dap: 'Được. Bạn đặt dịch vụ "Chỉnh sửa nội dung" ở trang Hỗ trợ, đội ngũ sẽ thay chữ, hình ảnh, logo và thông tin giúp bạn. Ngoài ra có video hướng dẫn cài đặt từng bước.' },
    { id: 'hd-ban-quyen', hoi: 'Mua rồi tôi được dùng mẫu như thế nào?', dap: 'Bạn dùng lâu dài, sửa thoải mái và đưa lên mạng làm website của mình. Không được bán lại hay chia sẻ mã nguồn cho người khác.' },
];

function HoiDapNhanh() {
    const { hash } = useLocation();
    const [mo, setMo] = useState(CAU_HOI[0].id);
    // Bấm link có #id câu hỏi (vd từ footer) thì mở câu đó
    const [hashCu, setHashCu] = useState('');
    if (hash !== hashCu) {
        setHashCu(hash);
        const cau = CAU_HOI.find((c) => `#${c.id}` === hash);
        if (cau) setMo(cau.id);
    }

    return (
        <section id="hoi-dap" className="relative scroll-mt-24 overflow-hidden bg-linear-to-b from-[#0b5ae0] to-[#0a4fc9] pb-16 pt-4 sm:pb-24">
            <div className="relative mx-auto grid max-w-trang items-start gap-6 px-trang lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8">
                {/* Khung trái */}
                <div data-hien="trai" className="flex flex-col self-start rounded-[1.75rem] lg:sticky lg:top-28 bg-linear-to-br from-[#0d47c9] to-[#0a2f8f] p-6 shadow-[0_24px_60px_rgba(2,12,50,0.4)] ring-1 ring-white/10 sm:p-8">
                    <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#ffd45b]">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01" />
                        </svg>
                        Giải đáp nhanh
                    </p>
                    <h2 className="mt-2 text-3xl font-black uppercase tracking-tight text-white sm:text-[2.6rem] sm:leading-tight">Hỏi đáp khi mua mẫu</h2>
                    <p className="mt-3 text-sm leading-relaxed text-blue-100 sm:text-base">
                        Những điều khách hay hỏi trước khi mua: nhận gì, xem trước ra sao, thanh toán thế nào và ai hỗ trợ chỉnh sửa.
                    </p>
                    {/* Ảnh tư vấn viên (nền trong suốt) đứng thẳng trên nền xanh của khung, quầng sáng xanh nhạt phía sau + bong bóng chat */}
                    <div className="relative -mb-6 mt-4 flex min-h-72 flex-1 items-end justify-center sm:-mb-8">
                        <span aria-hidden="true" className="absolute bottom-6 left-1/2 h-3/4 w-3/4 -translate-x-1/2 rounded-full bg-[#38b6ff]/35 blur-3xl" />
                        <span aria-hidden="true" className="absolute right-[12%] top-[12%] flex h-12 w-16 items-center justify-center gap-1 rounded-2xl rounded-bl-sm bg-[#1863ff] shadow-lg">
                            <span className="h-2 w-2 rounded-full bg-white" />
                            <span className="h-2 w-2 rounded-full bg-white/80" />
                            <span className="h-2 w-2 rounded-full bg-white/60" />
                        </span>
                        <img src={anhTuVan} alt="Tư vấn viên Website Design sẵn sàng hỗ trợ" loading="lazy" className="relative max-h-96 w-[88%] object-contain object-bottom" />
                    </div>
                </div>

                {/* Khung phải: câu hỏi mở / đóng */}
                <div data-hien="phai" className="flex flex-col justify-center rounded-[1.75rem] bg-white p-5 shadow-[0_24px_60px_rgba(2,12,50,0.3)] sm:p-9">
                    <ul className="divide-y divide-slate-200">
                        {CAU_HOI.map((c, i) => {
                            const dangMo = mo === c.id;
                            return (
                                <li key={c.id} id={c.id} className="scroll-mt-28">
                                    <button
                                        type="button"
                                        onClick={() => setMo(dangMo ? '' : c.id)}
                                        aria-expanded={dangMo}
                                        className="flex w-full items-center justify-between gap-4 py-5 text-left"
                                    >
                                        <span className={`text-base font-bold sm:text-lg ${dangMo ? 'text-[#1863ff]' : 'text-[#0f1b45]'}`}>
                                            {i + 1}. {c.hoi}
                                        </span>
                                        <span className={`flex h-10 w-10 flex-none items-center justify-center rounded-full transition ${dangMo ? 'rotate-180 bg-[#1863ff] text-white shadow-md shadow-blue-500/30' : 'bg-blue-50 text-[#1863ff]'}`}>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                                                <path d="M6 9l6 6 6-6" />
                                            </svg>
                                        </span>
                                    </button>
                                    <div className={`grid transition-all duration-300 ${dangMo ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                                        <p className="overflow-hidden pr-12 leading-relaxed text-slate-600">{c.dap}</p>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                    <Link to="/ho-tro#cau-hoi" className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-bold text-[#1863ff] hover:underline">
                        Xem thêm câu hỏi ở trang Hỗ trợ
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default HoiDapNhanh;
