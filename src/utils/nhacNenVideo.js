import fileNhac from '../assets/am-thanh/nhac-nen-video.mp3';

// NHẠC NỀN KHI XEM VIDEO HƯỚNG DẪN (trang Hỗ trợ): file assets/am-thanh/nhac-nen-video.mp3 (Starostin, Pixabay), âm lượng nhỏ để không át giọng trong video.
//   - batNhacNen(): bắt đầu (hoặc phát tiếp) và TĂNG DẦN âm lượng
//   - tatNhacNen(): GIẢM DẦN rồi tạm dừng (lần sau bật lại phát tiếp đoạn đang nghe)
//   - Bài nhạc sắp hết thì giảm dần, quay về đầu rồi tăng dần lại → lặp êm, không bị ngắt cụt
// Gọi bật / tắt nhiều lần liên tiếp không bị chồng tiếng (mỗi lần đổi thì hủy hiệu ứng đang chạy).
// Âm lượng khi phát đều (0 → 1): rất nhỏ, chỉ lót nền để giọng nói trong video luôn nổi bật. Muốn to / nhỏ hơn thì đổi số này
const AM_LUONG = 0.1;
const TANG_DAN = 2500; // ms tăng dần lúc bắt đầu
const GIAM_DAN = 1800; // ms giảm dần lúc kết thúc
const GIAY_CUOI_BAI = 4; // còn bấy nhiêu giây thì giảm dần để lặp lại

let nhac = null;
let hieuUng = 0; // id requestAnimationFrame đang chạy
let dangBat = false;
let dangLapLai = false;

// Đổi âm lượng từ mức hiện tại tới dich trong thoiGian ms (đường cong mềm), xong thì gọi xong()
const doiAmLuong = (dich, thoiGian, xong) => {
    cancelAnimationFrame(hieuUng);
    const dau = nhac.volume;
    const batDau = performance.now();
    const buoc = (bayGio) => {
        const p = Math.min(1, (bayGio - batDau) / thoiGian);
        const mem = p * p * (3 - 2 * p); // smoothstep: chậm ở đầu và cuối
        nhac.volume = dau + (dich - dau) * mem;
        if (p < 1) hieuUng = requestAnimationFrame(buoc);
        else xong?.();
    };
    hieuUng = requestAnimationFrame(buoc);
};

const taoNhac = () => {
    nhac = new Audio(fileNhac);
    nhac.preload = 'auto';
    nhac.volume = 0;
    // Gần hết bài: giảm dần, quay về đầu, tăng dần lại
    nhac.addEventListener('timeupdate', () => {
        if (!dangBat || dangLapLai || !nhac.duration) return;
        if (nhac.duration - nhac.currentTime <= GIAY_CUOI_BAI) {
            dangLapLai = true;
            doiAmLuong(0, GIAM_DAN, () => {
                nhac.currentTime = 0;
                dangLapLai = false;
                if (dangBat) doiAmLuong(AM_LUONG, TANG_DAN);
            });
        }
    });
};

export const batNhacNen = () => {
    if (!nhac) taoNhac();
    dangBat = true;
    dangLapLai = false;
    nhac.play()
        .then(() => {
            if (dangBat) doiAmLuong(AM_LUONG, TANG_DAN);
        })
        .catch(() => {}); // trình duyệt chặn tự phát: bỏ qua, video vẫn chạy bình thường
};

export const tatNhacNen = () => {
    dangBat = false;
    if (!nhac || nhac.paused) return;
    doiAmLuong(0, GIAM_DAN, () => {
        if (!dangBat) nhac.pause();
    });
};
