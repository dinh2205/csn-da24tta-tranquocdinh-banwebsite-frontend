import fileNhac from '../assets/am-thanh/nhac-giang-sinh.mp3';
import fileNhacTet from '../assets/am-thanh/nhac-tet.mp3';
import { cheDoLe } from './cheDoNoel';
// ÂM THANH GIÁNG SINH: tự tạo bằng Web Audio (không dùng file ghi âm nên không lo bản quyền).
//   hoHoHo()      : tiếng cười "Hô hô hô" trầm của ông già Noel (giọng tổng hợp: âm "o" + hơi thở "h")
//   nhacGiangSinh(): "Jingle Bells" (1857, đã hết bản quyền): hộp nhạc + bè trầm + chuông nhỏ, lặp liên tục
//   chaoGiangSinh(): phát file nhạc Jingle Bells (mp3 tải lên) lặp liên tục. Trả về hàm dừng.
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

const N = { C3: 130.81, D3: 146.83, F3: 174.61, G3: 196, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
// "Jingle Bells" (J. Pierpont 1857, đã hết bản quyền) – điệp khúc, nhịp 4/4: [nốt, phách]. Tự chơi bằng Web Audio, không dùng file ghi âm
const BAI = [
    ['E5', 1], ['E5', 1], ['E5', 2],
    ['E5', 1], ['E5', 1], ['E5', 2],
    ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5],
    ['E5', 4],
    ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
    ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
    ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1],
    ['D5', 2], ['G5', 2],
    ['E5', 1], ['E5', 1], ['E5', 2],
    ['E5', 1], ['E5', 1], ['E5', 2],
    ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5],
    ['E5', 4],
    ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
    ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
    ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1],
    ['C5', 4],
];
// Bè trầm: nốt gốc mỗi ô nhịp (4 phách), nảy 2 lần / ô kiểu "bùm – chát"
const BE = ['C3', 'C3', 'C3', 'C3', 'F3', 'C3', 'D3', 'G3', 'C3', 'C3', 'C3', 'C3', 'F3', 'C3', 'G3', 'C3'];
const PHACH = 0.27;
const DAI_BAI = BAI.reduce((t, [, p]) => t + p, 0) * PHACH;

// Tiếng chuông nhỏ trong trẻo (thay tiếng lục lạc nhiễu 'chạt chạt'): 2 nốt sine cao ngân nhẹ, đầu và giữa mỗi ô nhịp
const chuongNho = (c, t, f) => {
    [[f, 0.035], [f * 2.76, 0.012]].forEach(([tanSo, to]) => {
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = 'sine';
        o.frequency.value = tanSo;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(to, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
        o.connect(g).connect(tong);
        o.start(t);
        o.stop(t + 1);
    });
};
const tram = (c, t, f, dai) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'triangle';
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.09, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dai);
    o.connect(g).connect(tong);
    o.start(t);
    o.stop(t + dai + 0.05);
};

// Phát 1 lượt điệp khúc bắt đầu lúc t0
const phat1Luot = (c, t0) => {
    let t = t0;
    BAI.forEach(([n, p]) => {
        not(c, t, N[n], p * PHACH);
        t += p * PHACH;
    });
    BE.forEach((n, i) => {
        const tO = t0 + i * 4 * PHACH;
        tram(c, tO, N[n], 1.6 * PHACH);
        tram(c, tO + 2 * PHACH, N[n] * 1.5, 1.6 * PHACH);
        chuongNho(c, tO, 2093);
        chuongNho(c, tO + 2 * PHACH, 2637);
    });
};

let henLap = null;
// Nhạc Giáng Sinh: Jingle Bells lặp liên tục tới khi gọi dungAmThanh()
export const nhacGiangSinh = () => {
    const c = layCtx();
    if (!c) return;
    clearTimeout(henLap);
    let t = c.currentTime + 0.05;
    const lap = () => {
        if (ctx !== c) return;
        phat1Luot(c, t);
        t += DAI_BAI + PHACH;
        henLap = setTimeout(lap, Math.max(0, (t - c.currentTime - 1) * 1000));
    };
    lap();
};

// TẮT / BẬT TIẾNG (nút loa): nhớ lựa chọn trên máy. Tắt thì về 0 âm lượng
const KHOA_TAT = 'wd_tat_tieng_gs';
export const daTatTieng = () => {
    try {
        return localStorage.getItem(KHOA_TAT) === '1';
    } catch {
        return false;
    }
};
export const datTatTieng = (tat) => {
    try {
        localStorage.setItem(KHOA_TAT, tat ? '1' : '0');
    } catch {
        /* bỏ qua */
    }
    if (ctx && tong) tong.gain.setTargetAtTime(tat ? 0 : 0.9, ctx.currentTime, 0.05);
    if (tat && baiHat) baiHat.pause();
};

