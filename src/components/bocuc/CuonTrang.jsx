import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

function CuonTrang() {
  const { pathname, hash } = useLocation();
  const trangTruoc = useRef(null);

  useEffect(() => {
    const doiTrang = trangTruoc.current !== pathname;
    trangTruoc.current = pathname;

    if (!hash) {
      if (doiTrang) window.scrollTo(0, 0);
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    const hen = [];
    let lan = 0;
    let daThay = false;
    const thu = setInterval(() => {
      const khung = document.getElementById(id);
      lan += 1;
      if (khung) {
        clearInterval(thu);
        daThay = true;
        khung.scrollIntoView();
        [300, 800, 1500].forEach((ms) => hen.push(setTimeout(() => document.getElementById(id)?.scrollIntoView(), ms)));
      } else if (lan >= 30) {
        clearInterval(thu);
        if (doiTrang && !daThay) window.scrollTo(0, 0);
      }
    }, 100);
    const huy = () => hen.forEach(clearTimeout);
    window.addEventListener('wheel', huy, { once: true, passive: true });
    window.addEventListener('touchmove', huy, { once: true, passive: true });
    return () => {
      clearInterval(thu);
      huy();
      window.removeEventListener('wheel', huy);
      window.removeEventListener('touchmove', huy);
    };
  }, [pathname, hash]);

  return null;
}

export default CuonTrang;
