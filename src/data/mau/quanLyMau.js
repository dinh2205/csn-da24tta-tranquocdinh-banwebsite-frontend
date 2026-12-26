import { KHOA_QUAN_LY_MAU, docQuanLyMau, lamMoiMau, tatCaMau } from './mauWeb';
import { boDau } from '../../utils/chuyenDoi';

const capNhat = (thayDoi) => {
  try {
    localStorage.setItem(KHOA_QUAN_LY_MAU, JSON.stringify(thayDoi(docQuanLyMau())));
  } catch {
    return false;
  }
  lamMoiMau();
  return true;
};

const taoMa = (ten) => {
  const goc = boDau(ten).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'mau';
  let ma = goc;
  for (let i = 2; tatCaMau.some((m) => m.id.toLowerCase() === ma); i++) ma = `${goc}-${i}`;
  return ma;
};

export const themMau = (du) => {
  const id = taoMa(du.ten);
  const mau = {
    ...du,
    id,
    luotBanCoSan: 0,
    danhGia: { diem: 0, luot: 0 },
    moi: true,
    ngayTao: new Date().toISOString().slice(0, 10),
    soTrang: du.boCuc,
    bienThe: 'Mặc định',
  };
  return capNhat((d) => ({ ...d, them: [...d.them, mau] })) ? id : null;
};

export const suaMau = (id, du) =>
  capNhat((d) =>
    d.them.some((m) => m.id === id)
      ? { ...d, them: d.them.map((m) => (m.id === id ? { ...m, ...du } : m)) }
      : { ...d, sua: { ...d.sua, [id]: { ...d.sua[id], ...du } } }
  );

export const anMau = (id) => capNhat((d) => ({ ...d, an: [...new Set([...d.an, id])] }));
export const banLaiMau = (id) => capNhat((d) => ({ ...d, an: d.an.filter((x) => x !== id) }));