// Lời chào Giáng Sinh: phát Jingle Bells (lặp). Đang tắt tiếng thì không phát
// NHẠC CHÍNH: file Jingle Bells bạn tải lên (assets/am-thanh/nhac-giang-sinh.mp3), phát lặp, tăng dần âm lượng khi bắt đầu
// Chế độ Tết dùng chung bộ phát này, đổi sang nhac-tet.mp3 (bản nhạc xuân tự soạn: đàn tranh + sáo). Muốn đổi bài: thay file cùng tên
const BAI_CUA_LE = { noel: fileNhac, tet: fileNhacTet };
let baiHat = null;
let leDangPhat = '';
let henTang = null;
let henDung = null;
export const chaoGiangSinh = (le = cheDoLe() || 'noel') => {
    clearTimeout(henDung);
    if (daTatTieng()) return dungAmThanh;
    clearInterval(henTang);
    // Chuyển Noel ↔ Tết: dừng bài cũ, phát bài mới
    if (!baiHat || leDangPhat !== le) {
        baiHat?.pause();
        baiHat = new Audio(BAI_CUA_LE[le]);
        baiHat.loop = true;
        leDangPhat = le;
    }
    // đang phát rồi (chuyển qua lại giữa các trang Giáng Sinh, hoặc đang nhỏ dần thì quay lại): không phát lại từ đầu, chỉ to dần lại
    if (baiHat.paused) {
        baiHat.volume = 0;
        baiHat.play().catch(() => {});
    }
    henTang = setInterval(() => {
        if (!baiHat || baiHat.volume >= 0.6) return clearInterval(henTang);
        baiHat.volume = Math.min(0.6, baiHat.volume + 0.05);
    }, 80);
    return dungAmThanh;
};

// Rời 1 trang Giáng Sinh: chờ 0,5 s (sang ngay trang Giáng Sinh khác thì hủy, nhạc chạy liền mạch)
// Rời hẳn sự kiện: nhạc NHỎ DẦN trong khoảng 3 giây rồi mới tắt (không ngắt đột ngột)
export const roiGiangSinh = () => {
    // chế độ lễ chung (Noel / Tết) đang bật: nhạc theo khắp các trang, rời trang không tắt
    if (cheDoLe()) return;
    clearTimeout(henDung);
    henDung = setTimeout(() => {
        if (!baiHat || baiHat.paused) return dungAmThanh();
        clearInterval(henTang);
        henTang = setInterval(() => {
            if (!baiHat) return clearInterval(henTang);
            baiHat.volume = Math.max(0, baiHat.volume - 0.02);
            if (baiHat.volume <= 0) dungAmThanh();
        }, 100);
    }, 500);
};

// Dừng mọi âm thanh đang phát (đóng ngữ cảnh, lần sau tạo lại)
export const dungAmThanh = () => {
    clearTimeout(henLap);
    clearInterval(henTang);
    if (baiHat) {
        baiHat.pause();
        baiHat.currentTime = 0;
    }
    if (!ctx) return;
    tong?.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
    const cu = ctx;
    ctx = null;
    setTimeout(() => cu.close().catch(() => {}), 200);
};

// TẠM DỪNG khi mở thiệp sinh nhật / thiệp tri ân (thiệp có nhạc riêng): nhạc Giáng Sinh nhỏ dần rồi dừng, đóng thiệp thì phát tiếp đúng chỗ đang dừng
let dangTamDung = false;
export const tamDungGiangSinh = () => {
    if (!baiHat || baiHat.paused) return;
    dangTamDung = true;
    clearInterval(henTang);
    henTang = setInterval(() => {
        if (!baiHat) return clearInterval(henTang);
        baiHat.volume = Math.max(0, baiHat.volume - 0.06);
        if (baiHat.volume <= 0) {
            clearInterval(henTang);
            baiHat.pause();
        }
    }, 60);
};
export const tiepTucGiangSinh = () => {
    if (!dangTamDung || !baiHat) return;
    dangTamDung = false;
    if (daTatTieng()) return;
    clearInterval(henTang);
    baiHat.play().catch(() => {});
    henTang = setInterval(() => {
        if (!baiHat || baiHat.volume >= 0.6) return clearInterval(henTang);
        baiHat.volume = Math.min(0.6, baiHat.volume + 0.05);
    }, 80);
};
