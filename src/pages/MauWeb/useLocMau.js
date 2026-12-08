import { nganhList } from '../../data/danhmuc';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { GIA_TOI_DA } from '../../data/danhmuc';
import { locTheoTuKhoa } from './timKiemMau';
import { daHetBlackFriday, laBlackFriday, laDacBiet, laFlashSale } from '../../utils/nhanMau';
import { docDanhSach, luuDanhSach, useLaQuayLai } from './nhoDanhSach';
import { docSuKien } from '../../data/suKienKM';
import { BAT_TET } from '../../utils/batTet';
import { MAU_GIANG_SINH, MAU_TET } from '../../data/suKienCoSan';
import { cheDoLe, datCheDoLe, LE_CUA_UU_DAI, UU_DAI_CUA_LE, UU_DAI_CUA_SU_KIEN, useCheDoLe } from '../../utils/cheDoNoel';

// uuDai: ưu đãi đang chọn, rỗng = Tất cả
const boLocBanDau = { nganh: '', mau: '', giaToiThieu: 0, giaToiDa: GIA_TOI_DA, uuDai: '' };

// Cách sắp xếp ("phu-hop" giữ thứ tự điểm khớp)
const cachSapXep = {
    'moi-nhat': (a, b) => b.ngayTao.localeCompare(a.ngayTao),
    'ban-chay': (a, b) => b.luotBan - a.luotBan,
    'gia-tang': (a, b) => a.gia - b.gia,
    'gia-giam': (a, b) => b.gia - a.gia,
};

// Mẫu ghim ở mục "Tất cả" (sắp xếp mặc định Mới nhất, chưa lọc gì), đúng thứ tự dưới đây.
// 9 mẫu / trang: 9 id đầu là trang 1, 9 id sau là trang 2. Muốn đổi mẫu ghim chỉ cần sửa danh sách id này
const MAU_GHIM_DAU = [
    // Trang 1
    'LDBacSi1', 'LDNoiThat', 'GTLauAnVien', 'GTHamsura', 'PLBaoNgoc', 'PLHiros', 'PLPortaFolio', 'GTDaiKim', 'GTVietRoof',
    // Trang 2
    'LDFashion', 'PLQuocDinh', 'PLMinhChau', 'TTNhaTrang247', 'GTLumiSpa', 'LDTechZone', 'PLMinhKhoa', 'GTTrangAn', 'GTVietPipe',
    // Trang 3
    'BHLocoFashion', 'LDSonMinhPhat', 'BHLunaFashion', 'GTTvuClub', 'GTNovaMode', 'GTVerdon', 'GTElysian', 'BHGlowSkin', 'BHMocVan',
    // Trang 4
    'DBclb', 'VanPhongPham', 'GTMekong', 'LDAnNhien',
];
const thuTuGhim = (m, ds = MAU_GHIM_DAU) => {
    const i = ds.indexOf(m.id);
    return i === -1 ? ds.length : i;
};

// Mẫu ghim đầu / cuối từng danh mục (đang chọn danh mục đó, sắp xếp Mới nhất), đúng thứ tự dưới đây
const MAU_GHIM_LOAI = {
    'tin-tuc': ['TTNhaTrang247', 'TT001'],
    portfolio: ['PLBaoNgoc', 'PLHiros', 'PLPortaFolio'],
};
const MAU_CUOI_LOAI = {
    'tin-tuc': ['TTSongXanh', 'TTTinTuc24h'],
};
// ?nganh= trên URL: chỉ nhận mã lĩnh vực có thật, sai thì bỏ qua ('')
const nganhHopLe = (id) => (nganhList.some((n) => n.id === id) ? id : '');

// Mẫu không nằm trong danh sách cuối = -1 (giữ chỗ), có thì xếp sau cùng theo đúng thứ tự
const thuTuCuoi = (m, ds) => ds?.indexOf(m.id) ?? -1;

// Mẫu ghim đầu từng lĩnh vực (tab lĩnh vực, sắp xếp Mới nhất, không từ khóa / danh mục), đúng thứ tự dưới đây
const MAU_GHIM_NGANH = {
    'giao-duc': ['GTTvuClub', 'BHElearn', 'LDHaneul', 'LDKohi', 'GTThanDong', 'KhoaHocIelt'],
    'y-te': ['LDBacSi1'],
    'cong-nghe': ['BHNextech', 'BHPhoneHub', 'BHNovaTech'],
    'du-lich': ['GTVivago', 'LDVietJourney'],
    'am-thuc': ['GTLauAnVien', 'GTHamsura'],
};
// Mẫu xếp cuối từng lĩnh vực (vẫn đứng trên mẫu Admin dashboard), đúng thứ tự dưới đây
const MAU_CUOI_NGANH = {
    'y-te': ['LDThienAn'],
    'am-thuc': ['BHShantiVeggie'],
};

