import KhungBanChay from '../../components/sanpham/KhungBanChay';

const DAI_LUA = Array.from({ length: 18 }, (_, i) => i);

function KhoiBanChay() {
  return (
    <div className="khung-giap pt-10 sm:pt-14">
      <section className="relative z-20 bg-linear-to-br from-blue-800 via-blue-600 to-sky-600">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="lv-quang absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(103_232_249/0.35),transparent)]" />
          <div className="lv-quang-2 absolute -right-32 -bottom-40 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(125_211_252/0.4),transparent)]" />
          <svg viewBox="0 0 1440 600" preserveAspectRatio="none" className="absolute inset-y-0 -left-[4%] h-full w-[108%] lv-lua text-white" fill="none" stroke="currentColor">
            <g>
              {DAI_LUA.map((i) => (
                <path
                  key={i}
                  d={`M-80 ${430 + i * 9}C260 ${200 + i * 16} 520 ${640 - i * 9} 860 ${360 + i * 7}S1300 ${90 + i * 15} 1540 ${200 + i * 11}`}
                  strokeOpacity={0.14 + i * 0.016}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
          </svg>
        </div>

        <div className="relative">
          <KhungBanChay />
        </div>
      </section>
    </div>
  );
}

export default KhoiBanChay;
