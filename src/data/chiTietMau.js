// Dữ liệu trang chi tiết mẫu

// Tính năng chung của mọi mẫu
export const tinhNang = [
    'Giao diện hiện đại, tương thích mọi kích thước màn hình.',
    'Cấu trúc component rõ ràng, dễ chỉnh sửa nội dung.',
    'Hỗ trợ đổi màu chủ đạo và thay logo thương hiệu.',
    'Kèm tài liệu hướng dẫn cài đặt và video minh họa.',
];

// Font + bộ icon thật của từng mẫu (lấy từ bản build trong public/mau-web)
const fontIconTheoMau = {
    BanCayXanh: 'Plus Jakarta Sans, Inter, Playfair Display, Merriweather, Dancing Script, Caveat · Material Symbols',
    BHElearn: 'Be Vietnam Pro, Montserrat · Lucide Icons',
    BHNovaTech: 'Be Vietnam Pro, Montserrat · Lucide Icons',
    BHTechBazaar: 'Be Vietnam Pro, Montserrat · Lucide Icons',
    DBclb: 'Be Vietnam Pro · Lucide Icons',
    GTTvuClub: 'Be Vietnam Pro · Lucide Icons',
    GTcar: 'Be Vietnam Pro, Montserrat · Lucide Icons',
    GTThanDong: 'Be Vietnam Pro, Baloo 2 · Lucide Icons',
    GTSouth: 'Montserrat, Lora · Lucide Icons',
    GTAquaVista: 'Be Vietnam Pro · Lucide Icons',
    GTSeoAio: 'Be Vietnam Pro · Lucide Icons',
    LDSonMinhPhat: 'Be Vietnam Pro · Lucide Icons',
    BHLunaFashion: 'Be Vietnam Pro · Playfair Display · Lucide Icons',
    BHLocoFashion: 'Be Vietnam Pro · Lucide Icons',
    BHMocVan: 'Be Vietnam Pro · Lucide Icons',
    GTNovaMode: 'Be Vietnam Pro · Lucide Icons',
    GTVerdon: 'Be Vietnam Pro · Lucide Icons',
    DBVitaCare: 'Be Vietnam Pro · Lucide Icons',
    GTLauAnVien: 'Be Vietnam Pro · Dancing Script · Lucide Icons',
    GTAnTam: 'Be Vietnam Pro · Lucide Icons',
    BHZenvo: 'Be Vietnam Pro · Lucide Icons',
    LDVitaCare: 'Be Vietnam Pro · Lucide Icons',
    LDMediCare: 'Be Vietnam Pro · Lucide Icons',
    LDHueTravel: 'Be Vietnam Pro · Lucide Icons',
    GTMekong: 'Be Vietnam Pro · Lucide Icons',
    LDVietJourney: 'Be Vietnam Pro · Lucide Icons',
    GTTrangAn: 'Be Vietnam Pro · Lucide Icons',
    PLQuocDinh: 'Be Vietnam Pro · Lucide Icons',
    PLMinhChau: 'Playfair Display · Be Vietnam Pro · Lucide Icons',
    PLMinhKhoa: 'Be Vietnam Pro · Lucide Icons',
    DBWebDesign: 'Be Vietnam Pro · Lucide Icons',
    LDAeroCam: 'Be Vietnam Pro · Lucide Icons',
    DBLocoFashion: 'Be Vietnam Pro · Lucide Icons · Recharts',
    DBWebDesignPro: 'Be Vietnam Pro · Lucide Icons · Recharts',
    TTTinXanh: 'Be Vietnam Pro · Lucide Icons',
    TTSongXanh: 'Be Vietnam Pro · Lucide Icons',
    TTTinTuc24h: 'Be Vietnam Pro · Lucide Icons',
    TTBanTinClb: 'Be Vietnam Pro · Noto Serif',
    TTClbHocThuat: 'Be Vietnam Pro · Playfair Display',
    PLBaoNgoc: 'Baloo · Barlow Condensed · Be Vietnam Pro · Dancing Script',
    PLHiros: 'Barlow Condensed · Be Vietnam Pro · Dancing Script',
    PLPortaFolio: 'Baloo · Be Vietnam Pro · Dancing Script',
    TTBaoGiay: 'Be Vietnam Pro · Noto Serif · Playfair Display',
    LDAnNhien: 'Playfair Display · Be Vietnam Pro · Lucide Icons',
    GTLumiSpa: 'Playfair Display · Be Vietnam Pro · Lucide Icons',
    BHCowboySeafoods: 'Be Vietnam Pro · Barlow Condensed · Dancing Script · Lucide Icons',
    GTHamsura: 'Be Vietnam Pro · Dancing Script · Noto Sans KR · Lucide Icons',
    BHShantiVeggie: 'Be Vietnam Pro · Lucide Icons',
    GTThienAn: 'Be Vietnam Pro · Lucide Icons',
    DBTableHome: 'Be Vietnam Pro · Lucide Icons · Recharts',
    LDTechZone: 'Be Vietnam Pro · Lucide Icons',
    BHTroNhanh: 'Be Vietnam Pro · Lucide Icons',
    DBTroNhanh: 'Be Vietnam Pro · Lucide Icons',
    GTVietPipe: 'Be Vietnam Pro · Lucide Icons',
    GTDaiKim: 'Be Vietnam Pro · Lucide Icons',
    GTVietRoof: 'Be Vietnam Pro · Lucide Icons',
    TTNhaTrang247: 'Be Vietnam Pro · Lucide Icons',
    LDTorriden: 'Be Vietnam Pro · Lucide Icons',
    BHBemiCro: 'Be Vietnam Pro · Lucide Icons',
    BHExoSome: 'Be Vietnam Pro · Lucide Icons',
    BHGlowSkin: 'Be Vietnam Pro · Lucide Icons',
    BHPlatesMeal: 'Anton, Bebas Neue, Oswald, Inter, Montserrat · Material Symbols',
    PLNgocDev: 'Be Vietnam Pro, Plus Jakarta Sans, JetBrains Mono · Lucide Icons',
    GTAnGia: 'Be Vietnam Pro, Playfair Display · Lucide Icons',
    GTElysian: 'Be Vietnam Pro · Lucide Icons',
    BHSofaStudio: 'Be Vietnam Pro, Fredoka · Lucide Icons',
    BHTableHome: 'Be Vietnam Pro · Lucide Icons',
    BHPhoneHub: 'Be Vietnam Pro · Lucide Icons',
    KhoaHocIelt: 'Be Vietnam Pro, Baloo, Patrick Hand · Lucide Icons',
    LDBacSi: 'Be Vietnam Pro, Caveat · Lucide Icons',
    LDBacSi1: 'Plus Jakarta Sans · Lucide Icons',
    LDFashion: 'Be Vietnam Pro, Anton, Playfair Display, Caveat · Lucide Icons',
    LDHaneul: 'Be Vietnam Pro, Montserrat · Lucide Icons',
    LDKohi: 'Be Vietnam Pro, Montserrat · Lucide Icons',
    LDNesiPhoto: 'Be Vietnam Pro, Montserrat · Icon SVG',
    LDNoiThat: 'Be Vietnam Pro, Playfair Display · Lucide Icons',
    LDNuocNgot: 'Be Vietnam Pro, Poppins, Caveat · Lucide Icons',
    PL001: 'Inter, Montserrat, Caveat · Lucide Icons',
    PLLoran: 'Be Vietnam Pro, Plus Jakarta Sans, Montserrat, Caveat · Lucide Icons',
    TT001: 'Inter · Lucide Icons',
    VanPhongPham: 'Be Vietnam Pro · Material Symbols',
    WSVanHoa: 'Be Vietnam Pro, Montserrat · Lucide Icons',
};

