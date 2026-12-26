const URL_KHO = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const KHOA_KHO = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export const coKho = () => !!(URL_KHO && KHOA_KHO);

export async function lenh(...thamSo) {
    const r = await fetch(URL_KHO, {
        method: 'POST',
        headers: { Authorization: `Bearer ${KHOA_KHO}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(thamSo),
    });
    if (!r.ok) throw new Error(`Kho lỗi ${r.status}`);
    return (await r.json()).result;
}

export const timMaDon = (chu) => String(chu ?? '').toUpperCase().match(/DH[A-Z0-9]{6}/)?.[0] ?? null;

export async function chotDonNhap(ma) {
    const nhap = await lenh('GET', `nhap:${ma}`);
    if (nhap) await lenh('HSETNX', 'don', ma, nhap);
}
