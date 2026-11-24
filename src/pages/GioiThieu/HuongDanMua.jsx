import mauWeb from '../../data/mauWeb';
import { dinhDangGia } from '../../utils/chuyenDoi';

// HƯỚNG DẪN MUA MẪU: 4 bước, mỗi bước 1 điện thoại vẽ bằng HTML (giao diện thu nhỏ của web), số thứ tự mờ to phía sau.
// Ảnh mẫu trong điện thoại lấy từ danh sách mẫu đang bán nên luôn đúng mẫu thật. id="huong-dan-mua" để footer link tới
// Ưu tiên vài mẫu đẹp đã chọn sẵn; mẫu nào bị ẩn / xóa thì lấy mẫu khác có giá thật (bỏ mẫu giá thử dưới 100.000 đ)
const MAU_UU_TIEN = ['GTLauAnVien', 'BHNextech', 'LDMediCare'];
const hopLe = (m) => m && m.loai !== 'admin-dashboard' && m.anh?.[0] && m.gia >= 100000;
const mauVi = [...MAU_UU_TIEN.map((id) => mauWeb.find((m) => m.id === id)), ...mauWeb].filter(hopLe).filter((m, i, ds) => ds.indexOf(m) === i).slice(0, 3);

// Tin nhắn kiểu Messenger hiện khi rê chuột vào điện thoại: ảnh đại diện tròn (logo web + chấm xanh đang hoạt động),
// 2 bong bóng chat xanh tím chuyển màu nảy lên từ chỗ ảnh đại diện, dòng "Đã xem" bên dưới
function ThongBao({ tb }) {
    const bong = 'rounded-2xl rounded-bl-md bg-linear-to-br from-[#0a7cff] via-[#7a4dff] to-[#c13bff] px-2.5 py-1.5 text-[11px] leading-snug text-white';
    return (
        <div className="pointer-events-none absolute inset-x-3 top-11 z-20 flex origin-top-left translate-y-2 scale-75 items-end gap-1.5 rounded-2xl bg-white/85 p-2 text-left opacity-0 ring-1 ring-slate-200 backdrop-blur-md transition duration-500 ease-[cubic-bezier(.2,1.5,.4,1)] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100">
            {/* Ảnh đại diện */}
            <span className="relative flex h-8 w-8 flex-none items-center justify-center rounded-full ring-2 ring-white" style={{ background: tb.mau }}>
                <Icon d={tb.icon} className="h-4 w-4 text-white" />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#31a24c] ring-2 ring-white" />
            </span>
            <span className="flex min-w-0 flex-col items-start gap-0.5">
                <span className="ml-1 text-[9px] font-semibold text-slate-500">Website Design</span>
                <span className={`${bong} rounded-bl-md font-semibold`}>{tb.tieuDe}</span>
                <span className={`${bong} [transition-delay:150ms]`}>{tb.noiDung}</span>
                <span className="ml-1 text-[8px] text-slate-400">Đã xem · vừa xong</span>
            </span>
        </div>
    );
}

// Khung điện thoại: viền xanh than, thanh trạng thái navy có tên web + giờ. Rê chuột: điện thoại nhích lên + thông báo trượt xuống
function DienThoai({ children, tb }) {
    return (
        <div className="relative mx-auto w-[15.5rem] rounded-[2.4rem] bg-[#0b1530] p-2.5 shadow-[0_30px_60px_rgba(2,12,50,0.45)] ring-1 ring-white/15 transition duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_36px_70px_rgba(2,12,50,0.55)]">
            <div className="mx-auto mb-2 mt-1 h-1.5 w-12 rounded-full bg-white/25" aria-hidden="true" />
            {/* Đã bỏ tin nhắn hiện khi rê chuột (hàm ThongBao vẫn giữ ở trên nếu muốn gắn lại) */}
            <div className="overflow-hidden rounded-[1.8rem] bg-white">
                <div className="flex items-center justify-between bg-[#0f1b45] px-4 py-2 text-[10px] font-bold">
                    <span className="flex items-center gap-1 tracking-wide text-[#4fd8ff]">
                        <span className="h-2 w-2 rounded-full bg-[#f7b733]" aria-hidden="true" />
                        WEBSITE DESIGN
                    </span>
                    <span className="text-white/80">9:41</span>
                </div>
                <div className="h-[17.5rem] p-3 text-left text-[11px] leading-snug text-slate-700">{children}</div>
            </div>
            <div className="mx-auto mb-1 mt-2 h-1 w-16 rounded-full bg-white/25" aria-hidden="true" />
        </div>
    );
}

const Icon = ({ d, className = 'h-3.5 w-3.5' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`flex-none ${className}`} aria-hidden="true">
        <path d={d} />
    </svg>
);