// Bảng thông số kỹ thuật, mỗi dòng [tên, giá trị]
export const taoThongSo = (mau) => [
    {
        nhom: 'Tổng quan',
        muc: [
            ['Kiểu bố cục', mau.boCuc],
            ['Số trang', mau.soTrang],
            ['Màu chủ đạo', mau.bienThe],
            ['Độ khó chỉnh sửa', 'Trung bình, cần biết React cơ bản'],
        ],
    },
    {
        nhom: 'Công nghệ',
        muc: [
            ['Ngôn ngữ', 'JavaScript (JSX)'],
            ['Thư viện', 'React, Tailwind CSS'],
            ['Font, icon', fontIconTheoMau[mau.id] ?? 'Be Vietnam Pro · Lucide Icons'],
            ['Tệp đi kèm', 'Mã nguồn đầy đủ (file .zip)'],
        ],
    },
    {
        nhom: 'Tương thích',
        muc: [
            ['Thiết bị', 'Máy tính, máy tính bảng, điện thoại'],
            ['Trình duyệt', 'Chrome, Edge, Firefox, Safari'],
            ['Tùy chỉnh', 'Hỗ trợ đổi màu sắc và logo'],
        ],
    },
    {
        nhom: 'Hỗ trợ & giấy phép',
        muc: [
            ['Phiên bản', '1.2.0'],
            ['Phát hành', mau.ngayTao.split('-').reverse().join('/')],
            ['Tài liệu', 'Video hướng dẫn'],
            ['Hỗ trợ', '6 tháng'],
            ['Giấy phép', 'Dùng cho website của bạn, không bán lại'],
        ],
    },
];

