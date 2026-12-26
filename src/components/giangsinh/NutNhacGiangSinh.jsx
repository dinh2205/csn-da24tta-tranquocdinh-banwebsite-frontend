import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useCheDoLe } from '../../utils/ngayle/cheDoNoel';
import { chaoGiangSinh, daTatTieng, datTatTieng, dungAmThanh, roiGiangSinh } from '../../utils/amthanh/amThanhGiangSinh';

function NutNhacGiangSinh({ chung = false }) {
    const le = useCheDoLe();
    const tenNhac = le === 'tet' ? 'nhạc Tết' : 'nhạc Giáng Sinh';
    const [tatTieng, setTatTieng] = useState(daTatTieng);
    useEffect(() => {
        chaoGiangSinh();
        return () => roiGiangSinh();
    }, [le]);
    const doiTieng = (e) => {
        e.stopPropagation();
        const moi = !tatTieng;
        setTatTieng(moi);
        datTatTieng(moi);
        if (moi) dungAmThanh();
        else chaoGiangSinh();
    };
    if (!chung && le) return null;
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
