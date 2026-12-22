import { useEffect, useState } from 'react';
import { MAU_NUT } from '../../data/mauNut';

const MOC_HIEN = 400;

function NutLenDau() {
  const [hien, setHien] = useState(false);

  useEffect(() => {
    const kiemTra = () => setHien(window.scrollY > MOC_HIEN);
    kiemTra();
    window.addEventListener('scroll', kiemTra, { passive: true });
    return () => window.removeEventListener('scroll', kiemTra);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Về đầu trang"
      title="Về đầu trang"
      className={`nut-len-dau fixed bottom-[5.5rem] right-[1.375rem] z-30 sm:bottom-24 sm:right-[1.875rem] flex h-11 w-11 items-center justify-center rounded-full ${MAU_NUT.nutChinh} shadow-lg shadow-blue-950/30 transition duration-300 hover:-translate-y-0.5 active:scale-90 ${hien ? 'visible opacity-100' : 'invisible translate-y-2 opacity-0'}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    </button>
  );
}

export default NutLenDau;
