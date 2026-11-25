// TUYẾT RƠI phủ màn hình (chế độ Giáng Sinh ở trang Mẫu website): bông tuyết trắng có viền mờ để thấy được trên cả nền sáng.
// Vị trí / tốc độ / độ lệch cố định theo chỉ số (không random mỗi lần vẽ). Không chặn chuột (pointer-events-none)
const BONG = Array.from({ length: 46 }, (_, i) => ({
    trai: (i * 53) % 100,
    co: 8 + ((i * 7) % 14),
    thoiGian: 9 + ((i * 1.7) % 9),
    tre: -((i * 0.83) % 14),
    lac: 20 + ((i * 11) % 50),
    mo: 0.55 + ((i * 3) % 5) / 10,
}));

function TuyetRoi() {
    return (
        <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
            {BONG.map((b, i) => (
                <span
                    key={i}
                    className="tuyet-roi absolute -top-8 select-none text-white"
                    style={{
                        left: `${b.trai}%`,
                        fontSize: b.co,
                        opacity: b.mo,
                        animationDuration: `${b.thoiGian}s`,
                        animationDelay: `${b.tre}s`,
                        '--lac': `${b.lac}px`,
                    }}
                >
                    ❄
                </span>
            ))}
        </div>
    );
}

export default TuyetRoi;
