export const doc = (khoa, macDinh, kho = localStorage) => {
    try {
        const chu = kho.getItem(khoa);
        return chu === null ? macDinh : JSON.parse(chu);
    } catch {
        return macDinh;
    }
};

export const ghi = (khoa, giaTri, kho = localStorage) => {
    try {
        kho.setItem(khoa, JSON.stringify(giaTri));
        return true;
    } catch {
        return false;
    }
};

export const xoa = (khoa, kho = localStorage) => {
    try {
        kho.removeItem(khoa);
    } catch {
    }
};
