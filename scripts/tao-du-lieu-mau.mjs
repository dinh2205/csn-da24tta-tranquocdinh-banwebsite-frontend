// TẠO DỮ LIỆU MẪU cho trang quản trị (bán mẫu website), giai đoạn 01/10/2026 – 05/12/2026 19:00 (giờ VN, +07:00).
// Chạy:  node scripts/tao-du-lieu-mau.mjs
// Ghi 8 file JSON vào scripts/du-lieu-mau-admin/ và in bảng kiểm tra. Có seed cố định nên chạy lại ra đúng dữ liệu cũ.
//
// Nguyên tắc: lượt bán / doanh thu của mẫu KHÔNG lưu sẵn ở templates, chỉ tính từ order_items của đơn đã thanh toán.
// Danh sách 89 mẫu (id, tên, danh mục, ngày đăng) lấy từ src/data/mau/mauWeb.js để khớp với web.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const GOC = join(dirname(fileURLToPath(import.meta.url)), '..');
const THU_MUC_RA = join(GOC, 'scripts/du-lieu-mau-admin');

// ---------- Ngẫu nhiên có seed (mulberry32) ----------
let hat = 20261205;
const rnd = () => {
    hat |= 0;
    hat = (hat + 0x6d2b79f5) | 0;
    let t = Math.imul(hat ^ (hat >>> 15), 1 | hat);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const soNgau = (a, b) => a + Math.floor(rnd() * (b - a + 1)); // số nguyên trong [a, b]
const chon = (ds) => ds[Math.floor(rnd() * ds.length)];
const chonTrongSo = (ds, trongSo) => {
    const tong = trongSo.reduce((t, w) => t + w, 0);
    let x = rnd() * tong;
    for (let i = 0; i < ds.length; i++) if ((x -= trongSo[i]) < 0) return ds[i];
    return ds.at(-1);
};

// ---------- Thời gian (giờ VN) ----------
const PHUT = 60000;
const GIO = 60 * PHUT;
const NGAY = 24 * GIO;
const vn = (s) => new Date(`${s}+07:00`).getTime(); // '2026-10-01T00:00:00' → ms
const BAT_DAU = vn('2026-10-01T00:00:00');
const KET_THUC = vn('2026-12-05T19:00:00'); // không có bản ghi nào sau mốc này
const iso = (ms) => {
    const d = new Date(ms + 7 * GIO);
    return `${d.toISOString().slice(0, 19)}+07:00`;
};
const ngayVN = (ms) => iso(ms).slice(0, 10);
const gioVN = (ms) => new Date(ms + 7 * GIO).getUTCHours();
const dauNgay = (ms) => vn(`${ngayVN(ms)}T00:00:00`);

// ---------- 1. TEMPLATES ----------
const DANH_MUC = {
    'landing-page': 'Landing page',
    'gioi-thieu': 'Website giới thiệu',
    'ban-hang': 'Website bán hàng',
    'tin-tuc': 'Tin tức',
    portfolio: 'Portfolio',
    'admin-dashboard': 'Admin dashboard',
};
const nguonMau = readFileSync(join(GOC, 'src/data/mau/mauWeb.js'), 'utf8');
const reMau = /\{\s*\n\s*id: '([^']+)',\s*\n\s*ten: '([^']+)',[\s\S]*?loai: '([^']+)',[\s\S]*?gia: (\d+)[\s\S]*?ngayTao: '([^']+)'/g;
const templates = [];
for (let m; (m = reMau.exec(nguonMau)); ) {
    const [, id, ten, loai, gia, ngayTao] = m;
    // Giá niêm yết: 300.000 – 1.500.000 đ, bội số 50.000
    const gia50 = Math.min(1500000, Math.max(300000, Math.round(Number(gia) / 50000) * 50000));
    templates.push({
        id,
        name: ten,
        category: DANH_MUC[loai],
        list_price: gia50,
        ngay_tao_web: ngayTao,
    });
}
// Ngày đăng: giữ THỨ TỰ trước sau như trên web nhưng rải hợp lý (trên web 75/89 mẫu ghi tháng 11 → tháng 10 gần như không có mẫu để bán):
// 58 mẫu đăng 01/05 – 30/09/2026 (trước kỳ), 31 mẫu đăng trong kỳ 01/10 – 25/11/2026
{
    const theoNgay = [...templates].sort((a, b) => a.ngay_tao_web.localeCompare(b.ngay_tao_web) || a.id.localeCompare(b.id));
    const SO_TRUOC_KY = 58;
    const rai = (tu, den, n) => Array.from({ length: n }, () => vn(`${tu}T00:00:00`) + rnd() * (vn(`${den}T00:00:00`) - vn(`${tu}T00:00:00`))).sort((a, b) => a - b);
    const moc = [...rai('2026-05-01', '2026-09-30', SO_TRUOC_KY), ...rai('2026-10-01', '2026-11-25', theoNgay.length - SO_TRUOC_KY)];
    theoNgay.forEach((t, i) => {
        t.published_at = iso(dauNgay(moc[i]) + soNgau(8 * 60, 20 * 60) * PHUT);
        delete t.ngay_tao_web;
    });
}
if (templates.length !== 89) throw new Error(`Cần 89 mẫu, đọc được ${templates.length}`);
const tmById = Object.fromEntries(templates.map((t) => [t.id, t]));
const lucDang = (t) => new Date(t.published_at).getTime();

// Độ "hot": xếp hạng ngẫu nhiên, trọng số kiểu Zipf → top 10 mẫu chiếm ~40% lượt bán
const xepHot = [...templates].sort(() => rnd() - 0.5);
const MU_HOT = Number(process.env.MU_HOT ?? 0.7);
const hot = Object.fromEntries(xepHot.map((t, i) => [t.id, 1 / Math.pow(i + 1, MU_HOT)]));
// ~37% mẫu "nguội": không nhận đơn mới trong 30 ngày gần nhất (chọn trong nửa ít hot)
const MOC_30_NGAY = KET_THUC - 30 * NGAY;
// (mẫu đăng trước kỳ, ít hot): đăng lâu mà gần đây không ai mua mới đúng là mẫu ế
const nguoi = new Set(xepHot.slice(30).filter((t) => lucDang(t) < BAT_DAU).sort(() => rnd() - 0.5).slice(0, 33).map((t) => t.id));

// ---------- 2. PROMOTIONS ----------
const promotions = [
    { id: 'KM2010', code: 'MUNG2010', name: 'Mừng 20/10', start_at: iso(vn('2026-10-15T00:00:00')), end_at: iso(vn('2026-10-20T23:59:59')), discount_percent: 20, max_discount_percent: 20 },
    { id: 'KM1111', code: 'SALE1111', name: 'Siêu sale 11/11', start_at: iso(vn('2026-11-09T00:00:00')), end_at: iso(vn('2026-11-11T23:59:59')), discount_percent: 30, max_discount_percent: 30 },
    { id: 'KMBF', code: 'BLACKFRIDAY', name: 'Black Friday', start_at: iso(vn('2026-11-20T00:00:00')), end_at: iso(vn('2026-11-30T23:59:59')), discount_percent: 50, max_discount_percent: 50 },
    // Giáng Sinh: mỗi mẫu giảm khác nhau, tối đa 50%
    { id: 'KMXMAS', code: 'NOEL2026', name: 'Giáng Sinh', start_at: iso(vn('2026-12-01T00:00:00')), end_at: iso(vn('2026-12-26T23:59:59')), discount_percent: null, max_discount_percent: 50 },
];
const kmTai = (ms) => promotions.find((p) => ms >= new Date(p.start_at).getTime() && ms <= new Date(p.end_at).getTime());
const giamXmas = Object.fromEntries(templates.map((t) => [t.id, chon([20, 30, 40, 50])]));
const phanTramGiam = (km, idMau) => (km.id === 'KMXMAS' ? giamXmas[idMau] : km.discount_percent);

// ---------- 3. CUSTOMERS + ORDERS ----------
const HO = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Huỳnh', 'Phan', 'Vũ', 'Võ', 'Đặng', 'Bùi', 'Đỗ', 'Hồ', 'Ngô', 'Dương', 'Lý'];
const DEM = ['Văn', 'Thị', 'Minh', 'Thanh', 'Ngọc', 'Quốc', 'Gia', 'Hoài', 'Thu', 'Hữu', 'Khánh', 'Bảo', 'Anh', 'Đức'];
const TEN = ['An', 'Bình', 'Châu', 'Dũng', 'Giang', 'Hà', 'Hải', 'Hạnh', 'Hiếu', 'Hoa', 'Hùng', 'Huy', 'Khoa', 'Lan', 'Linh', 'Long', 'Mai', 'My', 'Nam', 'Nga', 'Nhi', 'Phong', 'Phúc', 'Quân', 'Quỳnh', 'Sơn', 'Tâm', 'Thảo', 'Thịnh', 'Trang', 'Trí', 'Tú', 'Tuấn', 'Uyên', 'Vy', 'Yến'];
const khongDau = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();

const SO_KHACH = 90;
const SO_DON = 160;
// ~20% khách mua từ 2 lần: 18 khách quen chia nhau phần đơn còn lại
const SO_KHACH_QUEN = 18;
const luotDonKhach = Array.from({ length: SO_KHACH }, (_, i) => (i < SO_KHACH_QUEN ? 2 : 1));
for (let du = SO_DON - luotDonKhach.reduce((t, x) => t + x, 0); du > 0; du--) luotDonKhach[soNgau(0, SO_KHACH_QUEN - 1)]++;

// Thời điểm tạo đơn: theo "mật độ" từng ngày (tăng rõ trong đợt KM), giờ 8h–23h
const cacNgay = [];
for (let d = BAT_DAU; d < KET_THUC; d += NGAY) cacNgay.push(d);
const matDo = (d) => {
    const km = kmTai(d + 12 * GIO);
    return km ? { KM2010: 3.2, KM1111: 4.5, KMBF: 3.6, KMXMAS: 2.6 }[km.id] : 1;
};
// 6 đơn chờ thanh toán: đều tạo trong 24h gần nhất. Còn lại rải theo mật độ, trước mốc 24h
const SO_CHO = 6;
const lucTaoDon = [];
const MOC_24H = KET_THUC - 24 * GIO;
for (let i = 0; i < SO_CHO; i++) lucTaoDon.push(MOC_24H + soNgau(30, 23 * 60) * PHUT);
const ngayCoTheTao = cacNgay.filter((d) => d + 8 * GIO < MOC_24H);
while (lucTaoDon.length < SO_DON) {
    const d = chonTrongSo(ngayCoTheTao, ngayCoTheTao.map(matDo));
    const ms = d + soNgau(8 * 60, 22 * 60 + 59) * PHUT + soNgau(0, 59) * 1000;
    if (ms < MOC_24H) lucTaoDon.push(ms);
}
// Giữ đúng giờ 8h–23h cho đơn trong 24h gần nhất
for (let i = 0; i < SO_CHO; i++) {
    const h = gioVN(lucTaoDon[i]);
    if (h < 8 || h > 22) lucTaoDon[i] = dauNgay(lucTaoDon[i]) + soNgau(8 * 60, 18 * 60) * PHUT;
    if (lucTaoDon[i] <= MOC_24H || lucTaoDon[i] > KET_THUC - 10 * PHUT) lucTaoDon[i] = KET_THUC - soNgau(15, 9 * 60) * PHUT;
}
lucTaoDon.sort((a, b) => a - b);

// Gán đơn cho khách: xáo thứ tự rồi trải lượt đơn
const hangDoiKhach = luotDonKhach.flatMap((n, k) => Array(n).fill(k)).sort(() => rnd() - 0.5);

// Trạng thái: đơn trong 24h gần nhất = chờ thanh toán; còn lại ~85% paid / ~8% hủy / ~3% hoàn tiền (theo tổng 160 đơn)
const conLai = SO_DON - SO_CHO; // 154
const soHuy = Math.round(SO_DON * 0.08); // 13
const soHoan = Math.round(SO_DON * 0.03); // 5
const trangThaiConLai = [...Array(soHuy).fill('cancelled'), ...Array(soHoan).fill('refunded'), ...Array(conLai - soHuy - soHoan).fill('paid')].sort(() => rnd() - 0.5);

const orders = [];
const order_items = [];
const coDon30Tam = new Set(); // mẫu đã có đơn trong 30 ngày gần nhất (lúc đang tạo đơn)
let tt = 0;
lucTaoDon.forEach((ms, i) => {
    const ma = `M${String(i + 1).padStart(4, '0')}`;
    const choThanhToan = ms > MOC_24H;
    const trangThai = choThanhToan ? 'pending' : trangThaiConLai[tt++];
    // Mẫu được chọn: đã đăng trước lúc tạo đơn; mẫu "nguội" không nhận đơn trong 30 ngày gần nhất; nặng theo độ hot
    const coThe = templates.filter((t) => lucDang(t) < ms && !(nguoi.has(t.id) && ms >= MOC_30_NGAY));
    const soMau = rnd() < 0.2 ? 2 : 1;
    const daChon = [];
    // 30 ngày gần nhất: hay chọn mẫu (không nguội) chưa có đơn nào trong 30 ngày → chỉ nhóm mẫu nguội (~37%) là không có đơn
    const chuaCo30 = ms >= MOC_30_NGAY ? coThe.filter((t) => !coDon30Tam.has(t.id)) : [];
    while (daChon.length < soMau) {
        const nhom = chuaCo30.length && rnd() < 0.55 ? chuaCo30 : coThe;
        const t = chonTrongSo(nhom, nhom.map((x) => hot[x.id]));
        if (!daChon.includes(t)) daChon.push(t);
    }
    // Mã KM: chỉ khi đơn nằm trong thời gian chiến dịch (đa số đơn trong đợt dùng mã)
    const km = kmTai(ms);
    const dungKM = km && rnd() < 0.85 ? km : null;
    let subtotal = 0;
    let discount = 0;
    daChon.forEach((t, j) => {
        const giam = dungKM ? Math.round((t.list_price * phanTramGiam(dungKM, t.id)) / 100 / 1000) * 1000 : 0;
        subtotal += t.list_price;
        discount += giam;
        if (ms >= MOC_30_NGAY) coDon30Tam.add(t.id);
        order_items.push({ id: `${ma}-${j + 1}`, order_id: ma, template_id: t.id, list_price: t.list_price, discount: giam, final_price: t.list_price - giam });
    });
    const don = {
        id: ma,
        customer_id: null, // gán bên dưới
        created_at: iso(ms),
        status: trangThai,
        promotion_id: dungKM?.id ?? null,
        promotion_code: dungKM?.code ?? null,
        subtotal,
        discount,
        total: subtotal - discount,
        payment_method: chon(['chuyen_khoan_qr', 'chuyen_khoan_qr', 'chuyen_khoan_qr', 'vi_dien_tu']),
        paid_at: null,
        cancelled_at: null,
        refunded_at: null,
    };
    if (trangThai === 'paid' || trangThai === 'refunded') don.paid_at = iso(Math.min(ms + soNgau(1, 180) * PHUT, KET_THUC));
    if (trangThai === 'refunded') don.refunded_at = iso(Math.min(new Date(don.paid_at).getTime() + soNgau(6, 72) * GIO, KET_THUC));
    if (trangThai === 'cancelled') don.cancelled_at = iso(Math.min(ms + soNgau(30, 48 * 60) * PHUT, KET_THUC));
    orders.push(don);
});

// Khách: tên, email, sđt giả (đuôi example.com, đầu số 0900); ngày tạo <= ngày đơn đầu tiên
const customers = Array.from({ length: SO_KHACH }, (_, k) => {
    const hoTen = `${chon(HO)} ${chon(DEM)} ${chon(TEN)}`;
    return {
        id: `KH${String(k + 1).padStart(3, '0')}`,
        full_name: hoTen,
        email: `${khongDau(hoTen).split(' ').reverse().join('.')}${k + 1}@example.com`,
        phone: `0900${String(100000 + k * 37).slice(-6)}`,
        source: chonTrongSo(['facebook', 'google', 'zalo', 'truc_tiep'], [38, 30, 22, 10]),
        created_at: null,
    };
});
orders.forEach((o, i) => (o.customer_id = customers[hangDoiKhach[i]].id));
customers.forEach((c) => {
    const dau = Math.min(...orders.filter((o) => o.customer_id === c.id).map((o) => new Date(o.created_at).getTime()));
    c.created_at = iso(Math.max(BAT_DAU, dau - soNgau(0, 20 * 24 * 60) * PHUT));
});

// ---------- 4. TEMPLATE_VIEWS_DAILY ----------
// Lượt xem tính ngược từ số đơn đã thanh toán: tỷ lệ (đơn paid chứa mẫu)/(lượt xem) trong 0,3%–5% (mục tiêu ~0,8%–3%),
// rải theo ngày (từ ngày đăng), ngày KM nhiều hơn, mỗi ngày 0–60 lượt
const paidIds = new Set(orders.filter((o) => o.status === 'paid').map((o) => o.id));
const donPaidCuaMau = (id) => new Set(order_items.filter((it) => it.template_id === id && paidIds.has(it.order_id)).map((it) => it.order_id)).size;
const donCuaMau = (id) => new Set(order_items.filter((it) => it.template_id === id).map((it) => it.order_id)).size;
const template_views_daily = [];
templates.forEach((t) => {
    const ngayMau = cacNgay.filter((d) => d + NGAY > lucDang(t));
    const paid = donPaidCuaMau(t.id);
    const tyLe = 0.008 + rnd() * 0.022; // 0,8% – 3%
    const muc = paid ? Math.ceil(paid / tyLe) : soNgau(ngayMau.length * 2, ngayMau.length * 9);
    const tong = Math.max(muc, donCuaMau(t.id) + 1, Math.ceil(paid / 0.05));
    const trongSo = ngayMau.map((d) => matDo(d) * (0.6 + rnd() * 0.8));
    const tongTS = trongSo.reduce((a, b) => a + b, 0);
    let views = trongSo.map((w) => Math.min(60, Math.round((tong * w) / tongTS)));
    // Bù phần thiếu do làm tròn / chặn 60 vào các ngày còn chỗ
    for (let thieu = tong - views.reduce((a, b) => a + b, 0), vong = 0; thieu > 0 && vong < 10000; vong++) {
        const i = soNgau(0, views.length - 1);
        if (views[i] < 60) { views[i]++; thieu--; }
    }
    ngayMau.forEach((d, i) => template_views_daily.push({ template_id: t.id, date: ngayVN(d), views: views[i] }));
});

// ---------- 5. CONTACT_REQUESTS (~40) ----------
const LOAI_LH = ['mua_mau', 'ho_tro_sau_mua', 'cai_dat', 'tuy_bien', 'hop_tac'];
const GHI_CHU = {
    mua_mau: ['Mẫu này có bản tiếng Anh không?', 'Muốn xem demo trên điện thoại trước khi mua.', 'Có giảm thêm nếu mua 2 mẫu không?'],
    ho_tro_sau_mua: ['Không tải được file mã nguồn, báo lỗi hết hạn link.', 'Đã thanh toán nhưng chưa nhận được mã nguồn.', 'Mở index.html bị trắng trang.'],
    cai_dat: ['Nhờ hỗ trợ gắn tên miền riêng và hosting.', 'Cần đưa web lên Vercel giúp mình.'],
    tuy_bien: ['Muốn đổi màu chủ đạo và thêm trang tuyển dụng.', 'Cần thêm form đặt lịch vào trang chủ.'],
    hop_tac: ['Bên mình là agency nhỏ, xin báo giá sỉ.', 'Muốn hợp tác bán mẫu theo hoa hồng.'],
};
const MOC_3_NGAY = KET_THUC - 3 * NGAY;
const contact_requests = [];
for (let i = 0; i < 40; i++) {
    // 7 yêu cầu trong 3 ngày gần nhất (5 cái còn "mới"), còn lại rải trong kỳ
    const ms = i < 7 ? MOC_3_NGAY + soNgau(60, 3 * 24 * 60 - 60) * PHUT : BAT_DAU + soNgau(0, Math.floor((MOC_3_NGAY - BAT_DAU) / PHUT)) * PHUT;
    const loai = chon(LOAI_LH);
    const hoTen = `${chon(HO)} ${chon(DEM)} ${chon(TEN)}`;
    contact_requests.push({ created_ms: ms, loai, hoTen, moi: i < 5 });
}
contact_requests.sort((a, b) => a.created_ms - b.created_ms);
const contactOut = contact_requests.map((x, i) => {
    const contacted = x.moi ? null : Math.min(x.created_ms + soNgau(10, 2 * 24 * 60) * PHUT, KET_THUC);
    return {
        id: `LH${String(i + 1).padStart(3, '0')}`,
        full_name: x.hoTen,
        phone: `0900${String(500000 + i * 41).slice(-6)}`,
        email: rnd() < 0.7 ? `${khongDau(x.hoTen).split(' ').reverse().join('.')}.lh${i + 1}@example.com` : null,
        type: x.loai,
        template_id: x.loai === 'hop_tac' || x.loai === 'cai_dat' ? null : chon(templates).id,
        note: chon(GHI_CHU[x.loai]),
        created_at: iso(x.created_ms),
        status: x.moi ? 'moi' : 'da_lien_he',
        contacted_at: contacted ? iso(Math.max(contacted, x.created_ms + PHUT)) : null,
    };
});

// ---------- 6. SUPPORT_CHATS (~60) ----------
const CHU_DE = ['Hỏi về mẫu', 'Lỗi tải mã nguồn', 'Thanh toán', 'Chỉnh sửa giao diện', 'Đưa web lên mạng', 'Mã giảm giá'];
const NGAY_CUOI = dauNgay(KET_THUC); // 05/12 00:00
const support_chats = [];
for (let i = 0; i < 60; i++) {
    const chuaTraLoi = i < 3; // 3 cuộc chưa trả lời, đều trong ngày 05/12
    const ms = chuaTraLoi
        ? NGAY_CUOI + soNgau(9 * 60, 18 * 60 + 30) * PHUT
        : BAT_DAU + soNgau(8 * 60, Math.floor((NGAY_CUOI - BAT_DAU) / PHUT) - 60) * PHUT;
    const coKhach = rnd() < 0.6;
    const kh = coKhach ? chon(customers) : null;
    const traLoi = chuaTraLoi ? null : ms + (rnd() < 0.7 ? soNgau(5, 60) : soNgau(61, 360)) * PHUT;
    support_chats.push({
        first_message_ms: ms,
        customer_id: kh?.id ?? null,
        full_name: kh?.full_name ?? `${chon(HO)} ${chon(DEM)} ${chon(TEN)}`,
        topic: chon(CHU_DE),
        first_reply_ms: traLoi && traLoi < KET_THUC ? traLoi : null,
    });
}
support_chats.sort((a, b) => a.first_message_ms - b.first_message_ms);
const chatOut = support_chats.map((c, i) => {
    const soTin = c.first_reply_ms ? soNgau(2, 12) : 1;
    const cuoi = c.first_reply_ms ? Math.min(c.first_reply_ms + soNgau(0, 3 * 24 * 60) * PHUT, KET_THUC) : c.first_message_ms;
    return {
        id: `PH${String(i + 1).padStart(3, '0')}`,
        customer_id: c.customer_id,
        full_name: c.full_name,
        topic: c.topic,
        first_message_at: iso(c.first_message_ms),
        first_reply_at: c.first_reply_ms ? iso(c.first_reply_ms) : null,
        last_message_at: iso(cuoi),
        message_count: soTin,
        status: !c.first_reply_ms ? 'cho_tra_loi' : rnd() < 0.75 ? 'da_giai_quyet' : 'dang_xu_ly',
    };
});

// ---------- GHI FILE ----------
const ra = { templates, template_views_daily, customers, orders, order_items, promotions, contact_requests: contactOut, support_chats: chatOut };
mkdirSync(THU_MUC_RA, { recursive: true });
for (const [ten, du] of Object.entries(ra)) writeFileSync(join(THU_MUC_RA, `${ten}.json`), JSON.stringify(du, null, 2) + '\n');

// ---------- BẢNG KIỂM TRA ----------
const vnd = (v) => `${v.toLocaleString('vi-VN')} đ`;
const loi = [];
const kiem = (dk, cau) => !dk && loi.push(cau);
const itemsPaid = order_items.filter((it) => paidIds.has(it.order_id));
const ordersPaid = orders.filter((o) => o.status === 'paid');

const dtMau = {};
itemsPaid.forEach((it) => (dtMau[it.template_id] = (dtMau[it.template_id] ?? 0) + it.final_price));
const dtDanhMuc = {};
itemsPaid.forEach((it) => {
    const dm = tmById[it.template_id].category;
    dtDanhMuc[dm] = (dtDanhMuc[dm] ?? 0) + it.final_price;
});
const tongTheoMau = Object.values(dtMau).reduce((a, b) => a + b, 0);
const tongTheoDanhMuc = Object.values(dtDanhMuc).reduce((a, b) => a + b, 0);
const tongTheoDon = ordersPaid.reduce((a, o) => a + o.total, 0);

console.log('\n=== DOANH THU (chỉ đơn đã thanh toán) ===');
console.table({ 'Theo mẫu': vnd(tongTheoMau), 'Theo danh mục': vnd(tongTheoDanhMuc), 'Theo đơn': vnd(tongTheoDon) });
kiem(tongTheoMau === tongTheoDanhMuc && tongTheoDanhMuc === tongTheoDon, 'Tổng doanh thu theo mẫu / danh mục / đơn không khớp');

console.log('=== DOANH THU THEO DANH MỤC ===');
console.table(Object.fromEntries(Object.entries(dtDanhMuc).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, vnd(v)])));

