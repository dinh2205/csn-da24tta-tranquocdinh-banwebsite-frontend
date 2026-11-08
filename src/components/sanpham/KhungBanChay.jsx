import { Link } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { loaiList } from '../../data/danhmuc';
import { dinhDangGia } from '../../utils/chuyenDoi';
import { laKhuyenMai, soSanhBanChay } from '../../utils/nhanMau';

// Kiểu từng hạng (bục vinh danh): hạng 1 ở giữa to nhất, 2-3 hai bên, 4-5 ngoài cùng nhỏ dần.
// thuTu: vị trí trên máy tính từ lg (4 · 2 · 1 · 3 · 5); màn nhỏ hơn: hạng 1 cả hàng trên, 2-5 lưới bên dưới
const KIEU_HANG = [
  { thuTu: 'lg:order-3', rong: 'col-span-2 mx-auto w-full max-w-xs lg:mx-0 lg:w-56 lg:max-w-none xl:w-72', huyHieu: 'h-10 w-10 text-lg shadow-[0_0_18px_rgba(34,211,238,0.85)]' },
  { thuTu: 'lg:order-2', rong: 'lg:w-44 xl:w-56', huyHieu: 'h-7 w-7 text-xs' },
  { thuTu: 'lg:order-4', rong: 'lg:w-44 xl:w-56', huyHieu: 'h-7 w-7 text-xs' },
  { thuTu: 'lg:order-1', rong: 'lg:w-36 xl:w-48', huyHieu: 'h-7 w-7 text-xs' },
  { thuTu: 'lg:order-5', rong: 'lg:w-36 xl:w-48', huyHieu: 'h-7 w-7 text-xs' },
];

// MẪU BÁN CHẠY (trang chủ): top 5 mẫu nhiều lượt bán nhất (xếp cùng cách với "Mẫu nổi bật": soSanhBanChay)
function KhungBanChay({ soLuong = 5 }) {
  const { mauCoLuotBan } = useDonHang();
  const top = [...mauCoLuotBan].sort(soSanhBanChay).slice(0, soLuong);

  return (
    <div className="mx-auto max-w-trang px-4 pb-16 pt-10 sm:px-6 lg:pb-20 lg:pt-12">
      {/* Khung tiêu đề: dài bằng khoảng 3 thẻ giữa (hạng 2 · 1 · 3), chữ ở giữa, 2 vạch sáng hai bên */}
      <div className="relative mx-auto mb-8 flex max-w-3xl items-center justify-center rounded-xl bg-gradient-to-r from-[#0a1d47] via-[#123a86] to-[#0a1d47] px-6 py-3 shadow-md shadow-blue-900/20">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-cyan-300/70" aria-hidden="true" />
        <h2 className="whitespace-nowrap px-5 text-xl font-extrabold uppercase tracking-wider text-white drop-shadow-[0_0_10px_rgba(34,211,238,0.6)] sm:text-2xl">
          Mẫu <span className="text-cyan-300">bán chạy</span>
        </h2>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-cyan-300/70" aria-hidden="true" />
      </div>

      <ol className="grid grid-cols-2 gap-3 lg:flex lg:items-end lg:justify-center xl:gap-5">
        {top.map((m, i) => {
          const k = KIEU_HANG[i];
          const dau = i === 0;
          return (
            <li key={m.id} className={`${k.thuTu} ${k.rong} lg:flex-none`}>
              <Link
                to={`/mau-website/${m.id}`}
                className={`group relative flex h-full flex-col overflow-hidden rounded-md p-2 transition hover:-translate-y-1 ${
                  dau
                    ? 'bg-gradient-to-b from-[#123a86] to-[#0a1d47] ring-2 ring-cyan-300 shadow-[0_0_36px_rgba(34,211,238,0.55)]'
                    : 'bg-gradient-to-b from-[#0f2b66]/90 to-[#0a1d47]/90 ring-1 ring-cyan-300/30 shadow-[0_0_18px_rgba(56,189,248,0.18)] backdrop-blur-sm hover:ring-cyan-300/70 hover:shadow-[0_0_24px_rgba(56,189,248,0.35)]'
                }`}
              >
                <span className="relative block overflow-hidden rounded bg-white">
                  <img src={m.anh[0]} alt={m.ten} loading="lazy" className="block aspect-16/10 w-full object-cover object-top" />
                  <span className={`absolute left-1.5 top-1.5 flex items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 to-blue-500 font-black text-white ${k.huyHieu}`}>{i + 1}</span>
                </span>

                <span className={`flex flex-1 flex-col px-1 ${dau ? 'pb-1 pt-3' : 'pb-0.5 pt-2'}`}>
                  {dau && <span className="mb-1 w-fit rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-amber-950">Bán chạy nhất</span>}
                  <span className={`block truncate font-bold text-white group-hover:text-cyan-300 ${dau ? 'text-base' : 'text-sm'}`}>{m.ten}</span>
                  <span className="mt-0.5 flex items-center gap-1 text-[11px] text-blue-200/80">
                    <span className="truncate">{loaiList.find((l) => l.id === m.loai)?.ten}</span>
                    <span className="flex-none">
                      · <span className="text-amber-400">★</span> {m.danhGia.diem.toFixed(1)}
                    </span>
                  </span>
                  <span className="mt-auto flex items-end justify-between gap-2 pt-2">
                    <span className="min-w-0 truncate">
                      <span className={`font-extrabold text-red-400 ${dau ? 'text-lg' : 'text-sm'}`}>{dinhDangGia(m.gia)}</span>
                      {dau && laKhuyenMai(m) && <span className="ml-1.5 text-[11px] text-blue-200/50 line-through">{dinhDangGia(m.giaGoc)}</span>}
                    </span>
                    <span className="flex-none text-right text-[11px] leading-tight text-blue-200/80">
                      <b className={`block font-extrabold text-cyan-300 ${dau ? 'text-xl' : 'text-base'}`}>{m.luotBan}</b>
                      đã bán
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default KhungBanChay;
