import KhungBanChay from '../../components/sanpham/KhungBanChay';

// 2. MẪU BÁN CHẠY: nền xanh nhạt tràn hết chiều ngang, top 5 kiểu bục vinh danh, hạng 1 ở giữa (KhungBanChay).
// Ô tìm kiếm đã chuyển lên thanh menu, có ở mọi trang
function KhoiBanChay() {
  return (
    <section className="relative z-20 bg-[#dcefff]">
      <KhungBanChay />
    </section>
  );
}

export default KhoiBanChay;
