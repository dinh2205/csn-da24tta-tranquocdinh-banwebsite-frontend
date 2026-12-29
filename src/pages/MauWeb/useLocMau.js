import { nganhList } from '../../data/mau/danhmuc';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { GIA_TOI_DA } from '../../data/mau/danhmuc';
import { locTheoTuKhoa } from './timKiemMau';
import { daHetBlackFriday, laBlackFriday, laDacBiet, laFlashSale } from '../../utils/khuyenmai/nhanMau';
import { docDanhSach, luuDanhSach, useLaQuayLai } from './nhoDanhSach';
import { docSuKien } from '../../data/khuyenmai/suKienKM';
import { BAT_NOEL, BAT_TET } from '../../utils/ngayle/batTet';
import { MAU_GIANG_SINH, MAU_TET } from '../../data/khuyenmai/suKienCoSan';
import { cheDoLe, datCheDoLe, LE_CUA_UU_DAI, UU_DAI_CUA_LE, UU_DAI_CUA_SU_KIEN, useCheDoLe } from '../../utils/ngayle/cheDoNoel';

const boLocBanDau = { nganh: '', mau: '', giaToiThieu: 0, giaToiDa: GIA_TOI_DA, uuDai: '' };

const cachSapXep = {
    'moi-nhat': (a, b) => b.ngayTao.localeCompare(a.ngayTao),
    'ban-chay': (a, b) => b.luotBan - a.luotBan,
    'gia-tang': (a, b) => a.gia - b.gia,
    'gia-giam': (a, b) => b.gia - a.gia,
};

const MAU_CO_QUAN_TRI = ['LDBacSi1', 'LDNoiThat', 'GTVietRoof'];
const MAU_GHIM_DAU = [
    ...MAU_CO_QUAN_TRI, 'GTLauAnVien', 'GTVerdon', 'LDFashion', 'PLQuocDinh', 'PLPortaFolio', 'GTDaiKim',
    'PLBaoNgoc', 'PLHiros', 'PLMinhChau', 'TTNhaTrang247', 'GTLumiSpa', 'LDTechZone', 'PLMinhKhoa', 'GTTrangAn', 'GTVietPipe',
    'BHLocoFashion', 'LDSonMinhPhat', 'BHLunaFashion', 'GTTvuClub', 'GTNovaMode', 'GTHamsura', 'GTElysian', 'BHGlowSkin', 'BHMocVan',
    'DBclb', 'VanPhongPham', 'GTMekong', 'LDAnNhien',
];
const thuTuGhim = (m, ds = MAU_GHIM_DAU) => {
    const i = ds.indexOf(m.id);
    return i === -1 ? ds.length : i;
};

const MAU_GHIM_LOAI = {
    'landing-page': MAU_CO_QUAN_TRI,
    'gioi-thieu': MAU_CO_QUAN_TRI,
    'tin-tuc': ['TTNhaTrang247', 'TT001'],
    portfolio: ['PLBaoNgoc', 'PLHiros', 'PLPortaFolio'],
};
const MAU_CUOI_LOAI = {
    'tin-tuc': ['TTSongXanh', 'TTTinTuc24h'],
};
const nganhHopLe = (id) => (nganhList.some((n) => n.id === id) ? id : '');

const thuTuCuoi = (m, ds) => ds?.indexOf(m.id) ?? -1;

const MAU_GHIM_NGANH = {
    'giao-duc': ['GTTvuClub', 'BHElearn', 'LDHaneul', 'LDKohi', 'GTThanDong', 'KhoaHocIelt'],
    'y-te': ['LDBacSi1'],
    'cong-nghe': ['BHNextech', 'BHPhoneHub', 'BHNovaTech'],
    'du-lich': ['GTVivago', 'LDVietJourney'],
    'am-thuc': ['GTLauAnVien', 'GTHamsura'],
    'noi-that': MAU_CO_QUAN_TRI,
    'xay-dung': MAU_CO_QUAN_TRI,
};
const MAU_CUOI_NGANH = {
    'y-te': ['LDThienAn'],
    'am-thuc': ['BHShantiVeggie'],
};

const uuDaiTrenLink = (thamSo) => thamSo.get('uudai') ?? (thamSo.get('giang-sinh') === '1' ? 'giangSinh' : '');

