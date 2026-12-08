// ÂM THANH MỞ QUÀ (thiệp chọn quà tri ân): tự tạo bằng Web Audio, không dùng file nhạc nên không lo bản quyền.
//   moHopQua() : tiếng bật nhẹ + hợp âm chuông êm khi nắp hộp quà mở
// Chỉ phát sau khi người dùng bấm (trình duyệt cho phép vì nằm trong sự kiện bấm nút "Nhận").
let ctx = null;
const layCtx = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) ctx = new AC();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
};

// 1 tiếng gõ gỗ ngắn (nhiễu lọc dải) lúc t
const go = (c, t, to = 0.25) => {
    const n = c.createBuffer(1, c.sampleRate * 0.06, c.sampleRate);
    const d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
    const src = c.createBufferSource();
    src.buffer = n;
    const loc = c.createBiquadFilter();
    loc.type = 'bandpass';
    loc.frequency.value = 900 + Math.random() * 600;
    loc.Q.value = 3;
    const g = c.createGain();
    g.gain.value = to;
    src.connect(loc).connect(g).connect(c.destination);
    src.start(t);
};

// 1 nốt chuông lúc t
const chuong = (c, t, tanSo, to = 0.12, dai = 0.9) => {
    [[tanSo, 1], [tanSo * 2.01, 0.35], [tanSo * 3, 0.15]].forEach(([f, k]) => {
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = 'sine';
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(to * k, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dai);
        o.connect(g).connect(c.destination);
        o.start(t);
        o.stop(t + dai + 0.05);
    });
};

// TIẾNG MỞ HỘP QUÀ: tiếng "bụp" nhẹ lúc giấy bắn ra + hợp âm chuông êm ngân dài
export const moHopQua = () => {
    const c = layCtx();
    if (!c) return;
    const t = c.currentTime + 0.02;
    const o = c.createOscillator();
    const g = c.createGain();
    o.frequency.setValueAtTime(220, t + 0.1);
    o.frequency.exponentialRampToValueAtTime(60, t + 0.24);
    g.gain.setValueAtTime(0.0001, t + 0.1);
    g.gain.exponentialRampToValueAtTime(0.3, t + 0.11);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    o.connect(g).connect(c.destination);
    o.start(t + 0.1);
    o.stop(t + 0.3);
    go(c, t + 0.1, 0.3);
    [392, 523.25, 659.25].forEach((f, i) => chuong(c, t + i * 0.16, f, 0.06, 2.2));
};

// TIẾNG MỞ LÁ THƯ (bấm phong bì thiệp): tiếng giấy sột soạt ngắn + chuỗi chuông lấp lánh đi lên kiểu đàn hạc (lãng mạn)
export const moLaThu = () => {
    const c = layCtx();
    if (!c) return;
    const t = c.currentTime + 0.02;
    // giấy sột soạt: nhiễu lọc dải cao, tắt nhanh
    const n = c.createBuffer(1, c.sampleRate * 0.25, c.sampleRate);
    const d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2;
    const s = c.createBufferSource();
    s.buffer = n;
    const loc = c.createBiquadFilter();
    loc.type = 'bandpass';
    loc.frequency.value = 3200;
    loc.Q.value = 0.8;
    const g = c.createGain();
    g.gain.value = 0.18;
    s.connect(loc).connect(g).connect(c.destination);
    s.start(t);
    // đàn hạc lấp lánh: C6 E6 G6 B6 D7 G7, mỗi nốt cách 70ms, ngân dài
    [1046.5, 1318.5, 1568, 1975.5, 2349.3, 3136].forEach((f, i) => chuong(c, t + 0.15 + i * 0.07, f, 0.07, 1.6));
};

// TIẾNG THANH TOÁN "KA-CHING" (màn hình đặt hàng xong): tiếng ngăn kéo két tiền bật ra + vài tiếng xu leng keng + chuông trong vang 2 nốt
export const tingThanhToan = () => {
    const c = layCtx();
    if (!c) return;
    const t = c.currentTime + 0.03;
    // "ka": ngăn kéo bật, tiếng gõ kim loại ngắn
    go(c, t, 0.35);
    go(c, t + 0.05, 0.22);
    // xu leng keng: các nốt cao rất ngắn, lệch nhịp
    [2637, 3136, 2794, 3520, 2960].forEach((f, i) => chuong(c, t + 0.06 + i * 0.035, f, 0.035, 0.18));
    // "ching": chuông 2 nốt vang dài (E6 rồi B6)
    chuong(c, t + 0.16, 1318.5, 0.12, 0.6);
    chuong(c, t + 0.26, 1975.5, 0.13, 1.5);
};

// TIẾNG CHỌN QUÀ (bấm 1 combo ở thiệp tri ân): tiếng "bóc" bong bóng vui + chuỗi 3 nốt chuông lấp lánh đi lên + tiếng "vút" nhẹ
export const chonQua = () => {
    const c = layCtx();
    if (!c) return;
    const t = c.currentTime + 0.02;
    // "bóc": sine trượt cao độ lên nhanh
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(300, t);
    o.frequency.exponentialRampToValueAtTime(900, t + 0.08);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.22, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o.connect(g).connect(c.destination);
    o.start(t);
    o.stop(t + 0.15);
    // lấp lánh: G6 – C7 – E7
    [1568, 2093, 2637].forEach((f, i) => chuong(c, t + 0.07 + i * 0.06, f, 0.06, i === 2 ? 0.9 : 0.4));
};
