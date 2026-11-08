import { useState } from 'react';
import TruongNhap from '../../components/bieumau/TruongNhap';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import mauWeb from '../../data/mauWeb';
import { doc, ghi } from '../../utils/luuTru';

// Phiếu báo lỗi lưu trên trình duyệt (chưa có backend):
//   wd_phieu_ho_tro: [{ ma, ngay, hoTen, email, sdt, loai, mau, moTa }]
const KHOA_PHIEU = 'wd_phieu_ho_tro';

const LOAI_VAN_DE = ['Lỗi hiển thị trên mẫu website', 'Không dùng thử được bản demo', 'Lỗi mã nguồn, tải xuống hoặc cài đặt', 'Thanh toán và đơn hàng', 'Vấn đề khác'];
const MO_TA_TOI_THIEU = 20;
const MO_TA_TOI_DA = 1000;

const kieuO = (loi) =>
  `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 ${loi ? 'border-red-400 focus:ring-red-200' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200'}`;

const kiemTra = (du) => {
  const l = {};
  if (!du.hoTen.trim()) l.hoTen = 'Vui lòng nhập họ và tên';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(du.email.trim())) l.email = 'Email chưa đúng, ví dụ: ten@gmail.com';
  if (du.sdt && !/^0\d{9}$/.test(du.sdt)) l.sdt = 'Số điện thoại gồm 10 số, bắt đầu bằng 0';
  if (!du.loai) l.loai = 'Vui lòng chọn loại vấn đề';
  if (du.moTa.trim().length < MO_TA_TOI_THIEU) l.moTa = `Vui lòng mô tả rõ hơn, ít nhất ${MO_TA_TOI_THIEU} ký tự`;
  return l;
};

// Khung gửi khó khăn khi dùng thử hoặc lỗi sản phẩm. Đã đăng nhập thì điền sẵn họ tên, email, số điện thoại
function FormBaoLoi() {
  const { user } = useTaiKhoan();
  const trongNoiDung = { loai: '', mau: '', moTa: '' };
  const [du, setDu] = useState({ hoTen: user?.hoTen ?? '', email: user?.email ?? '', sdt: user?.sdt ?? '', ...trongNoiDung });
  const [loi, setLoi] = useState({});
  const [maDaGui, setMaDaGui] = useState(null); // có mã phiếu thì khung đổi sang báo thành công
  const dsMau = [...mauWeb].sort((a, b) => a.ten.localeCompare(b.ten, 'vi'));

  const doi = (truong) => (e) => {
    setDu({ ...du, [truong]: e.target.value });
    setLoi({ ...loi, [truong]: '', chung: '' });
  };

  const gui = (e) => {
    e.preventDefault();
    const l = kiemTra(du);
    setLoi(l);
    const oLoiDau = ['hoTen', 'email', 'sdt', 'loai', 'moTa'].find((k) => l[k]);
    if (oLoiDau) return document.getElementById(`bao-loi-${oLoiDau}`)?.focus();

    const ds = doc(KHOA_PHIEU, []);
    const ma = `PH${String(ds.length + 1).padStart(3, '0')}`;
    const phieu = { ma, ngay: new Date().toISOString(), hoTen: du.hoTen.trim(), email: du.email.trim(), sdt: du.sdt, loai: du.loai, mau: du.mau, moTa: du.moTa.trim() };
    if (!ghi(KHOA_PHIEU, [...ds, phieu])) return setLoi({ chung: 'Chưa gửi được do trình duyệt đang chặn lưu dữ liệu. Bạn vui lòng thử lại hoặc gọi 0989 264 583.' });
    setMaDaGui(ma);
  };

  if (maDaGui) {
    return (
      <div role="status" className="rounded-2xl bg-white p-8 text-center shadow-2xl shadow-blue-950/30">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m5 13 4 4L19 7" />
          </svg>
        </span>
        <h3 className="mt-4 text-xl font-extrabold text-slate-900">Đã gửi thành công</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Mã phiếu của bạn là <strong className="font-bold text-blue-700">{maDaGui}</strong>. Đội ngũ hỗ trợ sẽ kiểm tra và phản hồi qua email <strong className="font-semibold text-slate-800">{du.email.trim()}</strong>.
        </p>
        <button
          type="button"
          onClick={() => {
            setDu({ ...du, ...trongNoiDung });
            setMaDaGui(null);
          }}
          className="mt-6 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:border-blue-400 hover:text-blue-700"
        >
          Gửi vấn đề khác
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={gui} noValidate className="rounded-2xl bg-white p-5 text-left shadow-2xl shadow-blue-950/30 sm:p-7">
      <h3 className="text-lg font-extrabold text-slate-900">Gửi vấn đề bạn đang gặp</h3>
      <p className="mt-1 text-sm text-slate-500">
        Các mục có dấu <span className="font-semibold text-red-500">*</span> là bắt buộc.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <TruongNhap id="bao-loi-hoTen" nhan="Họ và tên *" value={du.hoTen} onChange={doi('hoTen')} loi={loi.hoTen} placeholder="Nguyễn Văn A" autoComplete="name" />
        <TruongNhap id="bao-loi-email" nhan="Email nhận phản hồi *" type="email" value={du.email} onChange={doi('email')} loi={loi.email} placeholder="ten@gmail.com" autoComplete="email" />
        <TruongNhap id="bao-loi-sdt" nhan="Số điện thoại" type="tel" value={du.sdt} onChange={doi('sdt')} loi={loi.sdt} placeholder="09xx xxx xxx" autoComplete="tel" />

        <div>
          <label htmlFor="bao-loi-loai" className="mb-1.5 block text-sm font-medium text-slate-700">
            Loại vấn đề *
          </label>
          <select id="bao-loi-loai" value={du.loai} onChange={doi('loai')} aria-invalid={!!loi.loai} className={kieuO(loi.loai)}>
            <option value="">Chọn loại vấn đề</option>
            {LOAI_VAN_DE.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          {loi.loai && <p className="mt-1 text-xs text-red-500">{loi.loai}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="bao-loi-mau" className="mb-1.5 block text-sm font-medium text-slate-700">
            Mẫu website liên quan
          </label>
          <select id="bao-loi-mau" value={du.mau} onChange={doi('mau')} className={kieuO(false)}>
            <option value="">Không có hoặc chưa rõ</option>
            {dsMau.map((m) => (
              <option key={m.id} value={m.id}>
                {m.ten}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="bao-loi-moTa" className="mb-1.5 block text-sm font-medium text-slate-700">
            Mô tả chi tiết *
          </label>
          <textarea
            id="bao-loi-moTa"
            rows={4}
            maxLength={MO_TA_TOI_DA}
            value={du.moTa}
            onChange={doi('moTa')}
            aria-invalid={!!loi.moTa}
            placeholder="Bạn đang làm gì thì gặp lỗi, lỗi hiện ra thế nào, dùng thiết bị và trình duyệt nào..."
            className={`${kieuO(loi.moTa)} resize-y`}
          />
          <div className="mt-1 flex items-start justify-between gap-3 text-xs">
            <p className="text-red-500">{loi.moTa}</p>
            <p className="flex-none text-slate-400">
              {du.moTa.length}/{MO_TA_TOI_DA}
            </p>
          </div>
        </div>
      </div>

      {loi.chung && (
        <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-600">
          {loi.chung}
        </p>
      )}

      <button type="submit" className="mt-4 w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-blue-500 active:scale-[0.99]">
        Gửi cho đội ngũ hỗ trợ
      </button>
    </form>
  );
}

export default FormBaoLoi;