const uuDaiTheoLe = () => UU_DAI_CUA_LE[cheDoLe()] ?? '';

function useLocMau() {
    const [searchParams, setSearchParams] = useSearchParams();
    const loai = searchParams.get('loai') ?? '';
    const tuKhoa = searchParams.get('tim') ?? '';

    const { daMua, mauCoLuotBan } = useDonHang();
    const dsMau = mauCoLuotBan.filter((m) => !daMua(m.id));
    const soDaMua = mauCoLuotBan.length - dsMau.length;

    const conGiangSinh = mauCoLuotBan.some((m) => m.suKienTuTao?.id === 'sk-giang-sinh');
    const conTet = mauCoLuotBan.some((m) => m.suKienTuTao?.id === 'sk-tet');
    const kiemTraUuDai = { dacBiet: laDacBiet, flashSale: laFlashSale, ...(daHetBlackFriday() ? {} : { blackFriday: laBlackFriday }), ...(BAT_NOEL ? { giangSinh: (m) => (conGiangSinh ? m.suKienTuTao?.id === 'sk-giang-sinh' : MAU_GIANG_SINH.includes(m.id)) } : {}),
        ...(BAT_TET ? { tet: (m) => (conTet ? m.suKienTuTao?.id === 'sk-tet' : MAU_TET.includes(m.id)) } : {}),
        ...Object.fromEntries(docSuKien().filter((k) => !UU_DAI_CUA_SU_KIEN[k.id]).map((k) => [k.id, (m) => m.suKienTuTao?.id === k.id])) };

    const laQuayLai = useLaQuayLai();
    const [daLuu] = useState(() => (laQuayLai ? docDanhSach() : {}));

    const [boLoc, setBoLoc] = useState(() => {
        if (daLuu.boLoc) return { ...daLuu.boLoc, uuDai: uuDaiTheoLe() || (!LE_CUA_UU_DAI[daLuu.boLoc.uuDai] && kiemTraUuDai[daLuu.boLoc.uuDai] ? daLuu.boLoc.uuDai : ''), nganh: nganhList.some((n) => n.id === daLuu.boLoc.nganh) ? daLuu.boLoc.nganh : '' };
        const uuDai = uuDaiTrenLink(searchParams);
        return { ...boLocBanDau, uuDai: kiemTraUuDai[uuDai] ? uuDai : uuDaiTheoLe(), nganh: nganhHopLe(searchParams.get('nganh')) };
    });
    const { key: khoaTrang } = useLocation();
    const [khoaTrangCu, setKhoaTrangCu] = useState(khoaTrang);
    if (khoaTrang !== khoaTrangCu) {
        setKhoaTrangCu(khoaTrang);
        const uuDaiMoi = uuDaiTrenLink(searchParams);
        if (kiemTraUuDai[uuDaiMoi]) setBoLoc({ ...boLocBanDau, uuDai: uuDaiMoi });
        const nganhMoi = nganhHopLe(searchParams.get('nganh'));
        if (nganhMoi) setBoLoc({ ...boLocBanDau, nganh: nganhMoi, uuDai: uuDaiTheoLe() });
    }

    const le = useCheDoLe();
    const uuDaiChon = boLoc.uuDai;
    const uuDaiTruoc = useRef(null);
    useEffect(() => {
        const doiUuDai = uuDaiTruoc.current !== uuDaiChon;
        uuDaiTruoc.current = uuDaiChon;
        const leChon = LE_CUA_UU_DAI[uuDaiChon] ?? '';
        if (cheDoLe() === leChon) return;
        if (doiUuDai) datCheDoLe(leChon);
        else setBoLoc((b) => ({ ...b, uuDai: uuDaiTheoLe() }));
    }, [le, uuDaiChon]);
    const sapXepUrl = searchParams.get('sapxep');
    const [sapXep, setSapXep] = useState(daLuu.sapXep ?? (cachSapXep[sapXepUrl] ? sapXepUrl : tuKhoa ? 'phu-hop' : 'moi-nhat'));
    const [tuKhoaCu, setTuKhoaCu] = useState(tuKhoa);
    if (tuKhoa !== tuKhoaCu) {
        setTuKhoaCu(tuKhoa);
        setSapXep(tuKhoa ? 'phu-hop' : 'moi-nhat');
    }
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
    const [moBoLoc, setMoBoLoc] = useState(false);
    const [uuDaiCu, setUuDaiCu] = useState(uuDaiChon);
    if (uuDaiChon !== uuDaiCu) {
        setUuDaiCu(uuDaiChon);
        if (LE_CUA_UU_DAI[uuDaiChon]) setMoBoLoc(false);
    }

    const doiThamSo = (khoa, giaTri) => {
        const moi = new URLSearchParams(searchParams);
        moi.delete('uudai');
        moi.delete('nganh');
        moi.delete('giang-sinh');
        if (giaTri) moi.set(khoa, giaTri);
        else moi.delete(khoa);
        setSearchParams(moi, { replace: true });
    };

    const xoaTatCa = () => {
        setBoLoc(boLocBanDau);
        setSearchParams({}, { replace: true });
    };

    const quaBoLoc = dsMau.filter((m) => {
        if (loai && m.loai !== loai) return false;
        if (boLoc.nganh && m.nganh !== boLoc.nganh) return false;
        if (boLoc.mau && m.mau !== boLoc.mau) return false;
        if (kiemTraUuDai[boLoc.uuDai]?.(m) === false) return false;
        return m.gia >= boLoc.giaToiThieu && m.gia <= boLoc.giaToiDa;
    });
    const timDuoc = locTheoTuKhoa(quaBoLoc, tuKhoa);
    const laTatCaMacDinh = sapXep === 'moi-nhat' && !loai && !tuKhoa && !boLoc.nganh && !boLoc.mau && !boLoc.uuDai
        && boLoc.giaToiThieu === 0 && boLoc.giaToiDa === GIA_TOI_DA;
    const ghimLoai = sapXep === 'moi-nhat' && !tuKhoa && MAU_GHIM_LOAI[loai];
    const coGhimNganh = sapXep === 'moi-nhat' && !tuKhoa && !loai && (MAU_GHIM_NGANH[boLoc.nganh] || MAU_CUOI_NGANH[boLoc.nganh]);
    const ghimNganh = coGhimNganh && (MAU_GHIM_NGANH[boLoc.nganh] ?? []);
    const daSapXep = laTatCaMacDinh
        ? [...timDuoc].sort((a, b) => thuTuGhim(a) - thuTuGhim(b) || cachSapXep['moi-nhat'](a, b))
        : ghimNganh
        ? [...timDuoc].sort((a, b) => thuTuCuoi(a, MAU_CUOI_NGANH[boLoc.nganh]) - thuTuCuoi(b, MAU_CUOI_NGANH[boLoc.nganh]) || thuTuGhim(a, ghimNganh) - thuTuGhim(b, ghimNganh) || cachSapXep['moi-nhat'](a, b))
        : ghimLoai
        ? [...timDuoc].sort((a, b) => thuTuCuoi(a, MAU_CUOI_LOAI[loai]) - thuTuCuoi(b, MAU_CUOI_LOAI[loai]) || thuTuGhim(a, ghimLoai) - thuTuGhim(b, ghimLoai) || cachSapXep['moi-nhat'](a, b))
        : cachSapXep[sapXep] ? [...timDuoc].sort(cachSapXep[sapXep]) : timDuoc;
    const laDashboard = (m) => (m.loai === 'admin-dashboard' ? 1 : 0);
    const ketQua = [...daSapXep].sort((a, b) => laDashboard(a) - laDashboard(b));

    const soLocDangBat = (loai ? 1 : 0) + (boLoc.nganh ? 1 : 0) + (boLoc.mau ? 1 : 0) + (boLoc.giaToiThieu > 0 || boLoc.giaToiDa < GIA_TOI_DA ? 1 : 0) + (boLoc.uuDai ? 1 : 0);

    return {
        loai, tuKhoa, ketQua, soLocDangBat, dsMau, soDaMua,
        boLoc, setBoLoc, sapXep, setSapXep, moBoLoc, setMoBoLoc, trang, setTrang,
        doiThamSo, xoaTatCa, kiemTraUuDai,
    };
}

export default useLocMau;
