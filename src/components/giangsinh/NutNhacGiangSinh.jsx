import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useCheDoLe } from '../../utils/cheDoNoel';
import { chaoGiangSinh, daTatTieng, datTatTieng, dungAmThanh, roiGiangSinh } from '../../utils/amThanhGiangSinh';

// NÚT LOA GIÁNG SINH nổi góc dưới trái (trang chi tiết mẫu Giáng Sinh, giỏ hàng có mẫu Giáng Sinh):
// mở trang là phát nhạc Jingle Bells (nếu chưa tắt tiếng), rời trang thì dừng. Bấm để tắt / bật, nhớ lựa chọn trên máy.
// Trình duyệt có thể chặn tự phát khi khách chưa bấm gì trên web: khi đó bấm nút loa là nghe.
// chung: nút đặt ở đầu trang (hiện khi bật chế độ Noel / Tết chung). Nút riêng của trang tự ẩn khi chế độ chung đang bật (tránh 2 nút)
function NutNhacGiangSinh({ chung = false }) {
    const le = useCheDoLe();
    const tenNhac = le === 'tet' ? 'nhạc Tết' : 'nhạc Giáng Sinh';
    const [tatTieng, setTatTieng] = useState(daTatTieng);
    useEffect(() => {
        chaoGiangSinh();
        return () => roiGiangSinh();
    }, [le]);
    // Nút loa CHỈ tắt / bật nhạc, không đụng tới chế độ Noel (chặn sự kiện bấm lan ra công tắc Noel)
    const doiTieng = (e) => {
        e.stopPropagation();
        const moi = !tatTieng;
        setTatTieng(moi);
        datTatTieng(moi);
        if (moi) dungAmThanh();
        else chaoGiangSinh();
    };
    if (!chung && le) return null;
    // Gắn thẳng vào <body> để luôn nằm góc dưới trái màn hình (không bị kẹt trong đầu trang)
    return createPortal(
        <button
            type="button"
            onClick={doiTieng}
            aria-pressed={!tatTieng}
            aria-label={`${tatTieng ? 'Bật' : 'Tắt'} ${tenNhac}`}
            title={tatTieng ? 'Bật nhạc' : 'Tắt nhạc'}
            className="fixed bottom-5 left-5 z-60 flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg ring-2 ring-white/70 transition hover:scale-105"
            style={{ background: tatTieng ? '#64748b' : '#dc2626' }}
        >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5 6 9H2v6h4l5 4V5Z" fill="currentColor" />
                {tatTieng ? <path d="m23 9-6 6M17 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />}
            </svg>
        </button>,
        document.body
    );
}

export default NutNhacGiangSinh;
