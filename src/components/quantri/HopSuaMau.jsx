import { useEffect, useState } from 'react';
import HopXacNhan from '../chung/HopXacNhan';
import { loaiList, mauList, nganhList } from '../../data/danhmuc';
import { suaMau, themMau } from '../../data/quanLyMau';
import { dinhDangGia } from '../../utils/chuyenDoi';

// Hộp form Thêm / Sửa mẫu website ở trang Quản trị → Mẫu website.
//   mau    : mẫu đang sửa (null = thêm mẫu mới)
//   onDong : đóng hộp; onXong(cau): lưu xong, cau là câu thông báo
// Bố cục: cột trái là các nhóm nhập (Thông tin, Giá, Phân loại, Hình ảnh, Các trang trên menu),
// cột phải là thẻ xem trước cập nhật theo từng ô nhập.
// Hình ảnh:
//   - Ảnh đại diện (anh[0]) : ảnh thẻ mẫu, khổ ngang
//   - Ảnh toàn trang        : anhToanTrang['may-tinh'], rê chuột vào thẻ thì cuộn từ đầu tới cuối trang
//   - Các trang trên menu   : anhTrang [{ ten, anh }], hiện ở trang chi tiết mẫu. Bắt đầu với khung "Trang chủ",
//                             bấm "Thêm trang" để nhập tiếp Giới thiệu, Liên hệ...
// Ảnh chọn từ máy được thu nhỏ (định dạng webp) trước khi lưu vào trình duyệt.

// Thu nhỏ ảnh: rộng tối đa `rong` px; ảnh toàn trang rất dài nên giới hạn thêm chiều cao canvas
const thuNhoAnh = (file, rong = 1200, chatLuong = 0.8) =>
  new Promise((xong, loi) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const tiLe = Math.min(1, rong / img.width, 16000 / img.height);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * tiLe);
      canvas.height = Math.round(img.height * tiLe);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      xong(canvas.toDataURL('image/webp', chatLuong));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      loi(new Error('Không đọc được ảnh'));
    };
    img.src = url;
  });

// 300000 → "300.000" khi gõ
const phanNghin = (chuoi) => String(chuoi).replace(/\D/g, '').replace(/^0+(?=\d)/, '').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const raSo = (chuoi) => (chuoi === '' ? null : Number(String(chuoi).replace(/\D/g, '')));

const O = 'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15';
const NHAN = 'mb-1.5 block text-sm font-semibold text-slate-700';

function Icon({ d, className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={`flex-none ${className}`} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
const IC = {
  thongTin: 'M4 6h16M4 12h10M4 18h7',
  gia: 'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  phanLoai: 'M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8ZM7.5 7.5h.01',
  anh: 'M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5M15 9h.01',
  trang: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  tai: 'M12 16V4M7 9l5-5 5 5M5 20h14',
  xoa: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
};

// Nhóm nhập có tiêu đề + icon
function Nhom({ icon, ten, moTa, children, phai }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="mb-4 flex items-start gap-3">
        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Icon d={icon} className="h-4.5 w-4.5" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-slate-900">{ten}</h3>
          {moTa && <p className="text-xs text-slate-500">{moTa}</p>}
        </div>
        {phai}
      </div>
      {children}
    </section>
  );
}

// Ô tải ảnh: bấm hoặc kéo thả; có ảnh thì hiện ảnh + nút Đổi / Xóa
function OAnh({ anh, onChon, onXoa, dangXuLy, tiLe = 'aspect-[16/10]', goiY, cuon = false, loi }) {
  const [keo, setKeo] = useState(false);
  const nhan = (file) => file && onChon(file);
  return (
    <div>
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setKeo(true);
        }}
        onDragLeave={() => setKeo(false)}
        onDrop={(e) => {
          e.preventDefault();
          setKeo(false);
          nhan(e.dataTransfer.files?.[0]);
        }}
        className={`group relative block cursor-pointer overflow-hidden rounded-xl border-2 transition ${tiLe} ${
          anh ? 'border-slate-200' : keo ? 'border-dashed border-blue-500 bg-blue-50' : loi ? 'border-dashed border-red-300 bg-red-50/40' : 'border-dashed border-slate-300 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/40'
        }`}
      >
        {anh ? (
          cuon ? (
            <span className="block h-full overflow-y-auto [scrollbar-width:thin]">
              <img src={anh} alt="" className="block w-full" />
            </span>
          ) : (
            <img src={anh} alt="" className="h-full w-full object-cover object-top" />
          )
        ) : (
          <span className="flex h-full flex-col items-center justify-center gap-1.5 p-3 text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-blue-600 shadow-sm">
              <Icon d={IC.tai} className="h-5 w-5" />
            </span>
            <span className="text-sm font-semibold text-slate-700">{dangXuLy ? 'Đang xử lý ảnh…' : 'Bấm hoặc kéo ảnh vào đây'}</span>
            {goiY && <span className="text-xs text-slate-500">{goiY}</span>}
          </span>
        )}
        {anh && (
          <span className="absolute inset-x-2 bottom-2 flex justify-end gap-1.5 opacity-0 transition group-hover:opacity-100 [@media(hover:none)]:opacity-100">
            <span className="rounded-lg bg-slate-900/75 px-2.5 py-1 text-xs font-semibold text-white">{dangXuLy ? 'Đang xử lý…' : 'Đổi ảnh'}</span>
          </span>
        )}
        <input type="file" accept="image/*" onChange={(e) => (nhan(e.target.files?.[0]), (e.target.value = ''))} className="sr-only" />
      </label>
      {anh && onXoa && (
        <button type="button" onClick={onXoa} className="mt-1.5 text-xs font-semibold text-slate-500 hover:text-red-600">
          Bỏ ảnh
        </button>
      )}
      {loi && <p className="mt-1 text-xs text-red-500">{loi}</p>}
    </div>
  );
}

