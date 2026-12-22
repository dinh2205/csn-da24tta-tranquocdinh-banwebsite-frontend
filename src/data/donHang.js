export const tinhTienDon = (don) => {
    const tamTinh = don.items.reduce((tong, it) => tong + it.gia, 0);
    return { tamTinh, tong: tamTinh - (don.giamGia ?? 0) };
};
