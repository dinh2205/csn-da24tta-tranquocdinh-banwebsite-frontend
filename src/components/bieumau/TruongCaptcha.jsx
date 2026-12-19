import TruongNhap from './TruongNhap';

// Độ nghiêng và lệch của từng ký tự (cố định theo vị trí để mã không nhảy khi gõ)
const NGHIENG = [-12, 8, -6, 12, -9];
const LECH = [-2, 2, -1, 3, -3];

// Ô nhập mã captcha + khung hiện mã + nút đổi mã. mt-[26px]: khung mã thẳng hàng với ô nhập (bỏ qua chiều cao nhãn), anNhan thì không cần
function TruongCaptcha({ ma, value, onChange, loi, onDoiMa, anNhan }) {
  const lech = anNhan ? '' : 'mt-[26px]';
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-start gap-2">
      <TruongNhap id="captcha" nhan="Mã xác thực *" anNhan={anNhan} value={value} onChange={onChange} loi={loi} placeholder={anNhan ? 'Mã xác thực' : 'Nhập mã'} maxLength={ma.length} autoComplete="off" />
      <div
        role="img"
        aria-label={`Mã xác thực: ${ma.split('').join(' ')}`}
        className={`${lech} flex h-[42px] select-none items-center justify-center gap-1 rounded-lg bg-[repeating-linear-gradient(135deg,#e0ecff_0_6px,#f1f6ff_6px_12px)] px-3 text-lg font-black italic text-[#0b3393] ring-1 ring-blue-200`}
      >
        {ma.split('').map((kyTu, i) => (
          <span key={i} style={{ transform: `rotate(${NGHIENG[i]}deg) translateY(${LECH[i]}px)` }}>
            {kyTu}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={onDoiMa}
        aria-label="Đổi mã khác"
        title="Đổi mã khác"
        className={`${lech} flex h-[42px] w-[42px] items-center justify-center rounded-lg border border-slate-300 text-slate-500 transition hover:border-blue-400 hover:text-blue-600 active:scale-95`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" />
        </svg>
      </button>
    </div>
  );
}

export default TruongCaptcha;
