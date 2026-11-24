import { Link } from 'react-router-dom';
import logo from '../../assets/logo-website-design.webp';

// Link footer: trang#id phần / câu hỏi (CuonTrang.jsx cuộn tới đúng chỗ)
const cot = [
  {
    tieuDe: 'Về chúng tôi',
    muc: [
      ['Giới thiệu', '/gioi-thieu'],
      ['Đội ngũ của chúng tôi', '/gioi-thieu#ve-chung-toi'],
      ['Hướng dẫn mua mẫu', '/gioi-thieu#huong-dan-mua'],
      ['Hỏi đáp nhanh', '/gioi-thieu#hoi-dap'],
      ['Văn phòng', '/lien-he'],
      ['Liên hệ', '/lien-he'],
    ],
  },
  {
    tieuDe: 'Hỗ trợ khách hàng',
    muc: [
      ['Thanh toán & hóa đơn', '/ho-tro#hoi-thanh-toan'],
      ['Tải xuống & cài đặt', '/ho-tro#video-huong-dan'],
      ['Yêu cầu chỉnh sửa mẫu', '/ho-tro#dich-vu'],
      ['Câu hỏi thường gặp', '/ho-tro#cau-hoi'],
    ],
  },
  {
    tieuDe: 'Chính sách',
    muc: [
      ['Chính sách bảo mật', '/ho-tro#hoi-bao-mat'],
      ['Điều khoản sử dụng', '/ho-tro#hoi-dieu-khoan'],
      ['Bản quyền & giấy phép', '/ho-tro#hoi-ban-quyen'],
      ['Chính sách hoàn tiền', '/ho-tro#hoi-hoan-tien'],
    ],
  },
];

// Icon nét mảnh cho dòng liên hệ
function Icon({ d }) {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 flex-none text-[#4fd8ff]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const LIEN_HE = [
  { icon: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z', noiDung: '327 Bùi Hữu Nghĩa, Khóm Long Đại, Phường Long Đức, Tỉnh Vĩnh Long' },
  { icon: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z', noiDung: (<><b className="font-bold text-white">0989 264 583</b> <span className="text-blue-200/70">(8:00 – 22:00)</span></>), href: 'tel:0989264583' },
  { icon: 'M4 6h16v12H4zM4 7l8 6 8-6', noiDung: 'quocdinhvta@gmail.com', href: 'mailto:quocdinhvta@gmail.com' },
];

// FOOTER (cảm hứng footer 2 nửa): trái = khối xanh dương đậm của web (logo, giới thiệu, liên hệ có icon),
// mép phải cắt chéo với 2 vạch màu nhấn (xanh ngọc + vàng cam như logo); phải = nền trắng, 3 cột link,
// tiêu đề chữ xanh in hoa + gạch nhấn vàng. Dưới cùng: dải navy đậm ghi bản quyền
const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-white text-sm leading-relaxed">
      <div className="relative grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        {/* Nửa trái: nền xanh dương đậm, cắt chéo ở mép phải (máy tính) */}
        <div className="relative">
          {/* 3 lớp cùng 1 đường cắt chéo, xếp chồng: vàng cam (dưới cùng, lệch phải nhiều) → xanh dương → xanh dương đậm (trên) */}
          <div className="absolute inset-y-0 left-0 right-[-1.75rem] z-0 hidden bg-[#f7b733] lg:block lg:[clip-path:polygon(0_0,100%_0,92%_100%,0_100%)]" aria-hidden="true" />
          <div className="absolute inset-y-0 left-0 right-[-0.875rem] z-[1] hidden bg-[#2563eb] lg:block lg:[clip-path:polygon(0_0,100%_0,92%_100%,0_100%)]" aria-hidden="true" />
          <div className="absolute inset-0 z-[2] bg-[#08245e] lg:[clip-path:polygon(0_0,100%_0,92%_100%,0_100%)]" aria-hidden="true" />
          <div className="relative z-[3] px-6 py-12 sm:px-10 lg:py-14 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-24">
            <Link to="/" className="inline-flex items-center gap-3">
              <img src={logo} alt="Website Design" width="480" height="199" loading="lazy" className="h-14 w-auto" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#f7b733]">Mẫu website đẹp</span>
            </Link>
            <p className="mt-5 max-w-md text-[15px] text-blue-100">
              Nền tảng cung cấp mẫu website chuyên nghiệp cho doanh nghiệp, cửa hàng và cá nhân. Chọn mẫu, xem demo trên mọi thiết bị và nhận mã nguồn ngay sau khi thanh toán.
            </p>
            <ul className="mt-6 space-y-3 text-[15px] text-blue-50">
              {LIEN_HE.map((l, i) => (
                <li key={i} className="flex gap-3">
                  <Icon d={l.icon} />
                  {l.href ? (
                    <a href={l.href} className="transition hover:text-[#4fd8ff]">{l.noiDung}</a>
                  ) : (
                    <span>{l.noiDung}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Nửa phải: nền trắng, 3 cột link */}
        <div className="grid gap-10 px-6 py-12 sm:grid-cols-3 sm:px-10 lg:py-14 lg:pl-16 lg:pr-[max(2.5rem,calc((100vw-80rem)/2+1.5rem))]">
          {cot.map((c) => (
            <div key={c.tieuDe}>
              <h4 className="relative border-b border-slate-200 pb-3 text-sm font-extrabold uppercase tracking-wide text-[#08245e]">
                {c.tieuDe}
                <span className="absolute -bottom-px left-0 h-1 w-10 rounded-full bg-[#f7b733]" aria-hidden="true" />
              </h4>
              <ul className="mt-5 space-y-3 text-[15px] text-slate-600">
                {c.muc.map(([ten, to]) => (
                  <li key={ten}>
                    <Link to={to} className="transition hover:pl-1 hover:text-[#1863ff]">
                      {ten}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Dải bản quyền */}
      <div className="bg-[#051a45] px-6 py-4 text-center text-blue-100">
        © 2026 <b className="font-extrabold text-[#f7b733]">Website Design</b> · Đồ án Thiết kế frontend cho hệ thống bán website
      </div>
    </footer>
  );
};

export default Footer;
