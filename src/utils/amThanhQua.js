// ÂM THANH MỞ QUÀ (thiệp chọn quà tri ân): tự tạo bằng Web Audio, không dùng file nhạc nên không lo bản quyền.
//   lacHop()  : tiếng lạch cạch khi hộp quà rung lắc (các nhịp tiếng gõ ngắn)
//   bungQua() : tiếng "bụp" khi nắp bung + chuỗi chuông leng keng đi lên (ta-da)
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

// Rung lắc trong khoảng `giay` giây: các tiếng gõ dồn dập dần
export const lacHop = (giay = 1.6) => {
    const c = layCtx();
    if (!c) return;
    const t0 = c.currentTime + 0.02;
    let t = 0;
    let khoang = 0.16;
    while (t < giay) {
        go(c, t0 + t, 0.18 + Math.random() * 0.12);
        t += khoang;
        khoang = Math.max(0.06, khoang * 0.9);
    }
};

// Nắp bung: tiếng bụp trầm + chuỗi chuông đi lên C–E–G–C
export const bungQua = () => {
    const c = layCtx();
    if (!c) return;
    const t = c.currentTime + 0.02;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(220, t);
    o.frequency.exponentialRampToValueAtTime(60, t + 0.18);
    g.gain.setValueAtTime(0.35, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    o.connect(g).connect(c.destination);
    o.start(t);
    o.stop(t + 0.25);
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => chuong(c, t + 0.12 + i * 0.09, f, 0.1, i === 3 ? 1.4 : 0.7));
};
