// Mảnh dùng chung cho các trang danh sách quản trị (Đơn hàng, Yêu cầu dịch vụ):
//  - OThongKe: ô số liệu (nhãn chữ hoa, số to, dòng phụ, vạch màu dưới đáy)
//  - AnhChuCai: ảnh tròn chữ cái cuối của tên, màu theo tên
//  - TabLoc: dãy tab lọc kèm số đếm, tab đang chọn nổi lên
//  - PhanTrangGon: "1–10 trong 152" + nút Trước / Sau

export function OThongKe({ ten, so, phu, mauSo = 'text-slate-900', mauVach = 'bg-blue-500' }) {
    return (
        <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgb(15_23_42/0.04),0_10px_28px_-16px_rgb(15_23_42/0.18)] sm:p-6">
            <p className="truncate text-xs font-semibold uppercase tracking-wider text-slate-500">{ten}</p>
            <p className={`mt-2 truncate text-3xl font-extrabold tracking-tight ${mauSo}`}>{so}</p>
            {phu && <p className="mt-1.5 truncate text-sm text-slate-500">{phu}</p>}
            <span className={`absolute inset-x-6 bottom-0 h-1 rounded-t-full ${mauVach}`} aria-hidden="true" />
        </div>
    );
}

const MAU_AVT = ['bg-emerald-500', 'bg-rose-500', 'bg-amber-500', 'bg-violet-500', 'bg-blue-500', 'bg-cyan-500', 'bg-indigo-500', 'bg-teal-500'];
export function AnhChuCai({ ten = '' }) {
    const chu = ten.trim().split(/\s+/).pop()?.[0]?.toUpperCase() ?? '?';
    const mau = MAU_AVT[[...ten].reduce((t, c) => t + c.charCodeAt(0), 0) % MAU_AVT.length];
    return (
        <span className={`flex h-9 w-9 flex-none items-center justify-center rounded-full text-sm font-bold text-white ${mau}`} aria-hidden="true">
            {chu}
        </span>
    );
}

// ds: [{ id, ten, so }]
export function TabLoc({ ds, chon, onChon, nhan = 'Lọc' }) {
    return (
        <div role="group" aria-label={nhan} className="flex max-w-full gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 text-sm font-semibold [scrollbar-width:none]">
            {ds.map((t) => (
                <button
                    key={t.id || 'tat-ca'}
                    type="button"
                    aria-pressed={chon === t.id}
                    onClick={() => onChon(t.id)}
                    className={`flex-none whitespace-nowrap rounded-lg px-3.5 py-2 transition ${chon === t.id ? 'bg-white text-slate-900 shadow' : 'text-slate-500 hover:text-slate-900'}`}
                >
                    {t.ten}
                    {t.so !== undefined && ` (${t.so})`}
                </button>
            ))}
        </div>
    );
}

export function PhanTrangGon({ trang, soTrang, tong, soDong, tenDuLieu, onDoi }) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-3 text-sm text-slate-500 sm:px-6">
            <span>
                {tong === 0 ? 0 : (trang - 1) * soDong + 1}–{Math.min(trang * soDong, tong)} trong {tong} {tenDuLieu}
            </span>
            {soTrang > 1 && (
                <span className="flex items-center gap-1">
                    <button type="button" disabled={trang === 1} onClick={() => onDoi(trang - 1)} className="rounded-lg border border-slate-200 px-3 py-1.5 transition hover:bg-slate-50 disabled:opacity-40">
                        ‹ Trước
                    </button>
                    <span className="px-2">
                        {trang}/{soTrang}
                    </span>
                    <button type="button" disabled={trang === soTrang} onClick={() => onDoi(trang + 1)} className="rounded-lg border border-slate-200 px-3 py-1.5 transition hover:bg-slate-50 disabled:opacity-40">
                        Sau ›
                    </button>
                </span>
            )}
        </div>
    );
}
