import { useCheDoLe } from '../../utils/cheDoNoel';

// TUYẾT RƠI phủ màn hình: bông tuyết là ký tự ❄ (không tải ảnh), chạy bằng CSS transform (card đồ họa xử lý, không làm chậm trang).
// Vị trí / tốc độ / độ lệch cố định theo chỉ số (không random mỗi lần vẽ). Không chặn chuột.
// Nhẹ máy: điện thoại chỉ hiện nửa số bông (index.css), người dùng bật "giảm chuyển động" thì tắt hẳn.
// Chế độ Tết: thay bông tuyết bằng cánh hoa mai (vàng) và hoa đào (hồng).
// chung: bản đặt ở khung trang (MainLayout) khi bật chế độ Noel / Tết ở mọi trang. Bản riêng của từng trang tự ẩn lúc đó (tránh 2 lớp tuyết)
const BONG = Array.from({ length: 36 }, (_, i) => ({
    trai: (i * 53) % 100,
    co: 8 + ((i * 7) % 14),
    thoiGian: 9 + ((i * 1.7) % 9),
    tre: -((i * 0.83) % 14),
    lac: 20 + ((i * 11) % 50),
    mo: 0.55 + ((i * 3) % 5) / 10,
}));

function TuyetRoi({ chung = false }) {
    const le = useCheDoLe();
    if (!chung && le) return null;
    const tet = le === 'tet';
    return (
        <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
            {BONG.map((b, i) => (
                <span
                    key={i}
                    className={`tuyet-roi absolute -top-8 select-none text-white ${tet ? 'canh-roi' : ''}`}
                    style={{
                        left: `${b.trai}%`,
                        fontSize: b.co,
                        opacity: b.mo,
                        animationDuration: `${b.thoiGian}s`,
                        animationDelay: `${b.tre}s`,
                        '--lac': `${b.lac}px`,
                    }}
                >
                    {tet ? (
                        <svg viewBox="0 0 20 20" className="h-[1em] w-[1em]">
                            <path d="M10 19C2 14 2 5 7 1.5L10 4l3-2.5C18 5 18 14 10 19Z" fill={i % 3 ? '#fbc02d' : '#f78fa7'} />
                        </svg>
                    ) : (
                        '❄'
                    )}
                </span>
            ))}
        </div>
    );
}

export default TuyetRoi;