// Đánh giá mẫu (dữ liệu giả)
export const danhGiaMau = [
    { id: 1, hoTen: 'Phạm Quốc Bảo', sao: 4, ngay: '2026-10-30', noiDung: 'Mẫu đẹp, bố cục hợp lý. Mong có thêm vài biến thể màu để chọn.' },
    { id: 2, hoTen: 'Bùi Thanh Tâm', sao: 5, ngay: '2026-10-26', noiDung: 'Mẫu chạy mượt trên điện thoại, khách hàng của mình khen giao diện chuyên nghiệp.' },
    { id: 3, hoTen: 'Trần Minh Khoa', sao: 5, ngay: '2026-10-22', noiDung: 'Tài liệu hướng dẫn rõ ràng, hỗ trợ trả lời nhanh. Rất đáng tiền.' },
];

// Gộp điểm đánh giá có sẵn của mẫu (mau.danhGia) với đánh giá thật người dùng gửi ở trang Đơn hàng.
// dsNguoiDung: kết quả danhGiaCuaMau(id) trong DonHangContext. Trả về { diem, luot }
export const tongHopDanhGia = (mau, dsNguoiDung = []) => {
    const goc = mau.danhGia ?? { diem: danhGiaMau.reduce((tong, d) => tong + d.sao, 0) / danhGiaMau.length, luot: danhGiaMau.length };
    const luot = goc.luot + dsNguoiDung.length;
    const tongSao = goc.diem * goc.luot + dsNguoiDung.reduce((tong, d) => tong + d.sao, 0);
    return { diem: luot ? tongSao / luot : 0, luot };
};

// Đánh giá ở trang QUẢN TRỊ: mua rồi mới đánh giá được nên số lượt không vượt quá số lượt bán tính từ đơn hàng.
// Phần đánh giá có sẵn (dữ liệu mẫu) chỉ lấy tối đa bằng số lượt bán còn lại; điểm làm tròn về mức chấm được với số lượt đó (1 lượt thì phải là số sao chẵn)
export const danhGiaQuanTri = (mau, dsNguoiDung = [], luotBan = 0) => {
    const goc = mau.danhGia ?? { diem: 0, luot: 0 };
    const luot = Math.min(goc.luot, Math.max(0, luotBan - dsNguoiDung.length));
    return tongHopDanhGia({ danhGia: { diem: luot ? Math.round(goc.diem * luot) / luot : 0, luot } }, dsNguoiDung);
};
