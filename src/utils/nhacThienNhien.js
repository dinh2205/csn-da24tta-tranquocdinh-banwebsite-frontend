// NHẠC DẠO THIÊN NHIÊN (thiệp tri ân VIP – bãi cỏ dưới trời đêm): tự tạo bằng Web Audio, không dùng file ghi âm.
//   - nền: hợp âm đệm rất nhẹ (sóng sine, lọc thấp) đổi chậm 4 hợp âm, vang mềm
//   - giai điệu: vài nốt đàn hạc / chuông gió thưa thớt, ngẫu nhiên trong âm giai ngũ cung
//   - tiếng chim hót líu lo lâu lâu + tiếng gió thoảng (nhiễu lọc dải, lên xuống chậm)
// batNhacThienNhien() trả về hàm tắt (nhỏ dần rồi dừng)
let ctx = null;
let tong = null;
let henGio = [];

const NGU_CUNG = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
const HOP_AM = [
    [261.63, 329.63, 392],
    [220, 261.63, 329.63],
    [174.61, 220, 261.63],
    [196, 246.94, 293.66],
];

const den = (c, t, f, dai, to) => {
    const o = c.createOscillator();
    const g = c.createGain();
    const loc = c.createBiquadFilter();
    o.type = 'sine';
    o.frequency.value = f;
    loc.type = 'lowpass';
    loc.frequency.value = 900;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(to, t + dai * 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dai);
    o.connect(loc).connect(g).connect(tong);
    o.start(t);
    o.stop(t + dai + 0.1);
};

const hac = (c, t, f) => {
    [[f, 0.05], [f * 2, 0.012]].forEach(([tanSo, to]) => {
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = 'triangle';
        o.frequency.value = tanSo;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(to, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
        o.connect(g).connect(tong);
        o.start(t);
        o.stop(t + 2.5);
    });
};

// 1 tiếng chim: vài tiếng "chíp" lướt cao độ nhanh
const chim = (c, t) => {
    const so = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < so; i++) {
        const t0 = t + i * (0.11 + Math.random() * 0.06);
        const o = c.createOscillator();
        const g = c.createGain();
        const f = 2600 + Math.random() * 1400;
        o.type = 'sine';
        o.frequency.setValueAtTime(f, t0);
        o.frequency.exponentialRampToValueAtTime(f * (1.25 + Math.random() * 0.3), t0 + 0.06);
        o.frequency.exponentialRampToValueAtTime(f * 0.9, t0 + 0.09);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.018, t0 + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.1);
        o.connect(g).connect(tong);
        o.start(t0);
        o.stop(t0 + 0.12);
    }
};

// Gió thoảng: nhiễu trắng lọc dải, âm lượng lên xuống chậm
const gio = (c) => {
    const dai = 8;
    const n = c.createBuffer(1, c.sampleRate * dai, c.sampleRate);
    const d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource();
    s.buffer = n;
    s.loop = true;
    const loc = c.createBiquadFilter();
    loc.type = 'bandpass';
    loc.frequency.value = 500;
    loc.Q.value = 0.7;
    const g = c.createGain();
    g.gain.value = 0.012;
    const lfo = c.createOscillator();
    const lfoG = c.createGain();
    lfo.frequency.value = 0.08;
    lfoG.gain.value = 0.009;
    lfo.connect(lfoG).connect(g.gain);
    s.connect(loc).connect(g).connect(tong);
    s.start();
    lfo.start();
};

export const batNhacThienNhien = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return () => {};
    if (ctx) return tatNhacThienNhien;
    ctx = new AC();
    if (ctx.state === 'suspended') ctx.resume();
    tong = ctx.createGain();
    tong.gain.setValueAtTime(0.0001, ctx.currentTime);
    tong.gain.exponentialRampToValueAtTime(0.8, ctx.currentTime + 2.5);
    tong.connect(ctx.destination);
    const c = ctx;
    gio(c);
    let i = 0;
    const lapHopAm = () => {
        if (ctx !== c) return;
        const t = c.currentTime + 0.05;
        HOP_AM[i % HOP_AM.length].forEach((f) => den(c, t, f, 6.5, 0.03));
        i++;
        henGio.push(setTimeout(lapHopAm, 6000));
    };
    const lapHac = () => {
        if (ctx !== c) return;
        const t = c.currentTime + 0.05;
        const so = 2 + Math.floor(Math.random() * 3);
        for (let k = 0; k < so; k++) hac(c, t + k * 0.45, NGU_CUNG[Math.floor(Math.random() * NGU_CUNG.length)]);
        henGio.push(setTimeout(lapHac, 3500 + Math.random() * 3000));
    };
    const lapChim = () => {
        if (ctx !== c) return;
        chim(c, c.currentTime + 0.05);
        henGio.push(setTimeout(lapChim, 4000 + Math.random() * 6000));
    };
    lapHopAm();
    henGio.push(setTimeout(lapHac, 1500));
    henGio.push(setTimeout(lapChim, 2500));
    return tatNhacThienNhien;
};

export const tatNhacThienNhien = () => {
    henGio.forEach(clearTimeout);
    henGio = [];
    if (!ctx) return;
    const cu = ctx;
    tong.gain.setTargetAtTime(0.0001, cu.currentTime, 0.4);
    ctx = null;
    setTimeout(() => cu.close().catch(() => {}), 1800);
};
