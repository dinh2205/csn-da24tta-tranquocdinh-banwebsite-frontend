import fileNhac from '../../assets/am-thanh/nhac-giang-sinh.mp3';
import fileNhacTet from '../../assets/am-thanh/nhac-tet.mp3';
import { cheDoLe } from '../ngayle/cheDoNoel';
let ctx = null;
let tong = null;

let henLap = null;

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
    }
    if (ctx && tong) tong.gain.setTargetAtTime(tat ? 0 : 0.9, ctx.currentTime, 0.05);
    if (tat && baiHat) baiHat.pause();
};

const BAI_CUA_LE = { noel: fileNhac, tet: fileNhacTet };
let baiHat = null;
let leDangPhat = '';
let henTang = null;
let henDung = null;
export const chaoGiangSinh = (le = cheDoLe() || 'noel') => {
    clearTimeout(henDung);
    if (daTatTieng()) return dungAmThanh;
    clearInterval(henTang);
    if (!baiHat || leDangPhat !== le) {
        baiHat?.pause();
        baiHat = new Audio(BAI_CUA_LE[le]);
        baiHat.loop = true;
        leDangPhat = le;
    }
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

export const roiGiangSinh = () => {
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
