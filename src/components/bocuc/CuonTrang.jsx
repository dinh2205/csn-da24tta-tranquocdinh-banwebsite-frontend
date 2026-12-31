import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const HASH_TRANG_TU_CUON = '#khu-loc';
const THAO_TAC = ['wheel', 'touchmove', 'pointerdown', 'keydown'];

function CuonTrang() {
  const { pathname, hash } = useLocation();
  const trangTruoc = useRef(null);

  useEffect(() => {
    const doiTrang = trangTruoc.current !== pathname;
    trangTruoc.current = pathname;

    if (hash === HASH_TRANG_TU_CUON) return;
    if (!hash) {
      if (doiTrang) window.scrollTo(0, 0);
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    const hen = [];
    let lan = 0;
    let khachDaCuon = false;
    const thu = setInterval(() => {
      const khung = document.getElementById(id);
      lan += 1;
      if (khung) {
        clearInterval(thu);
        khung.scrollIntoView();
        if (khachDaCuon) return;
        [300, 800, 1500].forEach((ms) => hen.push(setTimeout(() => document.getElementById(id)?.scrollIntoView(), ms)));
      } else if (lan >= 30) {
        clearInterval(thu);
        if (doiTrang && !khachDaCuon) window.scrollTo(0, 0);
      }
    }, 100);
    const dungTuCuon = () => {
      khachDaCuon = true;
      hen.forEach(clearTimeout);
    };
    THAO_TAC.forEach((ten) => window.addEventListener(ten, dungTuCuon, { passive: true }));
    return () => {
      clearInterval(thu);
      hen.forEach(clearTimeout);
      THAO_TAC.forEach((ten) => window.removeEventListener(ten, dungTuCuon));
    };
  }, [pathname, hash]);

  return null;
}

export default CuonTrang;