console.log('=== DOANH THU THEO THÁNG (theo ngày thanh toán) ===');
const thang = { 'T10/2026': 0, 'T11/2026': 0, 'T12/2026': 0 };
ordersPaid.forEach((o) => (thang[`T${Number(o.paid_at.slice(5, 7))}/2026`] += o.total));
console.table(Object.fromEntries(Object.entries(thang).map(([k, v]) => [k, vnd(v)])));
kiem(Object.values(thang).reduce((a, b) => a + b, 0) === tongTheoDon, 'Tổng doanh thu theo tháng không khớp');

console.log('=== SỐ ĐƠN THEO TRẠNG THÁI ===');
const theoTT = {};
orders.forEach((o) => (theoTT[o.status] = (theoTT[o.status] ?? 0) + 1));
console.table(Object.fromEntries(Object.entries(theoTT).map(([k, v]) => [k, `${v} đơn (${((v / orders.length) * 100).toFixed(1)}%)`])));

// Ràng buộc khác
const tatCaMoc = [
    ...templates.map((t) => t.published_at),
    ...customers.map((c) => c.created_at),
    ...orders.flatMap((o) => [o.created_at, o.paid_at, o.cancelled_at, o.refunded_at]),
    ...contactOut.flatMap((x) => [x.created_at, x.contacted_at]),
    ...chatOut.flatMap((c) => [c.first_message_at, c.first_reply_at, c.last_message_at]),
].filter(Boolean);
kiem(tatCaMoc.every((s) => new Date(s).getTime() <= KET_THUC), 'Có bản ghi sau 05/12/2026 19:00');
kiem(template_views_daily.every((v) => v.date <= '2026-12-05' && v.views >= 0 && v.views <= 60), 'Lượt xem ngày ngoài 0–60 hoặc sau 05/12');
kiem(template_views_daily.every((v) => v.date >= tmById[v.template_id].published_at.slice(0, 10)), 'Có lượt xem trước ngày đăng mẫu');
kiem(orders.every((o, i) => i === 0 || o.created_at >= orders[i - 1].created_at), 'Mã đơn không tăng theo thời gian tạo');
kiem(orders.every((o) => { const h = gioVN(new Date(o.created_at).getTime()); return h >= 8 && h <= 23; }), 'Có đơn tạo ngoài 8h–23h');
kiem(orders.every((o) => !o.paid_at || o.paid_at >= o.created_at), 'paid_at < created_at');
kiem(orders.every((o) => o.total === o.subtotal - o.discount), 'total ≠ subtotal − discount');
kiem(orders.every((o) => o.total === order_items.filter((it) => it.order_id === o.id).reduce((a, it) => a + it.final_price, 0)), 'Tổng final_price ≠ orders.total');
kiem(orders.every((o) => { const n = order_items.filter((it) => it.order_id === o.id).length; return n >= 1 && n <= 2; }), 'Đơn không có 1–2 mẫu');
kiem(orders.filter((o) => o.status === 'pending').every((o) => new Date(o.created_at).getTime() > MOC_24H), 'Có đơn chờ thanh toán cũ hơn 24h');
kiem(orders.filter((o) => o.promotion_id).every((o) => kmTai(new Date(o.created_at).getTime())?.id === o.promotion_id), 'Đơn dùng mã KM ngoài thời gian chiến dịch');
kiem(order_items.every((it) => new Date(orders.find((o) => o.id === it.order_id).created_at).getTime() > lucDang(tmById[it.template_id])), 'Có đơn mua mẫu trước ngày đăng');
kiem(customers.every((c) => orders.filter((o) => o.customer_id === c.id).every((o) => c.created_at <= o.created_at)), 'Khách tạo sau đơn đầu tiên');
kiem(contactOut.every((x) => !x.contacted_at || x.contacted_at > x.created_at), 'contacted_at <= created_at');
kiem(contactOut.filter((x) => x.status === 'moi').every((x) => new Date(x.created_at).getTime() > MOC_3_NGAY), 'Yêu cầu "mới" cũ hơn 3 ngày');
kiem(chatOut.every((c) => !c.first_reply_at || c.first_reply_at > c.first_message_at), 'first_reply_at <= first_message_at');
kiem(chatOut.filter((c) => !c.first_reply_at).every((c) => c.first_message_at.startsWith('2026-12-05')), 'Cuộc chưa trả lời không thuộc ngày 05/12');

