// Âm thanh báo thanh toán thành công: đoạn intro ngắn ~1,2 giây tự tạo bằng Web Audio (không cần file âm thanh, không lo bản quyền).
// 4 nốt đi lên (Đô - Mi - Son - Đô cao) + tiếng lấp lánh cuối. Trình duyệt chặn âm thanh thì bỏ qua, không báo lỗi
export function phatAmThanhThanhCong() {
    try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        const ac = new AC();
        if (ac.state === 'suspended') ac.resume().catch(() => {});
        const tong = ac.createGain();
        tong.gain.value = 0.22; // âm lượng chung vừa phải
        tong.connect(ac.destination);

        // Một nốt: tiếng chính (triangle) + bồi âm nhẹ (sine cao gấp đôi), bật nhanh rồi tắt dần
        const not = (tanSo, batDau, dai, to = 1) => {
            for (const [kieu, heSo, muc] of [['triangle', 1, 0.9], ['sine', 2, 0.25]]) {
                const o = ac.createOscillator();
                const g = ac.createGain();
                o.type = kieu;
                o.frequency.value = tanSo * heSo;
                const t = ac.currentTime + batDau;
                g.gain.setValueAtTime(0.0001, t);
                g.gain.exponentialRampToValueAtTime(muc * to, t + 0.015);
                g.gain.exponentialRampToValueAtTime(0.0001, t + dai);
                o.connect(g).connect(tong);
                o.start(t);
                o.stop(t + dai + 0.05);
            }
        };
        not(523.25, 0, 0.35); // C5
        not(659.25, 0.11, 0.35); // E5
        not(783.99, 0.22, 0.4); // G5
        not(1046.5, 0.34, 0.9, 1.1); // C6 ngân dài
        // Lấp lánh
        not(1568, 0.5, 0.35, 0.35);
        not(2093, 0.6, 0.45, 0.3);
        setTimeout(() => ac.close().catch(() => {}), 1800);
    } catch {
        // Không phát được thì thôi
    }
}
