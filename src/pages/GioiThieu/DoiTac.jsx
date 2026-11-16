// 7. ĐỐI TÁC ĐỒNG HÀNH (dưới bản đồ văn phòng): khung bo góc nền xanh nhạt, 2 hàng logo chạy ngang ngược chiều nhau.
// Logo lấy tạm từ đầu trang các mẫu website trong kho (đã cắt nền trong suốt, assets/doi-tac/<id mẫu>.webp).
// Muốn thêm / bớt logo: chép ảnh vào assets/doi-tac rồi sửa danh sách HANG_1, HANG_2
const tatCaLogo = import.meta.glob('../../assets/doi-tac/*.webp', { eager: true, import: 'default' });
const logo = (id) => tatCaLogo[`../../assets/doi-tac/${id}.webp`];

const HANG_1 = ['TTNhaTrang247', 'GTLumiSpa', 'BHExoSome', 'GTDaiKim', 'LDBacSi1', 'BHGlowSkin', 'GTVietPipe', 'LDHueTravel', 'BHTableHome', 'KhoaHocIelt'];
const HANG_2 = ['BHMocVan', 'GTAnTam', 'LDNesiPhoto', 'BHBemiCro', 'GTSeoAio', 'LDAnNhien', 'BHTroNhanh', 'GTVerdon', 'LDKohi', 'BHElearn'];

// 1 hàng logo chạy liên tục: danh sách lặp 2 lần, dịch -50% là về đúng chỗ cũ (không bị giật)
function HangLogo({ ds, nguoc }) {
    return (
        <div className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <ul className={`chay-logo flex w-max flex-none items-center gap-5 pr-5 group-hover:[animation-play-state:paused] ${nguoc ? 'chay-logo-nguoc' : ''}`}>
                {[...ds, ...ds].map((id, i) => (
                    <li key={i} aria-hidden={i >= ds.length} className="flex h-24 w-56 flex-none items-center justify-center rounded-2xl bg-white px-6 shadow-[0_8px_24px_-16px_rgb(30_41_59/0.35)] ring-1 ring-[#93C5FD]/30 transition hover:-translate-y-0.5 hover:ring-[#2563EB]/40 sm:w-64">
                        <img src={logo(id)} alt={i < ds.length ? `Logo đối tác ${id}` : ''} className="max-h-14 w-auto max-w-full object-contain" loading="lazy" draggable="false" />
                    </li>
                ))}
            </ul>
        </div>
    );
}

function DoiTac() {
    return (
        <section aria-label="Đối tác đồng hành" className="bg-white">
            <div data-hien className="overflow-hidden border-y border-[#93C5FD]/40 bg-[#F0F9FF] py-12 sm:py-14">
                <div className="px-6 text-center">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#2563EB]">Đối tác đồng hành</p>
                    <h2 className="mt-2 text-2xl font-black uppercase tracking-tight text-[#1E293B] sm:text-3xl">
                        Được tin dùng bởi <span className="text-[#2563EB]">nhiều thương hiệu</span>
                    </h2>
                    <span className="mx-auto mt-4 block h-1.5 w-20 rounded-full bg-linear-to-r from-[#2563EB] to-[#93C5FD]" aria-hidden="true" />
                </div>
                <div className="mt-9 space-y-5">
                    <HangLogo ds={HANG_1} />
                    <HangLogo ds={HANG_2} nguoc />
                </div>
            </div>
        </section>
    );
}

export default DoiTac;
