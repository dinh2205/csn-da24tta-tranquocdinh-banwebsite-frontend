// Biểu tượng gốc của từng công cụ (bộ Simple Icons, giấy phép CC0) lưu trong assets/cong-nghe, tô màu thương hiệu bằng CSS mask.
// Tên + logo chỉ để giới thiệu công nghệ mẫu dùng (không phải quan hệ đối tác). Responsive không có logo nên tự vẽ.
// Mọi mẫu đều làm bằng React + Vite + Tailwind CSS; mẫu nhiều trang thì thêm React Router
import icReact from '../../assets/cong-nghe/react.svg';
import icVite from '../../assets/cong-nghe/vite.svg';
import icTailwind from '../../assets/cong-nghe/tailwindcss.svg';
import icJs from '../../assets/cong-nghe/javascript.svg';
import icRouter from '../../assets/cong-nghe/reactrouter.svg';

const LOGO = {
    react: { anh: icReact, mau: '#0a7ea4' },
    vite: { anh: icVite, mau: '#646cff' },
    tailwind: { anh: icTailwind, mau: '#06b6d4' },
    js: { anh: icJs, mau: '#e8c800' },
    router: { anh: icRouter, mau: '#ca4245' },
};

function BieuTuong({ k }) {
    const l = LOGO[k];
    if (!l) {
        // Responsive: máy tính + điện thoại
        return (
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="#475569" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="5" width="14" height="10" rx="1.5" />
                <path d="M5 18h8" />
                <rect x="17" y="8" width="5.5" height="10" rx="1.2" />
            </svg>
        );
    }
    // Ảnh SVG nhỏ được Vite nhúng thẳng dạng data URI nên phải bọc ngoặc kép
    const mask = `url("${l.anh}") center / contain no-repeat`;
    return <span aria-hidden="true" className="block h-7 w-7" style={{ background: l.mau, WebkitMask: mask, mask }} />;
}

function CongNgheMau({ mau }) {
    const nhieuTrang = mau.loai !== 'landing-page';
    const ds = [
        { k: 'react', ten: 'React', mo: 'Giao diện theo component' },
        { k: 'vite', ten: 'Vite', mo: 'Chạy và build siêu nhanh' },
        { k: 'tailwind', ten: 'Tailwind CSS', mo: 'Đổi màu, chỉnh kiểu dễ dàng' },
        { k: 'js', ten: 'JavaScript', mo: 'Mã nguồn dễ đọc, dễ sửa' },
        ...(nhieuTrang ? [{ k: 'router', ten: 'React Router', mo: 'Chuyển trang mượt' }] : []),
        { k: 'responsive', ten: 'Responsive', mo: 'Đẹp trên máy tính & điện thoại' },
    ];
    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-24">
            <h2 className="text-lg font-extrabold text-[#1d4ed8]">Công nghệ sử dụng</h2>
            <p className="mt-1 text-sm text-slate-500">Mẫu được xây dựng bằng các công cụ phổ biến, dễ tìm tài liệu và người hỗ trợ.</p>
            <ul className="mt-4 grid grid-cols-2 gap-3">
                {ds.map((c) => (
                    <li key={c.k} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100 transition hover:bg-white hover:ring-slate-200">
                        <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-white ring-1 ring-slate-200">
                            <BieuTuong k={c.k} />
                        </span>
                        <span className="min-w-0">
                            <span className="block text-sm font-bold text-slate-800">{c.ten}</span>
                            <span className="block text-xs leading-snug text-slate-500">{c.mo}</span>
                        </span>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default CongNgheMau;
