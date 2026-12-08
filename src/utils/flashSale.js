import { laFlashSale } from './nhanMau';

// Lượt xem mẫu (số lần mở trang chi tiết) và cách chọn mẫu cho Flash Sale.
// Chưa có backend nên lượt xem chỉ đếm trên trình duyệt đang dùng; trình duyệt chặn bộ nhớ thì coi như chưa có lượt xem
const KHOA_LUOT_XEM = 'wd_luot_xem';
const KHOA_DOT_FLASH = 'wd_dot_flash';

// Mỗi đợt Flash Sale (hết 0 giờ đêm là hết đợt) luôn đúng 5 mẫu, vừa 1 hàng thẻ trên máy tính
const SO_MAU_MOI_DOT = 5;

export const docLuotXem = () => {
    try {
        return JSON.parse(localStorage.getItem(KHOA_LUOT_XEM)) ?? {};
    } catch {
        return {};
    }
};

// Lượt xem dùng để xếp Mẫu nổi bật ở trang chủ: lượt xem có sẵn cố định theo mẫu (như luotBanCoSan, tính từ mã mẫu và lượt bán)
// cộng lượt xem thật trên trình duyệt này. Mẫu quản trị tự thêm (không có tuThuMuc) chỉ tính lượt xem thật, bắt đầu từ 0
export const tinhLuotXem = (mau, luotXemThat = docLuotXem()) => {
    const that = luotXemThat[mau.id] ?? 0;
    if (!mau.tuThuMuc) return that;
    const bam = [...mau.id].reduce((t, c) => (t * 31 + c.charCodeAt(0)) % 1000, 7);
    return 120 + (bam % 380) + (mau.luotBanCoSan ?? 0) * 18 + that;
};

// Lượt xem ở trang quản trị: lượt xem mẫu 50–159 (cố định theo mã mẫu, cùng cỡ với số đơn để tỷ lệ xem → mua hợp lý) + lượt xem thật.
// Không cộng theo luotBanCoSan vì quản trị chỉ tính lượt bán từ đơn hàng
export const luotXemQuanTri = (mau, luotXemThat = docLuotXem()) => {
    const that = luotXemThat[mau.id] ?? 0;
    if (!mau.tuThuMuc) return that;
    return 50 + ([...mau.id].reduce((t, c) => (t * 31 + c.charCodeAt(0)) % 1000, 7) % 110) + that;
};

// Ghi 1 lượt xem khi mở trang chi tiết hoặc trang Xem demo.
// Mỗi mẫu chỉ tính 1 lần trong 1 phiên (tab đang mở): xem chi tiết rồi bấm Xem demo, tải lại trang
// hay React chạy effect 2 lần ở chế độ dev đều không cộng thêm
const KHOA_DA_XEM = 'wd_da_xem_phien';
const daXemTam = new Set(); // dự phòng khi trình duyệt chặn sessionStorage
export const ghiLuotXem = (id) => {
    try {
        const daXem = JSON.parse(sessionStorage.getItem(KHOA_DA_XEM)) ?? [];
        if (daXem.includes(id)) return;
        sessionStorage.setItem(KHOA_DA_XEM, JSON.stringify([...daXem, id]));
    } catch {
        if (daXemTam.has(id)) return;
        daXemTam.add(id);
    }
    try {
        const luotXem = docLuotXem();
        localStorage.setItem(KHOA_LUOT_XEM, JSON.stringify({ ...luotXem, [id]: (luotXem[id] ?? 0) + 1 }));
    } catch {
        // bỏ qua: không lưu được thì không đếm
    }
};

// Đợt đang chạy: { ngay, ids }. Lưu lại để trong đợt luôn cố định 5 mẫu, tải lại trang không đổi. boNhoTam: dùng khi trình duyệt chặn bộ nhớ
let boNhoTam = null;

const docDot = () => {
    try {
        return JSON.parse(localStorage.getItem(KHOA_DOT_FLASH)) ?? boNhoTam;
    } catch {
        return boNhoTam;
    }
};

const ghiDot = (dot) => {
    boNhoTam = dot;
    try {
        localStorage.setItem(KHOA_DOT_FLASH, JSON.stringify(dot));
    } catch {
        // bỏ qua: đã giữ ở boNhoTam
    }
};

// Bốc đợt mới: ưu tiên mẫu chưa có trong đợt trước, rồi ngẫu nhiên nhưng mẫu ít người mua, ít người xem dễ được chọn hơn
const bocDotMoi = (dsMau, idDotTruoc) => {
    const luotXem = docLuotXem();
    const banNhieuNhat = Math.max(1, ...dsMau.map((m) => m.luotBanCoSan ?? 0));
    const xemNhieuNhat = Math.max(1, ...dsMau.map((m) => luotXem[m.id] ?? 0));
    const doNoiTieng = (m) => (m.luotBanCoSan ?? 0) / banNhieuNhat + (luotXem[m.id] ?? 0) / xemNhieuNhat;
    const diem = new Map(dsMau.map((m) => [m.id, Math.random() * (1 + doNoiTieng(m))]));

    return [...dsMau]
        .sort((a, b) => idDotTruoc.has(a.id) - idDotTruoc.has(b.id) || diem.get(a.id) - diem.get(b.id))
        .slice(0, SO_MAU_MOI_DOT)
        .map((m) => m.id);
};

// Lấy 5 mẫu của đợt hôm nay từ các mẫu đủ điều kiện; quản trị ẩn / đổi giá làm đợt thiếu mẫu thì bốc lại
const layIdDotHomNay = (dsMau) => {
    const d = new Date();
    const ngay = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    const dot = docDot();
    const conDung = dot?.ngay === ngay && dot.ids.length === Math.min(SO_MAU_MOI_DOT, dsMau.length) && dot.ids.every((id) => dsMau.some((m) => m.id === id));
    if (conDung) return new Set(dot.ids);

    const ids = bocDotMoi(dsMau, new Set(dot?.ids));
    ghiDot({ ngay, ids });
    return new Set(ids);
};

// Mẫu đủ điều kiện Flash Sale nhưng không nằm trong đợt này thì về giá gốc, mất khung sự kiện.
// Áp khi đọc dữ liệu mẫu nên mọi trang, giỏ hàng, thanh toán đều theo. giaDaNghi: giá khai báo, để trang quản trị sửa không làm mất giảm giá của mẫu
export const apGiaFlash = (ds) => {
    const idDot = layIdDotHomNay(ds.filter((m) => !m.daAn && laFlashSale(m)));
    return ds.map((m) => (laFlashSale(m) && !idDot.has(m.id) ? { ...m, gia: m.giaGoc, giaGoc: null, giaDaNghi: { gia: m.gia, giaGoc: m.giaGoc } } : m));
};
