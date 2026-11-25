// NHẠC SINH NHẬT cho thiệp (ThiepQua.jsx): giai điệu "Happy Birthday" (giai điệu đã hết bản quyền), phát bằng Web Audio
// kiểu hộp nhạc (sóng sine + hoạ âm, tắt dần) – không cần file nhạc. Trình duyệt chỉ cho phát sau khi người dùng bấm / chạm,
// nên gọi batNhac() trong sự kiện bấm (vd chạm phong bì). Trả về hàm dừng nhạc.
const NOT = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
// [nốt, số phách] – 3/4, phách = 0,42 giây
const BAI = [
    ['G4', 0.75], ['G4', 0.25], ['A4', 1], ['G4', 1], ['C5', 1], ['B4', 2],
    ['G4', 0.75], ['G4', 0.25], ['A4', 1], ['G4', 1], ['D5', 1], ['C5', 2],
    ['G4', 0.75], ['G4', 0.25], ['G5', 1], ['E5', 1], ['C5', 1], ['B4', 1], ['A4', 2],
    ['F5', 0.75], ['F5', 0.25], ['E5', 1], ['C5', 1], ['D5', 1], ['C5', 3],
];
const PHACH = 0.42;

export function batNhac({ lap = true } = {}) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return () => {};
    const ctx = new AC();
    const tong = ctx.createGain();
    tong.gain.value = 0.12; // nhỏ nhẹ, không giật mình
    tong.connect(ctx.destination);
    let dung = false;
    let hen = null;

    const choi = (batDau) => {
        let t = batDau;
        BAI.forEach(([not, phach]) => {
            const f = NOT[not];
            // 2 dao động: âm gốc + hoạ âm quãng 8 nhỏ → tiếng chuông hộp nhạc
            [[f, 1], [f * 2, 0.3]].forEach(([tanSo, to]) => {
                const o = ctx.createOscillator();
                const g = ctx.createGain();
                o.type = 'sine';
                o.frequency.value = tanSo;
                g.gain.setValueAtTime(0.0001, t);
                g.gain.exponentialRampToValueAtTime(to, t + 0.02);
                g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.5, phach * PHACH * 1.6));
                o.connect(g).connect(tong);
                o.start(t);
                o.stop(t + phach * PHACH * 1.8 + 0.1);
            });
            t += phach * PHACH;
        });
        return t;
    };

    const vong = () => {
        if (dung) return;
        const ketThuc = choi(ctx.currentTime + 0.05);
        // Lặp lại sau 1,5 giây nghỉ
        if (lap) hen = setTimeout(vong, (ketThuc - ctx.currentTime + 1.5) * 1000);
    };
    ctx.resume().then(vong).catch(() => {});

    return () => {
        dung = true;
        clearTimeout(hen);
        tong.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
        setTimeout(() => ctx.close().catch(() => {}), 400);
    };
}
