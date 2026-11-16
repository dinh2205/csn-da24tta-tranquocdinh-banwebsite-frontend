// Màu dùng chung cho các trang quản trị (tông sáng: nền xám rất nhạt, thẻ trắng, điểm nhấn xanh dương)

// Khung thẻ: nền trắng, viền xám mảnh, bóng mềm
export const THE = 'rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgb(15_23_42/0.04),0_10px_28px_-16px_rgb(15_23_42/0.18)]';

// Ô nhập / ô chọn
export const O_NHAP = 'rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20';

// Nhãn trạng thái yêu cầu dịch vụ / phiếu hỗ trợ (nhan: viên nhãn, chu: màu số đếm)
export const MAU_TT = {
    'cho-bao-gia': { nhan: 'bg-amber-100 text-amber-700', chu: 'text-amber-600' },
    'da-bao-gia': { nhan: 'bg-sky-100 text-sky-700', chu: 'text-sky-600' },
    'cho-coc': { nhan: 'bg-orange-100 text-orange-700', chu: 'text-orange-600' },
    'dang-lam': { nhan: 'bg-violet-100 text-violet-700', chu: 'text-violet-600' },
    'hoan-thanh': { nhan: 'bg-emerald-100 text-emerald-700', chu: 'text-emerald-600' },
    'tu-choi': { nhan: 'bg-rose-100 text-rose-700', chu: 'text-rose-600' },
    'da-huy': { nhan: 'bg-slate-100 text-slate-500', chu: 'text-slate-500' },
    // Phiếu hỗ trợ
    'cho-ho-tro': { nhan: 'bg-amber-100 text-amber-700', chu: 'text-amber-600' },
    'dang-xu-ly': { nhan: 'bg-violet-100 text-violet-700', chu: 'text-violet-600' },
    'da-tra-loi': { nhan: 'bg-sky-100 text-sky-700', chu: 'text-sky-600' },
    'da-dong': { nhan: 'bg-emerald-100 text-emerald-700', chu: 'text-emerald-600' },
};
export const layMauTT = (id) => MAU_TT[id] ?? MAU_TT['da-huy'];
