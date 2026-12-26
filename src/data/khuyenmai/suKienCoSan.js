import banner2011 from '../../assets/su-kien/banner-20-11.avif';
import bannerGiangSinh from '../../assets/su-kien/banner-giang-sinh.avif';
import bannerTet from '../../assets/su-kien/banner-tet.avif';
import dauDe from '../../assets/tet/dau-de.svg';

export const MAU_20_11 = ['KhoaHocIelt', 'BHElearn', 'LDHaneul', 'LDKohi', 'GTThanDong', 'GTTvuClub', 'TTBanTinClb', 'TTClbHocThuat'];

export const GIAM_GIANG_SINH = {
    BHLunaFashion: 50, BHLocoFashion: 50, BHNestora: 50, BHTableHome: 50,
    GTAquaVista: 45, BHMocVan: 45, BHShantiVeggie: 40, BHCowboySeafoods: 40,
    GTVivago: 40, GTVistaLand: 35, LDHueTravel: 35, LDVietJourney: 35,
    GTLumiSpa: 30, LDAnNhien: 30, PLBaoNgoc: 30, PLHiros: 25,
    LDPhoNha: 25, GTNovaMode: 25, BHPlatesMeal: 20, TTTinXanh: 20,
};
export const MAU_GIANG_SINH = Object.keys(GIAM_GIANG_SINH);

export const GIAM_TET = {
    BHTroNhanh: 50, BHNextech: 50, GTSeoAio: 50, GTAnTam: 50,
    GTTrangAn: 45, GTVerdon: 40, GTThienAn: 40, GTVietPipe: 40, GTQuanLyHDCLB: 40,
    GTHamsura: 35, GTTvuClub: 35, BHExoSome: 35, LDFashion: 30, LDTorriden: 30,
    LDAeroCam: 30, PLNgocDev: 30, GTVietRoof: 30, LDTechZone: 25, PLMinhChau: 25, PLPortaFolio: 20,
};
export const MAU_TET = Object.keys(GIAM_TET);

export const SU_KIEN_CO_SAN = [
    {
        id: 'sk-20-11',
        ten: '20/11',
        anh: banner2011,
        batDau: '2026-11-15',
        gioBatDau: '00:00',
        ketThuc: '2026-11-25',
        gioKetThuc: '23:59',
        giam: 20,
        mauNen: '#14532d',
        mauNhan: '#ffffff',
        mauThe: '#15803d',
        anhNhan: '',
        dsMau: MAU_20_11,
        tat: false,
    },
    {
        id: 'sk-giang-sinh',
        ten: 'Giáng Sinh',
        anh: bannerGiangSinh,
        batDau: '2026-11-25',
        gioBatDau: '00:00',
        ketThuc: '2026-12-26',
        gioKetThuc: '23:59',
        giam: 50,
        giamTheoMau: GIAM_GIANG_SINH,
        mauNen: '#7f1d1d',
        mauNhan: '#15803d',
        mauThe: '#991b1b',
        anhNhan: '',
        dsMau: MAU_GIANG_SINH,
        tat: false,
    },
    {
        id: 'sk-tet',
        ten: 'Tết Đinh Mùi',
        anh: bannerTet,
        batDau: '2026-12-08',
        gioBatDau: '00:00',
        ketThuc: '2027-02-14',
        gioKetThuc: '23:59',
        giam: 50,
        giamTheoMau: GIAM_TET,
        mauNen: '#8f0a10',
        mauNhan: '#fff07a',
        mauThe: '#1f5a30',
        anhNhan: dauDe,
        dsMau: MAU_TET,
        tat: false,
    },
];
