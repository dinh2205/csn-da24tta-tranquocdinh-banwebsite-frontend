// Màu theo từng trang: [vạch nhỏ, tên trang chuyển màu]; tông sáng vì khu Tài khoản nền navy
const TONG_MAU = {
    xanh: ['from-cyan-400 to-sky-500', 'from-cyan-300 to-sky-400'],
    navy: ['from-blue-400 to-cyan-300', 'from-white to-blue-200'],
    ngoc: ['from-cyan-400 to-cyan-500', 'from-cyan-300 to-sky-400'],
    hong: ['from-rose-400 to-red-500', 'from-rose-300 to-pink-400'],
    blue: ['from-blue-400 to-blue-600', 'from-sky-300 to-blue-400'],
    // Trang nền xám nhạt: 1 màu đơn (vạch + chữ cùng màu, không chuyển màu), theo tông của trang
    xam: ['from-[#1d4ed8] to-[#1d4ed8]', 'from-[#1d4ed8] to-[#1d4ed8]'], // xanh dương (Thông tin cá nhân, Yêu cầu dịch vụ)
    'hong-xam': ['from-[#db2777] to-[#db2777]', 'from-[#db2777] to-[#db2777]'], // hồng (Mẫu yêu thích)
    'ngoc-xam': ['from-cyan-400 to-cyan-400', 'from-cyan-400 to-cyan-400'], // xanh ngọc giống ô biểu tượng giỏ hàng (Lịch sử mua hàng)
};

// Tiêu đề chung cho các trang trong khu Tài khoản: vạch màu nhỏ + tên trang.
// mau: 'xanh' (mặc định) | 'navy' | 'ngoc' (xanh ngọc như nút Mở website) | 'hong' | 'blue', đổi màu vạch + tên trang cho hợp tông từng trang
function TieuDeTrang({ ten, mau = 'xanh' }) {
    const [vach, chu] = TONG_MAU[mau] ?? TONG_MAU.xanh;
    return (
        <div>
            <span className={`block h-1.5 w-12 rounded-full bg-gradient-to-r ${vach}`} />
            <h1 className={`mt-3 w-fit bg-gradient-to-r ${chu} bg-clip-text pb-1 text-2xl font-extrabold text-transparent sm:text-3xl`}>{ten}</h1>
        </div>
    );
}

export default TieuDeTrang;
