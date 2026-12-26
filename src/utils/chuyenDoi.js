export const dinhDangGia = (so) => `${so.toLocaleString('vi-VN')}\u00a0đ`;

export const boDau = (chu) =>
  chu.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');

export const dinhDangNgay = (ngay) => ngay.split('-').reverse().join('/');
