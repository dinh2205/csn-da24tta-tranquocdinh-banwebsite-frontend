import { useEffect, useState } from 'react';
import logo from '../../assets/logo-website-design.webp';

const THOI_GIAN = 1500; // ms logo chạy trước khi trang hiện ra
const MO_DAN = 450; // ms mờ dần (khớp .kd-an trong index.css)

// Âm thanh khởi động tự tạo bằng Web Audio (không cần tệp nhạc): tiếng "vút" nhẹ lúc logo phóng ra
// rồi chuông 2 nốt trong trẻo. Trình duyệt chặn âm thanh khi chưa có thao tác bấm (vd gõ thẳng địa chỉ) thì im lặng
let lanPhatCuoi = 0; // chống phát 2 lần liền (React chạy effect 2 lần ở chế độ phát triển)
function phatAmThanh() {
    if (Date.now() - lanPhatCuoi < 1500) return;
    lanPhatCuoi = Date.now();
    try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        const ac = new AC();
        if (ac.state === 'suspended') ac.resume();
        const t = ac.currentTime + 0.05;
        const tong = ac.createGain();
        tong.gain.value = 0.22;
        tong.connect(ac.destination);

        // 1. "Vút": tiếng ồn trắng qua bộ lọc quét từ trầm lên cao
        const doDai = 0.7;
        const bo = ac.createBuffer(1, Math.floor(ac.sampleRate * doDai), ac.sampleRate);
        const du = bo.getChannelData(0);
        for (let i = 0; i < du.length; i++) du[i] = Math.random() * 2 - 1;
        const on = ac.createBufferSource();
        on.buffer = bo;
        const loc = ac.createBiquadFilter();
        loc.type = 'bandpass';
        loc.Q.value = 1.2;
        loc.frequency.setValueAtTime(300, t);
        loc.frequency.exponentialRampToValueAtTime(3200, t + 0.55);
        const gOn = ac.createGain();
        gOn.gain.setValueAtTime(0.0001, t);
        gOn.gain.exponentialRampToValueAtTime(0.5, t + 0.25);
        gOn.gain.exponentialRampToValueAtTime(0.0001, t + doDai);
        on.connect(loc).connect(gOn).connect(tong);
        on.start(t);
        on.stop(t + doDai);

        // 2. Chuông: 2 nốt (Mi – Si) vang tắt dần, thêm bồi âm quãng 8 cho sáng
        [
            [659.25, 0.45],
            [987.77, 0.62],
        ].forEach(([tanSo, tre]) => {
            [1, 2].forEach((boi, k) => {
                const o = ac.createOscillator();
                o.type = 'sine';
                o.frequency.value = tanSo * boi;
                const g = ac.createGain();
                const bd = t + tre;
                g.gain.setValueAtTime(0.0001, bd);
                g.gain.exponentialRampToValueAtTime(k ? 0.12 : 0.5, bd + 0.02);
                g.gain.exponentialRampToValueAtTime(0.0001, bd + 1.1);
                o.connect(g).connect(tong);
                o.start(bd);
                o.stop(bd + 1.2);
            });
        });
        setTimeout(() => ac.close(), 2500);
    } catch {
        // không phát được thì bỏ qua
    }
}

// Màn hình khởi động khi vừa vào khu quản trị: logo phóng ra có quầng sáng xanh, thanh tải chạy,
// xong thì mờ dần để lộ trang (trang vẫn tải sẵn phía sau). Bấm vào màn hình để bỏ qua.
// Người dùng tắt hiệu ứng chuyển động trong máy thì chạy rất nhanh. Có âm thanh khởi động ngắn (phatAmThanh)
function ManHinhKhoiDong() {
    const nhanh = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const [giaiDoan, setGiaiDoan] = useState('chay'); // chay → an → xong

    useEffect(() => {
        phatAmThanh();
    }, []);
    useEffect(() => {
        const t1 = setTimeout(() => setGiaiDoan('an'), nhanh ? 400 : THOI_GIAN);
        return () => clearTimeout(t1);
    }, [nhanh]);
    useEffect(() => {
        if (giaiDoan !== 'an') return;
        const t2 = setTimeout(() => setGiaiDoan('xong'), MO_DAN);
        return () => clearTimeout(t2);
    }, [giaiDoan]);

    if (giaiDoan === 'xong') return null;
    return (
        <div
            role="status"
            aria-label="Đang tải trang quản trị"
            onClick={() => setGiaiDoan('an')}
            className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0b0e14] ${giaiDoan === 'an' ? 'kd-an' : ''}`}
        >
            {/* Lưới chấm mờ phía sau cho có chiều sâu */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(96_165_250/0.18)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(circle_at_center,black,transparent_65%)]" aria-hidden="true" />
            <div className="relative flex items-center justify-center">
                <span className="kd-quang absolute h-56 w-56 rounded-full bg-blue-500/35 blur-3xl" aria-hidden="true" />
                <img src={logo} alt="Website Design" className="kd-logo relative h-24 w-auto drop-shadow-[0_0_24px_rgb(59_130_246/0.55)] sm:h-28" />
            </div>
            <p className="kd-chu relative mt-6 text-sm font-semibold uppercase tracking-[0.35em] text-sky-300/80">Trang quản trị</p>
            <div className="relative mt-5 h-1 w-48 overflow-hidden rounded-full bg-white/10">
                <div className="kd-thanh h-full rounded-full bg-linear-to-r from-blue-600 via-sky-400 to-cyan-300 " />
            </div>
        </div>
    );
}

export default ManHinhKhoiDong;
