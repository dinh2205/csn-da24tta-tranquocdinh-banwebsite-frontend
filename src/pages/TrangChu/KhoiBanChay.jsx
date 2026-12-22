import KhungBanChay from '../../components/sanpham/KhungBanChay';

function KhoiBanChay() {
  return (
    <section className="relative z-20 overflow-hidden bg-gradient-to-b from-[#0f2b66] via-[#0a1d47] to-[#02123a]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#3f62b8_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-4 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="relative">
        <KhungBanChay />
      </div>
    </section>
  );
}

export default KhoiBanChay;
