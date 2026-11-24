import { useState } from 'react';

// Ô XÁC MINH "Tôi không phải là người máy" (tự vẽ, không dùng logo / dịch vụ reCAPTCHA của Google).
// Bấm ô vuông: vòng xoay ~0,9 giây rồi hiện dấu tích xanh (daXacMinh = true). Bấm khi đã tích thì bỏ tích.
// Chỉ là bước xác nhận trên giao diện (chạy thử, không có máy chủ chấm điểm bot như reCAPTCHA thật)
// daXacMinh / onDoi: trạng thái do trang cha giữ; loi: chuỗi lỗi (vd chưa tích mà bấm đăng nhập)
function XacMinhNguoi({ daXacMinh, onDoi, loi }) {
    const [dangXet, setDangXet] = useState(false);
    const bam = () => {
        if (dangXet) return;
        if (daXacMinh) return onDoi(false);
        setDangXet(true);
        setTimeout(() => {
            setDangXet(false);
            onDoi(true);
        }, 900);
    };

    return (
        <div>
            <div className={`flex items-center justify-between gap-3 rounded-xl border bg-white/[0.06] px-4 py-3 transition ${loi ? 'border-red-400/70' : daXacMinh ? 'border-emerald-400/50' : 'border-white/10'}`}>
                <button type="button" role="checkbox" aria-checked={daXacMinh} onClick={bam} className="flex items-center gap-3 text-left">
                    <span
                        className={`flex h-7 w-7 flex-none items-center justify-center rounded-md border-2 transition ${
                            daXacMinh ? 'border-emerald-400 bg-emerald-400/15' : dangXet ? 'border-transparent' : 'border-slate-400 bg-white/90 hover:border-sky-400'
                        }`}
                    >
                        {dangXet ? (
                            <span className="h-6 w-6 animate-spin rounded-full border-[3px] border-sky-400 border-t-transparent" aria-hidden="true" />
                        ) : daXacMinh ? (
                            <svg viewBox="0 0 24 24" className="h-5 w-5 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M5 12l5 5L20 7" />
                            </svg>
                        ) : null}
                    </span>
                    <span className="text-sm font-medium text-slate-200">{dangXet ? 'Đang xác minh...' : 'Tôi không phải là người máy'}</span>
                </button>
                {/* Biểu tượng khiên bảo vệ (tự vẽ) + chữ nhỏ */}
                <span className="flex flex-none flex-col items-center text-[9px] leading-tight text-slate-400">
                    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
                        <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5Z" fill="#1d4ed8" />
                        <path d="M12 2v20c4.6-1.6 8-6 8-11V5Z" fill="#38bdf8" />
                        <path d="M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Bảo mật
                </span>
            </div>
            {loi && <p className="mt-1 text-xs text-red-300">{loi}</p>}
        </div>
    );
}

export default XacMinhNguoi;
