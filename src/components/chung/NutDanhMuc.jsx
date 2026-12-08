import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { loaiList } from '../../data/danhmuc';
import { cheDoLe, UU_DAI_CUA_LE } from '../../utils/cheDoNoel';

// Icon từng loại mẫu trong khung xổ
const ICON_MAC_DINH = 'M4 5h16v14H4zM4 9h16';
const ICON_LOAI = {
  'landing-page': ICON_MAC_DINH,
  'gioi-thieu': 'M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 10h4a1 1 0 0 1 1 1v10M2 21h20M8 8h3M8 12h3M8 16h3',
  'ban-hang': 'M3 4h2l2.4 11h10.2L20 8H6.2M9 20h.01M17 20h.01',
  'tin-tuc': 'M5 4h12v16H7a2 2 0 0 1-2-2V4ZM17 8h2v10a2 2 0 0 1-2 2M8 8h6M8 12h6M8 16h4',
  portfolio: 'M4 5h16v14H4zM8.5 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM20 15l-5-5-9 9',
  'admin-dashboard': 'M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z',
};

// Nút "Danh mục" góc trái thanh menu: bấm xổ danh sách loại mẫu; bấm ra ngoài hoặc Esc thì đóng
function NutDanhMuc() {
  const [mo, setMo] = useState(false);
  const khung = useRef(null);

  useEffect(() => {
    if (!mo) return;
    const bamNgoai = (e) => !khung.current?.contains(e.target) && setMo(false);
    const bamEsc = (e) => e.key === 'Escape' && setMo(false);
    document.addEventListener('mousedown', bamNgoai);
    document.addEventListener('keydown', bamEsc);
    return () => {
      document.removeEventListener('mousedown', bamNgoai);
      document.removeEventListener('keydown', bamEsc);
    };
  }, [mo]);

  return (
    <div ref={khung} className="relative justify-self-start">
      <button
        type="button"
        onClick={() => setMo(!mo)}
        aria-expanded={mo}
        aria-haspopup="menu"
        className="flex items-center gap-2.5 rounded-full lg:whitespace-nowrap bg-gradient-to-r from-[#1a8cf0] to-[#0b5fd6] py-1 pl-1 pr-4 text-[15px] font-bold text-white shadow-md shadow-black/25 transition duration-200 hover:-translate-y-px hover:from-[#2a9df4] hover:to-[#0f6fe6] hover:shadow-[0_4px_16px_rgba(56,189,248,0.5)]"
      >
        {/* Icon trong ô tròn sáng */}
        <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-white/20">
          <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
            <rect x="1" y="1" width="8" height="8" rx="2.2" />
            <rect x="11" y="1" width="8" height="8" rx="2.2" />
            <rect x="1" y="11" width="8" height="8" rx="2.2" />
            <rect x="11" y="11" width="8" height="8" rx="2.2" />
          </svg>
        </span>
        Danh mục
        <svg viewBox="0 0 24 24" className={`h-4 w-4 flex-none transition duration-200 ${mo ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {mo && (
        // mt-2.5 bằng phần đệm của thanh menu: khung xổ bám sát mép dưới thanh, cùng kiểu menu tài khoản
        <div role="menu" className="menu-danh-muc tb-truot absolute left-0 top-full mt-2.5 w-64 border-t-2 border-cyan-400 bg-[#0b1f4d] py-1.5 shadow-xl shadow-black/30">
          {loaiList.map((l) => (
            <Link
              key={l.id}
              // Đang chế độ Noel / Tết: giữ nguyên chế độ (kèm ?uudai=), chỉ lọc thêm loại mẫu
              to={`/mau-website?loai=${l.id}${cheDoLe() ? `&uudai=${UU_DAI_CUA_LE[cheDoLe()]}` : ''}`}
              role="menuitem"
              onClick={() => {
                setMo(false);
                // Đang ở giữa / cuối trang (vd đang lướt danh sách mẫu) thì cuộn lên đầu trang để thấy ngay danh mục vừa chọn
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-blue-100 transition hover:bg-blue-600 hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 flex-none" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={ICON_LOAI[l.id] ?? ICON_MAC_DINH} />
              </svg>
              {l.ten}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default NutDanhMuc;
