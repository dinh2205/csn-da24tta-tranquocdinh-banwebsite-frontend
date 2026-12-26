import fileNhac from '../../assets/am-thanh/nhac-nen-video.mp3';

const AM_LUONG = 0.1;
const TANG_DAN = 2500;
const GIAM_DAN = 1800;
const GIAY_CUOI_BAI = 4;

let nhac = null;
let hieuUng = 0;
let dangBat = false;
let dangLapLai = false;

const doiAmLuong = (dich, thoiGian, xong) => {
    cancelAnimationFrame(hieuUng);
    const dau = nhac.volume;
    const batDau = performance.now();
    const buoc = (bayGio) => {
        const p = Math.min(1, (bayGio - batDau) / thoiGian);
        const mem = p * p * (3 - 2 * p);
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
        .catch(() => {});
};

export const tatNhacNen = () => {
    dangBat = false;
    if (!nhac || nhac.paused) return;
    doiAmLuong(0, GIAM_DAN, () => {
        if (!dangBat) nhac.pause();
    });
};
