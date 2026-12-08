import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { loaiList } from '../../data/danhmuc';
import { tuKhoaTimNhieu } from '../../data/timKiem';
import { MUC_LIEN_QUAN, locTheoTuKhoa } from '../../pages/MauWeb/timKiemMau';
import { dinhDangGia } from '../../utils/chuyenDoi';
import { useGiongNoi } from '../../utils/useGiongNoi';

// Nút micro tìm bằng giọng nói: đang nghe thì đỏ + sóng lan (index.css .mic-nghe), bấm lần nữa để dừng
function NutMic({ dangNghe, onBam, className = '' }) {
  return (
    <button
      type="button"
      onClick={onBam}
      aria-label={dangNghe ? 'Dừng nghe' : 'Tìm bằng giọng nói'}
      aria-pressed={dangNghe}
      title={dangNghe ? 'Đang nghe... bấm để dừng' : 'Tìm bằng giọng nói'}
      className={`flex items-center justify-center rounded-full transition ${dangNghe ? 'mic-nghe bg-red-500 text-white' : 'text-slate-500 hover:bg-slate-100 hover:text-blue-700'} ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="9" y="3" width="6" height="11" rx="3" fill={dangNghe ? 'currentColor' : 'none'} />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v3M8.5 21h7" />
      </svg>
    </button>
  );
}

// Chờ ngừng gõ (ms) rồi mới lọc
const CHO_GO = 300;
// Số mẫu gợi ý tối đa trong khung xổ xuống
const SO_GOI_Y = 5;
// Màu khung gợi ý mặc định (xanh ngọc, giống nút Tìm kiếm mặc định)
const GOI_Y_MAC_DINH = { vien: 'border-cyan-400', nen: 'bg-cyan-50' };

// Ô tìm kiếm dùng chung, trang nào cũng có khung gợi ý. Trang Mẫu website: gõ tới đâu lọc tới đó; trang khác: bấm Tìm kiếm để chuyển trang
// className: thêm lớp cho khung ngoài (vd khoảng cách, vị trí)
// mauGoiY: { vien, nen } màu viền khung gợi ý + nền dòng đang chọn, cùng tông nút Tìm kiếm
// gon: kiểu đặt trên đầu trang (header): ô trắng bo góc, nút tròn kính lúp; bấm vào ô trống thì hiện từ khóa tìm nhiều
function OTimKiem({ placeholder = 'Tìm mẫu website...', className = '', mauGoiY = GOI_Y_MAC_DINH, gon = false }) {
  const { pathname } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const oTrangMau = pathname === '/mau-website';

  // Điền sẵn từ khóa đang có trên URL
  const tuKhoaUrl = searchParams.get('tim') ?? '';
  const [dangGo, setDangGo] = useState(tuKhoaUrl);

  // GỢI Ý (mọi trang): gõ tới đâu hiện tối đa 5 mẫu khớp nhất
  // (cùng cách chấm điểm với danh sách), bỏ mẫu đã mua
  const { daMua, mauCoLuotBan } = useDonHang();
  const [moGoiY, setMoGoiY] = useState(false);
  const [dongChon, setDongChon] = useState(-1); // dòng đang chọn bằng phím lên / xuống
  const chuGo = dangGo.trim();
  const ketQuaGoiY = useMemo(
    () => (chuGo ? locTheoTuKhoa(mauCoLuotBan.filter((m) => !daMua(m.id)), chuGo) : []),
    [chuGo, mauCoLuotBan, daMua],
  );
  const goiY = ketQuaGoiY.slice(0, SO_GOI_Y);
  const hienGoiY = moGoiY && chuGo !== '';
  // Ô gọn còn trống mà đang bấm vào: hiện từ khóa tìm nhiều
  const hienTimNhieu = gon && moGoiY && chuGo === '';

  const dongGoiY = () => {
    setMoGoiY(false);
    setDongChon(-1);
  };
  const moMau = (m) => {
    dongGoiY();
    navigate(`/mau-website/${m.id}`);
  };

  // Phím lên / xuống chọn dòng (quay vòng), Enter mở mẫu đang chọn, Esc đóng
  const xuLyPhim = (e) => {
    if (e.key === 'Escape') return dongGoiY();
    if (!hienGoiY || goiY.length === 0) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const buoc = e.key === 'ArrowDown' ? 1 : -1;
      setDongChon((i) => (i < 0 && buoc < 0 ? goiY.length - 1 : (i + buoc + goiY.length) % goiY.length));
    } else if (e.key === 'Enter' && goiY[dongChon]) {
      e.preventDefault();
      moMau(goiY[dongChon]);
    }
  };

  // Ghi ?tim= lên URL, giữ ?loai=. Bỏ ưu đãi / lĩnh vực trên link (chỉ dùng lúc bấm link), để gõ tìm không chọn lại ưu đãi đã bỏ
  const ghiTuKhoa = (chu) =>
    setSearchParams(
      (cu) => {
        const moi = new URLSearchParams(cu);
        ['uudai', 'nganh', 'giang-sinh'].forEach((k) => moi.delete(k));
        if (chu) moi.set('tim', chu);
        else moi.delete('tim');
        return moi;
      },
      { replace: true },
    );

  // URL đổi từ chỗ khác thì điền lại ô
  useEffect(() => {
    setDangGo((cu) => (cu.trim() === tuKhoaUrl ? cu : tuKhoaUrl));
  }, [tuKhoaUrl]);

  // Trang Mẫu website: ngừng gõ thì lọc, ô trống thì bỏ từ khóa ngay
  useEffect(() => {
    if (!oTrangMau) return;
    const chu = dangGo.trim();
    if (chu === tuKhoaUrl) return;
    const hen = setTimeout(() => ghiTuKhoa(chu), chu ? CHO_GO : 0);
    return () => clearTimeout(hen);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dangGo]);

  const xuLyTim = (e) => {
    e.preventDefault();
    dongGoiY();
    const chu = dangGo.trim();
    if (oTrangMau) {
      ghiTuKhoa(chu);
      return cuonKetQua();
    }
    if (!chu) return;
    navigate(`/mau-website?tim=${encodeURIComponent(chu)}`);
  };

  // TÌM BẰNG GIỌNG NÓI: chữ đang nghe hiện ngay vào ô; nói xong thì tìm luôn (trang Mẫu website lọc tại chỗ, trang khác chuyển sang)
  const timNgay = (chu) => {
    dongGoiY();
    if (oTrangMau) {
      ghiTuKhoa(chu);
      return cuonKetQua();
    }
    if (chu) navigate(`/mau-website?tim=${encodeURIComponent(chu)}`);
  };
  const giongNoi = useGiongNoi({
    onTamThoi: (chu) => setDangGo(chu),
    onXong: (chu) => {
      setDangGo(chu);
      if (chu) timNgay(chu);
    },
  });
  const bamMic = () => (giongNoi.dangNghe ? giongNoi.dung() : giongNoi.batDau());

  // Đang ở trang Mẫu website mà bấm tìm (Enter / nút / giọng nói): cuộn xuống thanh kết quả "Tìm thấy N mẫu"
  const cuonKetQua = () =>
    setTimeout(() => {
      const thanh = document.querySelector('.thanh-ket-qua');
      if (!thanh) return;
      const caoMenu = document.getElementById('thanh-menu')?.offsetHeight || 0;
      window.scrollTo({ top: thanh.getBoundingClientRect().top + window.scrollY - caoMenu - 44, behavior: 'smooth' });
    }, 120);

  // Thuộc tính chung của ô nhập (2 kiểu chỉ khác lớp CSS)
  const oNhap = {
    type: 'text',
    value: dangGo,
    onChange: (e) => {
      setDangGo(e.target.value);
      setMoGoiY(true);
      setDongChon(-1);
    },
    onFocus: () => setMoGoiY(true),
    onKeyDown: xuLyPhim,
    role: 'combobox',
    'aria-expanded': hienGoiY || hienTimNhieu,
    'aria-autocomplete': 'list',
    'aria-label': 'Tìm mẫu website',
    placeholder: giongNoi.dangNghe ? 'Đang nghe... bạn nói tên mẫu hoặc lĩnh vực' : placeholder,
  };

  return (
    <form
      onSubmit={xuLyTim}
      // Bấm ra ngoài ô + khung gợi ý thì đóng gợi ý
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && dongGoiY()}
      role="search"
      className={`relative ${gon ? 'w-full' : 'mx-auto max-w-2xl'} ${className}`}
    >
      {gon ? (
        <>
          <input
            {...oNhap}
            className="w-full rounded-full border-0 bg-white py-3 pl-6 pr-32 text-base text-slate-800 outline-none ring-1 ring-white/30 transition placeholder:text-slate-400 hover:shadow-[0_0_16px_rgba(34,211,238,0.6)] hover:ring-2 hover:ring-cyan-300 focus:shadow-[0_0_16px_rgba(34,211,238,0.6)] focus:ring-2 focus:ring-cyan-300"
          />
          {/* Nút ✕ xóa chữ */}
          {dangGo && (
            <button
              type="button"
              onClick={() => setDangGo('')}
              aria-label="Xóa từ khóa"
              className={`absolute top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-xs text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 ${giongNoi.coDuoc ? 'right-[5.25rem]' : 'right-12'}`}
            >
              ✕
            </button>
          )}
          {giongNoi.coDuoc && <NutMic dangNghe={giongNoi.dangNghe} onBam={bamMic} className="absolute right-12 top-1/2 h-9 w-9 -translate-y-1/2" />}
          {/* Kiểu gọn: nút tròn kính lúp nằm trong ô */}
          <button
            type="submit"
            aria-label="Tìm kiếm"
            className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-cyan-400 text-blue-950 transition hover:scale-105 hover:bg-cyan-300 active:scale-95"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
        </>
      ) : (
        <>
          <input
            {...oNhap}
            className="w-full rounded-2xl border-0 bg-white py-[1.1rem] pl-14 pr-52 text-base text-slate-800 shadow-xl shadow-blue-950/30 outline-none ring-1 ring-white/60 transition placeholder:text-slate-400 hover:ring-2 hover:ring-cyan-300 focus:ring-4 focus:ring-cyan-300/60"
          />
          {/* Nút ✕ xóa chữ */}
          {dangGo && (
            <button
              type="button"
              onClick={() => setDangGo('')}
              aria-label="Xóa từ khóa"
              className={`absolute top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 ${giongNoi.coDuoc ? 'right-[10.5rem]' : 'right-32'}`}
            >
              ✕
            </button>
          )}
          {giongNoi.coDuoc && <NutMic dangNghe={giongNoi.dangNghe} onBam={bamMic} className="absolute right-[7.5rem] top-1/2 h-10 w-10 -translate-y-1/2" />}
          <button
            type="submit"
            className="absolute right-2 top-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-bold text-blue-950 shadow-md transition hover:bg-cyan-300 active:scale-95"
          >
            Tìm kiếm
          </button>
        </>
      )}

      {/* Lỗi giọng nói (chưa cho phép micro, không nghe thấy...): bấm để tắt */}
      {giongNoi.loi && (
        <button type="button" onClick={giongNoi.xoaLoi} className="absolute inset-x-0 top-full z-40 mt-2 rounded-xl bg-amber-50 px-4 py-2.5 text-left text-sm font-medium text-amber-800 shadow-lg ring-1 ring-amber-200">
          🎙️ {giongNoi.loi} <span className="text-amber-500">✕</span>
        </button>
      )}

      {/* Ô trống: từ khóa tìm nhiều (bấm là tìm luôn) */}
      {hienTimNhieu && (
        <div className={`khung-goi-y absolute inset-x-0 top-full z-30 mt-2 rounded-2xl border-2 bg-white px-4 py-3 text-left shadow-2xl shadow-blue-950/25 ${mauGoiY.vien}`}>
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Tìm nhiều</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {tuKhoaTimNhieu.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  dongGoiY();
                  navigate(`/mau-website?tim=${encodeURIComponent(t)}`);
                }}
                className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700 transition hover:bg-cyan-100 hover:text-blue-900"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Khung gợi ý xổ xuống dưới ô, viền cùng màu nút Tìm kiếm */}
      {hienGoiY && (
        <div className={`khung-goi-y absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border-2 bg-white text-left shadow-2xl shadow-blue-950/25 ${mauGoiY.vien}`}>
          {goiY.length === 0 ? (
            <p className="px-5 py-4 text-sm text-slate-500">
              Không có mẫu phù hợp với "<span className="font-semibold text-slate-700">{chuGo}</span>"
            </p>
          ) : (
            <>
              <p className="px-5 pb-1 pt-3 text-xs font-bold uppercase tracking-wide text-slate-400">Gợi ý mẫu website</p>
              <ul role="listbox">
                {goiY.map((m, i) => (
                  <li key={m.id} role="option" aria-selected={i === dongChon}>
                    <button
                      type="button"
                      onClick={() => moMau(m)}
                      onMouseEnter={() => setDongChon(i)}
                      className={`flex w-full items-center gap-3 px-5 py-2.5 text-left transition ${i === dongChon ? mauGoiY.nen : ''}`}
                    >
                      <img src={m.anh[0]} alt="" loading="lazy" className="h-10 w-16 flex-none rounded-md object-cover object-top ring-1 ring-slate-200" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-slate-800">{m.ten}</span>
                        <span className="flex items-center gap-1.5 text-xs text-slate-500">
                          {/* Mức liên quan: khớp đúng chữ / cùng chủ đề */}
                          {MUC_LIEN_QUAN.get(m) === 'lien-quan' ? (
                            <span className="flex-none rounded-full bg-slate-100 px-1.5 py-px text-[10px] font-bold text-slate-500">Liên quan</span>
                          ) : (
                            <span className="flex-none rounded-full bg-emerald-50 px-1.5 py-px text-[10px] font-bold text-emerald-600">Phù hợp</span>
                          )}
                          <span className="truncate">{loaiList.find((l) => l.id === m.loai)?.ten}</span>
                        </span>
                      </span>
                      <span className="flex-none text-sm font-bold text-red-600">{dinhDangGia(m.gia)}</span>
                    </button>
                  </li>
                ))}
              </ul>
              {/* Xem hết kết quả = bấm Tìm kiếm */}
              <button type="submit" className="block w-full border-t border-slate-100 px-5 py-3 text-left text-sm font-semibold text-blue-700 transition hover:bg-slate-50">
                Xem tất cả {ketQuaGoiY.length} kết quả cho "{chuGo}"
              </button>
            </>
          )}
        </div>
      )}
    </form>
  );
}

export default OTimKiem;