// Phân bố
const luotMau = {};
itemsPaid.forEach((it) => (luotMau[it.template_id] = (luotMau[it.template_id] ?? 0) + 1));
const luotSapXep = Object.values(luotMau).sort((a, b) => b - a);
const top10 = luotSapXep.slice(0, 10).reduce((a, b) => a + b, 0) / itemsPaid.length;
const coDon30 = new Set(order_items.filter((it) => new Date(orders.find((o) => o.id === it.order_id).created_at).getTime() >= MOC_30_NGAY).map((it) => it.template_id));
const khongDon30 = templates.filter((t) => !coDon30.has(t.id)).length / templates.length;
const xemMau = {};
template_views_daily.forEach((v) => (xemMau[v.template_id] = (xemMau[v.template_id] ?? 0) + v.views));
const tyLeCD = templates.filter((t) => donPaidCuaMau(t.id) > 0).map((t) => donPaidCuaMau(t.id) / xemMau[t.id]);
const khachLapLai = customers.filter((c) => orders.filter((o) => o.customer_id === c.id).length >= 2).length / customers.length;
kiem(templates.every((t) => donCuaMau(t.id) < xemMau[t.id]), 'Có mẫu số đơn >= lượt xem');
kiem(tyLeCD.every((x) => x >= 0.003 && x <= 0.05), 'Tỷ lệ chuyển đổi ngoài 0,3%–5%');

