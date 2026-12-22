import { useRef } from 'react';

const dinhDangNgay = (v) => (v ? v.split('-').reverse().join('/') : '');
const ICON = {
    date: 'M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z',
    time: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2',
};

function ONgayGio({ kieu = 'date', value, onChange, className = '', placeholder, ...conLai }) {
    const o = useRef(null);
    const moBang = () => {
        try {
            o.current?.showPicker();
        } catch {
            o.current?.focus();
        }
    };
    const chu = kieu === 'date' ? dinhDangNgay(value) : value;
    return (
        <div className={`relative flex cursor-pointer items-center justify-between gap-2 ${className}`} onClick={moBang}>
            <span className={`truncate tabular-nums ${chu ? '' : 'text-slate-400'}`}>{chu || placeholder || (kieu === 'date' ? 'dd/mm/yyyy' : '--:--')}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 flex-none opacity-70" aria-hidden="true">
                <path d={ICON[kieu]} />
            </svg>
            <input
                ref={o}
                type={kieu}
                value={value}
                onChange={onChange}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                {...conLai}
            />
        </div>
    );
}

export default ONgayGio;