// Bước 1: tìm & chọn mẫu
function ManChonMau() {
    return (
        <>
            <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-2 text-slate-400">
                <Icon d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-3.5-3.5" />
                Tìm mẫu: bán hàng, y tế…
            </div>
            <div className="mt-2 flex gap-1.5 text-[10px] font-semibold">
                <span className="rounded-md bg-[#1863ff] px-2 py-1 text-white">Tất cả</span>
                <span className="rounded-md bg-slate-100 px-2 py-1">Bán hàng</span>
                <span className="rounded-md bg-slate-100 px-2 py-1">Landing</span>
            </div>
            <ul className="mt-2.5 space-y-2">
                {mauVi.map((m, i) => (
                    <li key={m.id} className={`flex items-center gap-2 rounded-lg border p-1.5 ${i === 0 ? 'border-[#1863ff]/50 bg-blue-50/60' : 'border-slate-200'}`}>
                        <img src={m.anh[0]} alt="" className="h-9 w-14 flex-none rounded object-cover object-top" />
                        <span className="min-w-0">
                            <span className="block truncate font-bold text-[#0f1b45]">{m.ten.split(' – ')[0]}</span>
                            <span className="font-bold text-red-600">{dinhDangGia(m.gia)}</span>
                        </span>
                    </li>
                ))}
            </ul>
        </>
    );
}

// Bước 2: xem demo & chi tiết
function ManXemDemo() {
    const m = mauVi[0];
    return (
        <>
            {m && <img src={m.anh[0]} alt="" className="aspect-[16/10] w-full rounded-lg object-cover object-top ring-1 ring-slate-200" />}
            <p className="mt-2 truncate text-xs font-bold text-[#0f1b45]">{m?.ten}</p>
            <p className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-500">
                <span className="text-amber-400">★★★★★</span> 4.9 · {m?.anhTrang?.length ?? 0} trang
            </p>
            <div className="mt-2 grid grid-cols-3 gap-1">
                {(m?.anhTrang ?? []).slice(1, 4).map((t) => (
                    <img key={t.ten} src={t.anh} alt="" className="aspect-[16/10] w-full rounded object-cover object-top ring-1 ring-slate-200" />
                ))}
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[10px] font-bold">
                <span className="flex items-center justify-center gap-1 rounded-lg bg-[#1863ff] py-2 text-white">
                    <Icon d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" className="h-3 w-3" />
                    Xem demo
                </span>
                <span className="flex items-center justify-center rounded-lg border border-slate-200 py-2">Chi tiết</span>
            </div>
        </>
    );
}

// Bước 3: giỏ hàng & thanh toán
function ManThanhToan() {
    const tong = mauVi.slice(0, 2).reduce((a, m) => a + m.gia, 0);
    return (
        <>
            <p className="flex items-center justify-between text-xs font-bold text-[#0f1b45]">
                Giỏ hàng <span className="text-[10px] font-semibold text-[#1863ff]">{Math.min(2, mauVi.length)} mẫu</span>
            </p>
            <ul className="mt-2 space-y-1.5">
                {mauVi.slice(0, 2).map((m) => (
                    <li key={m.id} className="flex items-center gap-2 rounded-lg border border-slate-200 p-1.5">
                        <img src={m.anh[0]} alt="" className="h-8 w-12 flex-none rounded object-cover object-top" />
                        <span className="min-w-0 flex-1 truncate font-semibold">{m.ten.split(' – ')[0]}</span>
                        <span className="font-bold text-red-600">{dinhDangGia(m.gia)}</span>
                    </li>
                ))}
            </ul>
            <div className="mt-2 flex items-center justify-between rounded-lg border border-dashed border-emerald-400 bg-emerald-50 px-2 py-1.5 text-[10px] font-semibold text-emerald-700">
                <span className="flex items-center gap-1">
                    <Icon d="M20 12V8H4v4a2 2 0 0 1 0 4v4h16v-4a2 2 0 0 1 0-4ZM10 8v12" className="h-3 w-3" />
                    Mã giảm giá
                </span>
                Đã áp dụng
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2 text-xs">
                <span className="font-semibold">Tổng cộng</span>
                <span className="font-extrabold text-red-600">{dinhDangGia(tong)}</span>
            </div>
            <div className="mt-2.5 flex items-center justify-center gap-1 rounded-lg bg-cyan-400 py-2 text-[10px] font-bold text-blue-950">
                <Icon d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2z" className="h-3 w-3" />
                Thanh toán bằng mã QR
            </div>
        </>
    );
}

