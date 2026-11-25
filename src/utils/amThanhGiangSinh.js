// ÂM THANH GIÁNG SINH: tự tạo bằng Web Audio (không dùng file ghi âm nên không lo bản quyền).
//   hoHoHo()      : tiếng cười "Hô hô hô" trầm của ông già Noel (giọng tổng hợp: âm "o" + hơi thở "h")
//   nhacGiangSinh(): đoạn điệp khúc "Jingle Bells" (giai điệu 1857, đã hết bản quyền) kiểu hộp nhạc (không còn tiếng chuông lắc đều nhịp)
//   chaoGiangSinh(): hô hô hô rồi tới nhạc. Trả về hàm dừng.
// Trình duyệt chỉ cho phát sau khi người dùng bấm, nên gọi trong sự kiện bấm (vd bấm banner Giáng Sinh)
let ctx = null;
let tong = null;
const layCtx = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx || ctx.state === 'closed') {
        ctx = new AC();
        tong = ctx.createGain();
        tong.gain.value = 0.9;
        tong.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
};

// 1 tiếng "Hô" lúc t: hơi thở (nhiễu) ngắn + nguyên âm "o" (sóng răng cưa qua 2 bộ lọc formant ~ 450 Hz, 850 Hz), cao độ trầm rơi xuống
const ho = (c, t, f0) => {
    const dai = 0.32;
    // hơi "h"
    const n = c.createBuffer(1, c.sampleRate * 0.12, c.sampleRate);
    const d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.5;
    const tho = c.createBufferSource();
    tho.buffer = n;
    const locTho = c.createBiquadFilter();
    locTho.type = 'bandpass';
    locTho.frequency.value = 1200;
    const gTho = c.createGain();
    gTho.gain.setValueAtTime(0.0001, t);
    gTho.gain.exponentialRampToValueAtTime(0.12, t + 0.03);
    gTho.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
    tho.connect(locTho).connect(gTho).connect(tong);
    tho.start(t);
    // nguyên âm "o"
    const o = c.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(f0, t + 0.05);
    o.frequency.exponentialRampToValueAtTime(f0 * 0.78, t + dai);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.5, t + 0.1);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dai);
    [[450, 6, 1], [850, 8, 0.45], [2600, 10, 0.08]].forEach(([f, q, k]) => {
        const loc = c.createBiquadFilter();
        loc.type = 'bandpass';
        loc.frequency.value = f;
        loc.Q.value = q;
        const gk = c.createGain();
        gk.gain.value = k;
        o.connect(loc).connect(gk).connect(g);
    });
    g.connect(tong);
    o.start(t + 0.05);
    o.stop(t + dai + 0.05);
};

export const hoHoHo = (batDau) => {
    const c = layCtx();
    if (!c) return 0;
    const t = batDau ?? c.currentTime + 0.05;
    [118, 112, 104].forEach((f, i) => ho(c, t + i * 0.42, f));
    return t + 3 * 0.42;
};

// Nốt hộp nhạc
const not = (c, t, f, dai) => {
    [[f, 0.11], [f * 2, 0.035]].forEach(([tanSo, to]) => {
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = 'sine';
        o.frequency.value = tanSo;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(to, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.35, dai * 1.4));
        o.connect(g).connect(tong);
        o.start(t);
        o.stop(t + dai * 1.5 + 0.1);
    });
};

const N = { C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
// Điệp khúc Jingle Bells: [nốt, phách]
const BAI = [
    ['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['E5', 1], ['E5', 2],
    ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
    ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5], ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
    ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
];
const PHACH = 0.24;

export const nhacGiangSinh = (batDau) => {
    const c = layCtx();
    if (!c) return;
    let t = batDau ?? c.currentTime + 0.05;
    BAI.forEach(([n, p]) => {
        not(c, t, N[n], p * PHACH);
        t += p * PHACH;
    });
};

export const chaoGiangSinh = () => {
    const c = layCtx();
    if (!c) return () => {};
    const sau = hoHoHo();
    nhacGiangSinh(sau + 0.25);
    return dungAmThanh;
};

// Dừng mọi âm thanh đang phát (đóng ngữ cảnh, lần sau tạo lại)
export const dungAmThanh = () => {
    if (!ctx) return;
    tong?.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
    const cu = ctx;
    ctx = null;
    setTimeout(() => cu.close().catch(() => {}), 200);
};