function HopSuaMau({ mau, onDong, onXong }) {
  const laThem = !mau;
  // Mẫu đang nghỉ Flash Sale tạm về giá gốc: form vẫn hiện giá đã khai báo
  const giaKhaiBao = mau?.giaDaNghi ?? mau;
  const [du, setDu] = useState({
    ten: mau?.ten ?? '',
    gia: mau ? phanNghin(giaKhaiBao.gia) : '',
    giaGoc: giaKhaiBao?.giaGoc ? phanNghin(giaKhaiBao.giaGoc) : '',
    moTa: mau?.moTa ?? '',
    loai: mau?.loai ?? loaiList[0].id,
    nganh: mau?.nganh ?? nganhList[0].id,
    mau: mau?.mau ?? mauList[0].id,
    boCuc: mau?.boCuc ?? '',
    demo: mau?.demo ?? '',
  });
  const [anhDaiDien, setAnhDaiDien] = useState(mau?.anh?.[0] && mau.anh[0] !== '#' ? mau.anh[0] : '');
  const [anhToanTrang, setAnhToanTrang] = useState(mau?.anhToanTrang?.['may-tinh'] && mau.anhToanTrang['may-tinh'] !== '#' ? mau.anhToanTrang['may-tinh'] : '');
  // Các trang trên menu: mỗi khung 1 trang (tên + ảnh); mẫu mới bắt đầu với khung "Trang chủ"
  const [cacTrang, setCacTrang] = useState(() => (mau?.anhTrang?.length ? mau.anhTrang.map((t, i) => ({ khoa: i, ...t })) : [{ khoa: 0, ten: 'Trang chủ', anh: '' }]));
  const [loi, setLoi] = useState({});
  const [dangXuLy, setDangXuLy] = useState(''); // khóa ô ảnh đang xử lý

  useEffect(() => {
    const nhanPhim = (e) => e.key === 'Escape' && onDong();
    document.addEventListener('keydown', nhanPhim);
    return () => document.removeEventListener('keydown', nhanPhim);
  }, [onDong]);

  // Gõ lại vào ô nào thì bỏ báo lỗi của ô đó
  const doi = (truong, dinhDang) => (e) => {
    const v = dinhDang ? dinhDang(e.target.value) : e.target.value;
    setDu((p) => ({ ...p, [truong]: v }));
    setLoi((l) => ({ ...l, [truong]: undefined }));
  };

  // Đọc + thu nhỏ ảnh rồi gọi datAnh; khoa để hiện "Đang xử lý" đúng ô
  const docAnh = (khoa, datAnh, rong, chatLuong) => async (file) => {
    if (!file.type.startsWith('image/')) return setLoi((l) => ({ ...l, [khoa]: 'Vui lòng chọn file ảnh (png, jpg, webp)' }));
    setDangXuLy(khoa);
    try {
      datAnh(await thuNhoAnh(file, rong, chatLuong));
      setLoi((l) => ({ ...l, [khoa]: undefined }));
    } catch {
      setLoi((l) => ({ ...l, [khoa]: 'Không đọc được ảnh này, vui lòng chọn ảnh khác' }));
    }
    setDangXuLy('');
  };

  const doiTrang = (khoa, thayDoi) => setCacTrang((ds) => ds.map((t) => (t.khoa === khoa ? { ...t, ...thayDoi } : t)));
  const themTrang = () => setCacTrang((ds) => [...ds, { khoa: Date.now(), ten: '', anh: '' }]);
  const boTrang = (khoa) => setCacTrang((ds) => ds.filter((t) => t.khoa !== khoa));
  // Hỏi lại trước khi xóa 1 trang trong danh sách trang của mẫu
  const [canBoTrang, setCanBoTrang] = useState(null);
  const doiCho = (i, huong) =>
    setCacTrang((ds) => {
      const moi = [...ds];
      [moi[i], moi[i + huong]] = [moi[i + huong], moi[i]];
      return moi;
    });

  const luu = (e) => {
    e.preventDefault();
    const l = {};
    if (!du.ten.trim()) l.ten = 'Vui lòng nhập tên mẫu';
    const gia = raSo(du.gia);
    if (gia === null || !Number.isInteger(gia) || gia < 0) l.gia = 'Nhập giá bán (đồng)';
    const giaGoc = raSo(du.giaGoc);
    if (giaGoc !== null && giaGoc <= (gia ?? 0)) l.giaGoc = 'Giá gốc phải lớn hơn giá bán (bỏ trống nếu không khuyến mãi)';
    if (!du.moTa.trim()) l.moTa = 'Vui lòng nhập mô tả ngắn';
    if (!du.boCuc.trim()) l.boCuc = 'Vui lòng nhập bố cục, vd: Landing 1 trang';
    if (!anhDaiDien) l.anhDaiDien = 'Vui lòng chọn ảnh đại diện cho mẫu';
    if (du.demo.trim() && !mau?.tuThuMuc && !/^https?:\/\/\S+$/.test(du.demo.trim())) l.demo = 'Link demo phải bắt đầu bằng http:// hoặc https://';
    const trangCoAnh = cacTrang.filter((t) => t.anh);
    if (trangCoAnh.some((t) => !t.ten.trim())) l.cacTrang = 'Trang nào có ảnh thì cần đặt tên (vd Giới thiệu)';
    setLoi(l);
    if (Object.keys(l).length > 0) return;

    const ket = {
      ten: du.ten.trim(),
      gia,
      giaGoc,
      moTa: du.moTa.trim(),
      loai: du.loai,
      nganh: du.nganh,
      mau: du.mau,
      boCuc: du.boCuc.trim(),
      // Mẫu gốc (có thư mục public/mau-web) đã có bản demo riêng nên không đổi link demo
      ...(!mau?.tuThuMuc && { demo: du.demo.trim() || null }),
      // Ảnh đại diện là ảnh đầu; các ảnh khác của mẫu giữ nguyên
      anh: [anhDaiDien, ...(mau?.anh?.slice(1) ?? [])],
      anhToanTrang: anhToanTrang ? { ...mau?.anhToanTrang, 'may-tinh': anhToanTrang } : null,
      anhTrang: trangCoAnh.map((t) => ({ ten: t.ten.trim(), anh: t.anh })),
    };
    const ok = laThem ? themMau(ket) : suaMau(mau.id, ket);
    if (!ok) {
      setLoi({ chung: 'Trình duyệt đã hết chỗ lưu ảnh. Hãy dùng ảnh nhỏ hơn hoặc bớt số trang.' });
      return;
    }
    onXong(laThem ? `Đã thêm mẫu "${ket.ten}"` : `Đã cập nhật mẫu "${ket.ten}"`);
  };

  // Xem trước thẻ
  const giaSo = raSo(du.gia) ?? 0;
  const giaGocSo = raSo(du.giaGoc);
  const giam = giaGocSo && giaGocSo > giaSo ? Math.round((1 - giaSo / giaGocSo) * 100) : 0;
  const tenLoai = loaiList.find((x) => x.id === du.loai)?.ten;
  const tenNganh = nganhList.find((x) => x.id === du.nganh)?.ten;
  const soTrangCoAnh = cacTrang.filter((t) => t.anh).length;
  const viec = [
    ['Tên, giá, mô tả', du.ten.trim() && du.gia && du.moTa.trim() && du.boCuc.trim()],
    ['Ảnh đại diện', anhDaiDien],
    ['Ảnh toàn trang', anhToanTrang],
    [`Các trang trên menu (${soTrangCoAnh})`, soTrangCoAnh > 0],
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onDong()}>
      {canBoTrang && (
        <HopXacNhan
          nguyHiem
          tieuDe="Xóa trang này?"
          noiDung={`Trang "${canBoTrang.ten || 'chưa đặt tên'}" và ảnh của trang sẽ bị bỏ khỏi mẫu khi bạn lưu.`}
          nutXacNhan="Xóa trang"
          onXacNhan={() => { boTrang(canBoTrang.khoa); setCanBoTrang(null); }}
          onHuy={() => setCanBoTrang(null)}
        />
      )}
      <form role="dialog" aria-modal="true" aria-labelledby="tieu-de-sua-mau" onSubmit={luu} noValidate className="tb-truot flex max-h-full w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-slate-50 shadow-2xl">
        {/* ĐẦU HỘP */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
          <div className="min-w-0">
            <h2 id="tieu-de-sua-mau" className="truncate text-xl font-extrabold text-slate-900">
              {laThem ? 'Thêm mẫu website mới' : `Sửa mẫu: ${mau.ten}`}
            </h2>
            <p className="text-sm text-slate-500">Điền thông tin, tải ảnh, bên phải là thẻ mẫu khách sẽ thấy.</p>
          </div>
          <button type="button" onClick={onDong} aria-label="Đóng" className="flex h-9 w-9 flex-none items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900">
            <Icon d="M6 6l12 12M18 6L6 18" />
          </button>
        </div>

        <div className="grid min-h-0 flex-1 gap-5 overflow-y-auto p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          {/* CỘT TRÁI: CÁC NHÓM NHẬP */}
          <div className="min-w-0 space-y-5">
            <Nhom icon={IC.thongTin} ten="Thông tin mẫu">
              <div className="space-y-4">
                <label className="block">
                  <span className={NHAN}>Tên mẫu *</span>
                  <input value={du.ten} onChange={doi('ten')} placeholder="vd Phòng khám MedCare" className={`${O} ${loi.ten ? 'border-red-400' : ''}`} />
                  {loi.ten && <span className="mt-1 block text-xs text-red-500">{loi.ten}</span>}
                </label>
                <label className="block">
                  <span className={NHAN}>Mô tả ngắn *</span>
                  <textarea rows={3} value={du.moTa} onChange={doi('moTa')} placeholder="Website gồm những trang, chức năng gì..." className={`${O} resize-y ${loi.moTa ? 'border-red-400' : ''}`} />
                  {loi.moTa && <span className="mt-1 block text-xs text-red-500">{loi.moTa}</span>}
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className={NHAN}>Bố cục *</span>
                    <input value={du.boCuc} onChange={doi('boCuc')} placeholder="vd Landing + 4 mục" className={`${O} ${loi.boCuc ? 'border-red-400' : ''}`} />
                    {loi.boCuc && <span className="mt-1 block text-xs text-red-500">{loi.boCuc}</span>}
                  </label>
                  {!mau?.tuThuMuc && (
                    <label className="block">
                      <span className={NHAN}>Link demo</span>
                      <input value={du.demo} onChange={doi('demo')} placeholder="https://..." className={`${O} ${loi.demo ? 'border-red-400' : ''}`} />
                      {loi.demo && <span className="mt-1 block text-xs text-red-500">{loi.demo}</span>}
                    </label>
                  )}
                </div>
              </div>
            </Nhom>

            <div className="grid gap-5 xl:grid-cols-2">
              <Nhom icon={IC.gia} ten="Giá bán">
                <div className="space-y-4">
                  {[
                    ['gia', 'Giá bán *', 'vd 300.000'],
                    ['giaGoc', 'Giá gốc (có = đang khuyến mãi)', 'Bỏ trống nếu không giảm'],
                  ].map(([truong, nhan, goiY]) => (
                    <label key={truong} className="block">
                      <span className={NHAN}>{nhan}</span>
                      <span className="relative block">
                        <input value={du[truong]} onChange={doi(truong, phanNghin)} inputMode="numeric" placeholder={goiY} className={`${O} pr-9 ${loi[truong] ? 'border-red-400' : ''}`} />
                        <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">đ</span>
                      </span>
                      {loi[truong] && <span className="mt-1 block text-xs text-red-500">{loi[truong]}</span>}
                    </label>
                  ))}
                  {giam > 0 && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600">Đang giảm {giam}%</p>}
                </div>
              </Nhom>

              <Nhom icon={IC.phanLoai} ten="Phân loại">
                <div className="space-y-4">
                  {[
                    ['loai', 'Danh mục', loaiList],
                    ['nganh', 'Lĩnh vực', nganhList],
                    ['mau', 'Màu chủ đạo', mauList],
                  ].map(([truong, nhan, ds]) => (
                    <label key={truong} className="block">
                      <span className={NHAN}>{nhan}</span>
                      <select value={du[truong]} onChange={doi(truong)} className={O}>
                        {ds.map((x) => (
                          <option key={x.id} value={x.id}>
                            {x.ten}
                          </option>
                        ))}
                      </select>
                    </label>
                  ))}
                </div>
              </Nhom>
            </div>

            <Nhom icon={IC.anh} ten="Hình ảnh" moTa="Ảnh đại diện hiện trên thẻ. Ảnh toàn trang: rê chuột vào thẻ sẽ cuộn từ đầu tới cuối trang.">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <span className={NHAN}>Ảnh đại diện *</span>
                  <OAnh anh={anhDaiDien} onChon={docAnh('anhDaiDien', setAnhDaiDien, 1200)} dangXuLy={dangXuLy === 'anhDaiDien'} goiY="Ảnh chụp đầu trang chủ, khổ ngang" loi={loi.anhDaiDien} />
                </div>
                <div>
                  <span className={NHAN}>Ảnh toàn trang</span>
                  <OAnh
                    anh={anhToanTrang}
                    onChon={docAnh('anhToanTrang', setAnhToanTrang, 1000, 0.72)}
                    onXoa={() => setAnhToanTrang('')}
                    dangXuLy={dangXuLy === 'anhToanTrang'}
                    cuon
                    goiY="Ảnh chụp cả trang chủ từ trên xuống dưới"
                    loi={loi.anhToanTrang}
                  />
                </div>
              </div>
            </Nhom>

            <Nhom
              icon={IC.trang}
              ten="Các trang trên menu"
              moTa="Mỗi khung là 1 trang của mẫu, hiện ở trang chi tiết. Xong khung này thì bấm Thêm trang để nhập tiếp."
              phai={<span className="flex-none rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">{soTrangCoAnh} trang</span>}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {cacTrang.map((t, i) => (
                  <div key={t.khoa} className="rounded-xl border border-slate-200 bg-slate-50/60 p-3">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">{i + 1}</span>
                      <input
                        value={t.ten}
                        onChange={(e) => doiTrang(t.khoa, { ten: e.target.value })}
                        placeholder={i === 0 ? 'Trang chủ' : 'vd Giới thiệu'}
                        aria-label={`Tên trang ${i + 1}`}
                        className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-900 outline-none focus:border-blue-500"
                      />
                      <button type="button" disabled={i === 0} onClick={() => doiCho(i, -1)} aria-label="Đưa lên trước" className="rounded-md p-1 text-slate-400 hover:bg-white hover:text-slate-700 disabled:opacity-30">
                        <Icon d="M15 18l-6-6 6-6" className="h-4 w-4" />
                      </button>
                      <button type="button" disabled={i === cacTrang.length - 1} onClick={() => doiCho(i, 1)} aria-label="Đưa ra sau" className="rounded-md p-1 text-slate-400 hover:bg-white hover:text-slate-700 disabled:opacity-30">
                        <Icon d="M9 18l6-6-6-6" className="h-4 w-4" />
                      </button>
                      <button type="button" onClick={() => setCanBoTrang(t)} aria-label={`Xóa trang ${t.ten || i + 1}`} className="rounded-md p-1 text-slate-400 hover:bg-white hover:text-red-600">
                        <Icon d={IC.xoa} className="h-4 w-4" />
                      </button>
                    </div>
                    <OAnh anh={t.anh} onChon={docAnh(`trang-${t.khoa}`, (a) => doiTrang(t.khoa, { anh: a }), 1000, 0.72)} dangXuLy={dangXuLy === `trang-${t.khoa}`} goiY="Ảnh chụp trang này" />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={themTrang}
                  className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 text-sm font-semibold text-slate-500 transition hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-700"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
                    <Icon d="M12 5v14M5 12h14" />
                  </span>
                  Thêm trang
                </button>
              </div>
              {loi.cacTrang && <p className="mt-2 text-xs text-red-500">{loi.cacTrang}</p>}
            </Nhom>
          </div>

          {/* CỘT PHẢI: XEM TRƯỚC THẺ + VIỆC CẦN LÀM */}
          <aside className="space-y-4 lg:sticky lg:top-0 lg:self-start">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Xem trước thẻ mẫu</p>
            <article className="overflow-hidden rounded-xl bg-white shadow-md ring-1 ring-slate-200">
              <div className="relative aspect-[16/10] bg-slate-100">
                {anhDaiDien ? <img src={anhDaiDien} alt="" className="h-full w-full object-cover object-top" /> : <span className="flex h-full items-center justify-center text-sm text-slate-400">Chưa có ảnh đại diện</span>}
                <span className="absolute left-2.5 top-2.5 flex gap-1.5">
                  {giam > 0 && <span className="rounded-md bg-red-500 px-2 py-0.5 text-sm font-bold text-white shadow">-{giam}%</span>}
                  {laThem && <span className="rounded-md bg-emerald-500 px-2 py-0.5 text-sm font-bold uppercase text-white shadow">Mới</span>}
                </span>
              </div>
              <div className="p-4">
                <p className="line-clamp-2 font-bold text-slate-900">{du.ten.trim() || 'Tên mẫu'}</p>
                <p className="mt-0.5 truncate text-xs text-slate-500">
                  {tenLoai} · {tenNganh}
                </p>
                <p className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="so-tien text-lg font-bold text-red-600">{dinhDangGia(giaSo)}</span>
                  {giam > 0 && <span className="text-sm text-slate-400 line-through">{dinhDangGia(giaGocSo)}</span>}
                </p>
              </div>
            </article>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="mb-3 text-sm font-bold text-slate-900">Đã điền</p>
              <ul className="space-y-2 text-sm">
                {viec.map(([ten, xong]) => (
                  <li key={ten} className="flex items-center gap-2.5">
                    <span className={`flex h-5 w-5 flex-none items-center justify-center rounded-full ${xong ? 'bg-emerald-500 text-white' : 'border-2 border-slate-300'}`}>
                      {xong && <Icon d="M5 12l5 5 9-10" className="h-3 w-3" />}
                    </span>
                    <span className={xong ? 'text-slate-800' : 'text-slate-500'}>{ten}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* CHÂN HỘP */}
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 bg-white px-6 py-4">
          {loi.chung && <p className="mr-auto text-sm font-semibold text-red-600">{loi.chung}</p>}
          {!loi.chung && Object.values(loi).some(Boolean) && <p className="mr-auto text-sm font-semibold text-red-600">Còn ô chưa điền đúng, xem chữ đỏ phía trên.</p>}
          <button type="button" onClick={onDong} className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            Hủy
          </button>
          <button type="submit" disabled={!!dangXuLy} className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-8px_rgb(37_99_235/0.8)] transition hover:bg-blue-700 disabled:opacity-60">
            {laThem ? 'Thêm mẫu' : 'Lưu thay đổi'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default HopSuaMau;