// Bước 4: nhận mẫu & hỗ trợ
function ManNhanMau() {
    return (
        <>
            <div className="rounded-xl bg-linear-to-br from-emerald-400 to-emerald-500 p-3 text-white">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-emerald-500">
                    <Icon d="M5 12l5 5L20 7" />
                </span>
                <p className="mt-1.5 text-xs font-extrabold">Thanh toán thành công</p>
                <p className="text-[10px] text-white/85">Mã đơn DH8K2Q7M</p>
            </div>
            <div className="mt-2 space-y-1.5">
                <p className="flex items-center gap-2 rounded-lg border border-[#1863ff]/40 bg-blue-50/60 p-2">
                    <Icon d="M12 4v11M7 10l5 5 5-5M5 20h14" className="h-4 w-4 text-[#1863ff]" />
                    <span>
                        <span className="block font-bold text-[#0f1b45]">Tải mã nguồn</span>
                        <span className="text-[10px] text-slate-500">nguon.zip · tải lại bất cứ lúc nào</span>
                    </span>
                </p>
                <p className="flex items-center gap-2 rounded-lg border border-slate-200 p-2">
                    <Icon d="M4 5h16v11H4zM9 20h6M12 16v4" className="h-4 w-4 text-slate-500" />
                    <span>
                        <span className="block font-bold text-[#0f1b45]">Video hướng dẫn cài đặt</span>
                        <span className="text-[10px] text-slate-500">Từng bước, dễ làm theo</span>
                    </span>
                </p>
            </div>
            <div className="mt-2.5 flex items-center justify-center gap-1 rounded-lg bg-[#f7b733] py-2 text-[10px] font-bold text-[#0f1b45]">
                <Icon d="M12 20h9M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z" className="h-3 w-3" />
                Yêu cầu chỉnh sửa mẫu
            </div>
        </>
    );
}

const BUOC = [
    {
        so: '01', ten: 'Chọn mẫu ưng ý', moTa: 'Tìm theo từ khóa, lọc theo loại website, lĩnh vực và khoảng giá.', man: ManChonMau,
        tb: { mau: '#ef4444', icon: 'M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2Z', tieuDe: 'Đã lưu vào Yêu thích ❤', noiDung: `${mauVi[0]?.ten.split(' – ')[0] ?? 'Mẫu'} đang được nhiều người xem` },
    },
    {
        so: '02', ten: 'Xem demo trước', moTa: 'Chạy thử website, xem ảnh từng trang trước khi quyết định mua.', man: ManXemDemo,
        tb: { mau: '#1863ff', icon: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', tieuDe: 'Bản demo đã sẵn sàng', noiDung: 'Bấm để chạy thử website ngay' },
    },
    {
        so: '03', ten: 'Thanh toán nhanh', moTa: 'Thêm vào giỏ, dùng mã giảm giá rồi quét mã QR để thanh toán.', man: ManThanhToan,
        tb: { mau: '#f59e0b', icon: 'M20 12V8H4v4a2 2 0 0 1 0 4v4h16v-4a2 2 0 0 1 0-4ZM10 8v12', tieuDe: 'Đã áp dụng mã giảm giá', noiDung: 'Bạn tiết kiệm thêm cho đơn này 🎉' },
    },
    {
        so: '04', ten: 'Nhận mẫu & hỗ trợ', moTa: 'Tải mã nguồn ngay, cần chỉnh sửa thì đội ngũ làm giúp bạn.', man: ManNhanMau,
        tb: { mau: '#10b981', icon: 'M5 12l5 5L20 7', tieuDe: 'Đơn DH8K2Q7M đã thanh toán', noiDung: 'Mã nguồn sẵn sàng để tải về' },
    },
];

function HuongDanMua() {
    return (
        <section id="huong-dan-mua" className="relative scroll-mt-24 overflow-hidden bg-linear-to-b from-[#1f6bff] to-[#0b5ae0] py-16 sm:py-24">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.06)_1px,transparent_1px)] bg-[size:44px_44px]" aria-hidden="true" />
            <div className="relative mx-auto max-w-trang px-trang text-center">
                <div data-hien>
                    <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#ffd45b]">Mua mẫu dễ dàng</p>
                    <h2 className="mt-3 text-3xl font-black uppercase tracking-tight text-white sm:text-5xl">Hướng dẫn mua mẫu website</h2>
                    <p className="mt-3 text-base text-blue-100 sm:text-lg">4 bước đơn giản để có website của riêng bạn</p>
                </div>

                <ol className="mt-24 grid gap-x-6 gap-y-24 sm:grid-cols-2 lg:grid-cols-4">
                    {BUOC.map(({ so, ten, moTa, man: Man, tb }, i) => (
                        <li key={so} data-hien style={{ transitionDelay: `${i * 90}ms` }} className="group relative">
                            {/* Số thứ tự mờ to phía sau điện thoại */}
                            <span className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 select-none text-[7rem] font-black leading-none text-white/15" aria-hidden="true">
                                {so}
                            </span>
                            <div className="relative">
                                <DienThoai tb={tb}>
                                    <Man />
                                </DienThoai>
                            </div>
                            {/* relative: nằm trên bóng đổ của khung điện thoại (bóng đè lên làm chữ xám) */}
                            <h3 className="relative mt-6 text-xl font-extrabold" style={{ color: '#fff' }}>
                                {so}. {ten}
                            </h3>
                            <p className="relative mx-auto mt-2 max-w-[17rem] text-sm leading-relaxed" style={{ color: '#fff' }}>{moTa}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

export default HuongDanMua;