// Ưu đãi trên đường link: ?uudai=..., link cũ ?giang-sinh=1 = ưu đãi Giáng Sinh
const uuDaiTrenLink = (thamSo) => thamSo.get('uudai') ?? (thamSo.get('giang-sinh') === '1' ? 'giangSinh' : '');

// Ưu đãi ứng với công tắc lễ đang bật ('' = không bật)
const uuDaiTheoLe = () => UU_DAI_CUA_LE[cheDoLe()] ?? '';

// Hook lọc trang Mẫu website; ?loai= và ?tim= nằm trên URL
function useLocMau() {
    const [searchParams, setSearchParams] = useSearchParams();
    const loai = searchParams.get('loai') ?? '';
    const tuKhoa = searchParams.get('tim') ?? '';

    // Ẩn mẫu tài khoản đang đăng nhập đã mua (đã có trong Lịch sử mua hàng, không cần xem / mua lại).
    // Chưa đăng nhập thì daMua luôn false → hiện đủ. dsMau dùng chung cho lọc, số đếm ở Bộ lọc và gợi ý
    const { daMua, mauCoLuotBan } = useDonHang();
    const dsMau = mauCoLuotBan.filter((m) => !daMua(m.id));
    const soDaMua = mauCoLuotBan.length - dsMau.length;

    // Điều kiện từng loại ưu đãi; Black Friday hết hạn thì không còn lọc được (Bộ lọc hiện dòng xám "Đã kết thúc")
    // giangSinh: mẫu thuộc sự kiện Giáng Sinh (data/suKienCoSan.js), chọn ô này thì cả trang chuyển chế độ Giáng Sinh (KhuLocMau.jsx)
    // Hết sự kiện thì lấy 20 mẫu gốc, để công tắc Noel đang bật không ra trang trống
    const conGiangSinh = mauCoLuotBan.some((m) => m.suKienTuTao?.id === 'sk-giang-sinh');
    const conTet = mauCoLuotBan.some((m) => m.suKienTuTao?.id === 'sk-tet');
    const kiemTraUuDai = { dacBiet: laDacBiet, flashSale: laFlashSale, ...(daHetBlackFriday() ? {} : { blackFriday: laBlackFriday }), giangSinh: (m) => (conGiangSinh ? m.suKienTuTao?.id === 'sk-giang-sinh' : MAU_GIANG_SINH.includes(m.id)),
        // tet: mẫu sự kiện Tết, cách làm như Giáng Sinh
        ...(BAT_TET ? { tet: (m) => (conTet ? m.suKienTuTao?.id === 'sk-tet' : MAU_TET.includes(m.id)) } : {}),
        // Sự kiện có sẵn / admin tạo (vd sk-20-11): ?uudai=<id sự kiện> từ nút "Xem tất cả" ở khu Khuyến mãi trang chủ
        ...Object.fromEntries(docSuKien().filter((k) => !UU_DAI_CUA_SU_KIEN[k.id]).map((k) => [k.id, (m) => m.suKienTuTao?.id === k.id])) };

    // Quay lại từ trang chi tiết thì lấy lại bộ lọc, sắp xếp đã chọn
    const laQuayLai = useLaQuayLai();
    const [daLuu] = useState(() => (laQuayLai ? docDanhSach() : {}));

    // ?uudai=dacBiet (vd bấm banner ưu đãi) thì chọn sẵn ưu đãi đó lúc mở trang
    const [boLoc, setBoLoc] = useState(() => {
        // Quay lại trang: theo công tắc Noel / Tết hiện tại (có thể vừa bật / tắt ở trang khác).
        // Bộ lọc đã lưu: ưu đãi hết hạn hoặc lĩnh vực không còn (đã gộp / đổi tên) thì bỏ chọn
        if (daLuu.boLoc) return { ...daLuu.boLoc, uuDai: uuDaiTheoLe() || (!LE_CUA_UU_DAI[daLuu.boLoc.uuDai] && kiemTraUuDai[daLuu.boLoc.uuDai] ? daLuu.boLoc.uuDai : ''), nganh: nganhList.some((n) => n.id === daLuu.boLoc.nganh) ? daLuu.boLoc.nganh : '' };
        // Link không kèm ưu đãi mà đang bật Noel / Tết: vào thẳng ưu đãi lễ đó
        const uuDai = uuDaiTrenLink(searchParams);
        return { ...boLocBanDau, uuDai: kiemTraUuDai[uuDai] ? uuDai : uuDaiTheoLe(), nganh: nganhHopLe(searchParams.get('nganh')) };
    });
    // Đang ở trang này mà bấm link ?uudai= (vd "Săn sale ngay" trên dải chữ chạy): trang không mở lại nên phải tự chọn ưu đãi đó.
    // Theo key vì bấm lại đúng link cũ thì URL không đổi nhưng key đổi
    const { key: khoaTrang } = useLocation();
    const [khoaTrangCu, setKhoaTrangCu] = useState(khoaTrang);
    if (khoaTrang !== khoaTrangCu) {
        setKhoaTrangCu(khoaTrang);
        const uuDaiMoi = uuDaiTrenLink(searchParams);
        if (kiemTraUuDai[uuDaiMoi]) setBoLoc({ ...boLocBanDau, uuDai: uuDaiMoi });
        // ?nganh= (vd bấm ô lĩnh vực ở Trang chủ): chọn sẵn tab lĩnh vực đó
        const nganhMoi = nganhHopLe(searchParams.get('nganh'));
        if (nganhMoi) setBoLoc({ ...boLocBanDau, nganh: nganhMoi, uuDai: uuDaiTheoLe() });
    }

    // CÔNG TẮC NOEL (cạnh logo) VÀ ƯU ĐÃI GIÁNG SINH LUÔN ĐI CÙNG NHAU ở trang này:
    //   bật Noel → lọc Giáng Sinh; tắt Noel → bỏ lọc Giáng Sinh
    //   chọn Giáng Sinh → bật Noel; chọn sự kiện khác (Siêu sale, Flash sale, Black Friday...) hoặc bỏ chọn → tắt Noel
    //   TẾT y như vậy: công tắc Tết ⇔ ưu đãi Tết
    const le = useCheDoLe();
    const uuDaiChon = boLoc.uuDai;
    const uuDaiTruoc = useRef(null);
    useEffect(() => {
        const doiUuDai = uuDaiTruoc.current !== uuDaiChon; // người dùng vừa đổi ưu đãi (hoặc mới vào trang): công tắc chạy theo
        uuDaiTruoc.current = uuDaiChon;
        const leChon = LE_CUA_UU_DAI[uuDaiChon] ?? '';
        if (cheDoLe() === leChon) return; // đọc thẳng giá trị mới nhất
        if (doiUuDai) datCheDoLe(leChon);
        else setBoLoc((b) => ({ ...b, uuDai: uuDaiTheoLe() }));
    }, [le, uuDaiChon]);
    // Có từ khóa thì xếp "Phù hợp nhất", không thì "Mới nhất"
    // ?sapxep=ban-chay (vd link "Bán chạy" ở Danh mục chính, Trang chủ) thì chọn sẵn cách sắp xếp đó
    const sapXepUrl = searchParams.get('sapxep');
    const [sapXep, setSapXep] = useState(daLuu.sapXep ?? (cachSapXep[sapXepUrl] ? sapXepUrl : tuKhoa ? 'phu-hop' : 'moi-nhat'));
    // Đổi từ khóa thì đặt lại cách sắp xếp
    const [tuKhoaCu, setTuKhoaCu] = useState(tuKhoa);
    if (tuKhoa !== tuKhoaCu) {
        setTuKhoaCu(tuKhoa);
        setSapXep(tuKhoa ? 'phu-hop' : 'moi-nhat');
    }
    // Trang đang xem (9 mẫu / trang); đổi bộ lọc, từ khóa, sắp xếp thì về trang 1
    const [trang, setTrang] = useState(daLuu.trang ?? 1);
    const khoaLoc = JSON.stringify([boLoc, sapXep, loai, tuKhoa]);
    const [khoaLocCu, setKhoaLocCu] = useState(khoaLoc);
    if (khoaLoc !== khoaLocCu) {
        setKhoaLocCu(khoaLoc);
        setTrang(1);
    }
    useEffect(() => {
        luuDanhSach({ boLoc, sapXep, trang });
    }, [boLoc, sapXep, trang]);
    const [moBoLoc, setMoBoLoc] = useState(false); // điện thoại: mở / đóng cột lọc
    // Vừa vào Giáng Sinh / Tết: cột lọc đang mở trên điện thoại cũng thu lại (máy tính: KhuLocMau.jsx)
    const [uuDaiCu, setUuDaiCu] = useState(uuDaiChon);
    if (uuDaiChon !== uuDaiCu) {
        setUuDaiCu(uuDaiChon);
        if (LE_CUA_UU_DAI[uuDaiChon]) setMoBoLoc(false);
    }

    const doiThamSo = (khoa, giaTri) => {
        const moi = new URLSearchParams(searchParams);
        moi.delete('uudai'); // ?uudai= chỉ dùng lúc bấm link, bỏ đi để đổi danh mục / từ khóa không chọn lại ưu đãi
        moi.delete('nganh'); // ?nganh= cũng vậy
        moi.delete('giang-sinh');
        if (giaTri) moi.set(khoa, giaTri);
        else moi.delete(khoa);
        setSearchParams(moi, { replace: true });
    };

    // Xóa hết bộ lọc và từ khóa
    const xoaTatCa = () => {
        setBoLoc(boLocBanDau);
        setSearchParams({}, { replace: true });
    };

    // Lọc → tìm theo từ khóa → sắp xếp
    const quaBoLoc = dsMau.filter((m) => {
        if (loai && m.loai !== loai) return false;
        if (boLoc.nganh && m.nganh !== boLoc.nganh) return false;
        if (boLoc.mau && m.mau !== boLoc.mau) return false;
        if (kiemTraUuDai[boLoc.uuDai]?.(m) === false) return false; // ?.: bộ lọc đã lưu có thể là ưu đãi không còn nữa
        return m.gia >= boLoc.giaToiThieu && m.gia <= boLoc.giaToiDa;
    });
    const timDuoc = locTheoTuKhoa(quaBoLoc, tuKhoa);
    // Mục Tất cả, Mới nhất, không lọc / không từ khóa: mẫu ghim đứng đầu, còn lại xếp mới nhất như thường
    const laTatCaMacDinh = sapXep === 'moi-nhat' && !loai && !tuKhoa && !boLoc.nganh && !boLoc.mau && !boLoc.uuDai
        && boLoc.giaToiThieu === 0 && boLoc.giaToiDa === GIA_TOI_DA;
    // Đang chọn danh mục có mẫu ghim riêng (vd Tin tức), Mới nhất, không từ khóa: mẫu ghim của danh mục đứng đầu
    const ghimLoai = sapXep === 'moi-nhat' && !tuKhoa && MAU_GHIM_LOAI[loai];
    // Đang chọn lĩnh vực có mẫu ghim riêng (vd Giáo dục), Mới nhất, không từ khóa / danh mục: mẫu ghim đứng đầu
    const coGhimNganh = sapXep === 'moi-nhat' && !tuKhoa && !loai && (MAU_GHIM_NGANH[boLoc.nganh] || MAU_CUOI_NGANH[boLoc.nganh]);
    const ghimNganh = coGhimNganh && (MAU_GHIM_NGANH[boLoc.nganh] ?? []);
    const daSapXep = laTatCaMacDinh
        ? [...timDuoc].sort((a, b) => thuTuGhim(a) - thuTuGhim(b) || cachSapXep['moi-nhat'](a, b))
        : ghimNganh
        ? [...timDuoc].sort((a, b) => thuTuCuoi(a, MAU_CUOI_NGANH[boLoc.nganh]) - thuTuCuoi(b, MAU_CUOI_NGANH[boLoc.nganh]) || thuTuGhim(a, ghimNganh) - thuTuGhim(b, ghimNganh) || cachSapXep['moi-nhat'](a, b))
        : ghimLoai
        ? [...timDuoc].sort((a, b) => thuTuCuoi(a, MAU_CUOI_LOAI[loai]) - thuTuCuoi(b, MAU_CUOI_LOAI[loai]) || thuTuGhim(a, ghimLoai) - thuTuGhim(b, ghimLoai) || cachSapXep['moi-nhat'](a, b))
        : cachSapXep[sapXep] ? [...timDuoc].sort(cachSapXep[sapXep]) : timDuoc;
    // Mẫu Admin dashboard luôn xuống cuối danh sách (mọi bộ lọc / cách sắp xếp, kể cả mẫu thêm sau này), các mẫu khác giữ thứ tự đã sắp xếp
    const laDashboard = (m) => (m.loai === 'admin-dashboard' ? 1 : 0);
    const ketQua = [...daSapXep].sort((a, b) => laDashboard(a) - laDashboard(b));

    // Số bộ lọc đang bật (nút "Bộ lọc" ở điện thoại)
    const soLocDangBat = (loai ? 1 : 0) + (boLoc.nganh ? 1 : 0) + (boLoc.mau ? 1 : 0) + (boLoc.giaToiThieu > 0 || boLoc.giaToiDa < GIA_TOI_DA ? 1 : 0) + (boLoc.uuDai ? 1 : 0);

    return {
        loai, tuKhoa, ketQua, soLocDangBat, dsMau, soDaMua,
        boLoc, setBoLoc, sapXep, setSapXep, moBoLoc, setMoBoLoc, trang, setTrang,
        doiThamSo, xoaTatCa, kiemTraUuDai,
    };
}

export default useLocMau;