console.log('=== PHÂN BỐ ===');
console.table({
    'Mẫu / khách / đơn / dòng đơn': `${templates.length} / ${customers.length} / ${orders.length} / ${order_items.length}`,
    'Top 10 mẫu chiếm (lượt bán paid)': `${(top10 * 100).toFixed(1)}%`,
    'Mẫu không có đơn trong 30 ngày': `${(khongDon30 * 100).toFixed(1)}%`,
    'Tỷ lệ đơn paid / lượt xem (min – max)': `${(Math.min(...tyLeCD) * 100).toFixed(2)}% – ${(Math.max(...tyLeCD) * 100).toFixed(2)}%`,
    'Khách mua từ 2 lần': `${(khachLapLai * 100).toFixed(1)}%`,
    'Đơn có mã KM': `${orders.filter((o) => o.promotion_id).length}`,
    'Yêu cầu liên hệ (mới)': `${contactOut.length} (${contactOut.filter((x) => x.status === 'moi').length})`,
    'Cuộc chat (chưa trả lời)': `${chatOut.length} (${chatOut.filter((c) => !c.first_reply_at).length})`,
});

if (loi.length) {
    console.error('\n✗ KHÔNG ĐẠT:\n- ' + loi.join('\n- '));
    process.exit(1);
}
console.log(`\n✓ Đạt mọi ràng buộc. Đã ghi 8 file vào ${THU_MUC_RA}`);
