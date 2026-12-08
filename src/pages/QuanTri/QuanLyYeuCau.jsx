import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { KHOA_PHIEU, SU_KIEN_DOI_PHIEU, docPhieu, timPhieuCuaYeuCau } from '../../utils/phieuHoTro';
import AnhKhach from '../../components/quantri/AnhKhach';
import ChamDo from '../../components/quantri/ChamDo';
import { OThongKe, PhanTrangGon, TabLoc } from '../../components/quantri/BoKhungDanhSach';
import { boDau, dinhDangGia } from '../../utils/chuyenDoi';
import { useDongBo } from '../../utils/useDongBo';
import { KHOA_YEU_CAU, SU_KIEN_DOI, daChotGia, daXong, danhDauDaXem, docYeuCau, tienYeuCau, tinhDoanhThuDichVu } from '../../utils/yeuCauDichVu';
import ChiTietYeuCau from './ChiTietYeuCau';
import { O_NHAP, THE } from './mauQuanTri';
import BannerQuanTri from '../../components/quantri/BannerQuanTri';

// Quản trị – Yêu cầu dịch vụ (/admin/yeu-cau-dich-vu): 4 ô số liệu + bảng yêu cầu khách đặt ở trang Hỗ trợ,
// tab Chờ chốt giá / Đang xử lý / Đã hoàn thành, ô tìm. Bấm 1 dòng mở khung chi tiết (ghi giá, ghi chú, hoàn thành).
// Dòng có chấm đỏ: yêu cầu mới. Mở trang là tính đã xem (tắt số đỏ trên menu)

// 3 giai đoạn của 1 yêu cầu: chưa chốt giá → đang làm (đã chốt giá) → đã hoàn thành
const giaiDoan = (y) => (daXong(y) ? 'xong' : daChotGia(y) ? 'dang' : 'cho');
const NHAN = {
    cho: { ten: 'Chờ chốt giá', mau: 'bg-amber-100 text-amber-700' },
    dang: { ten: 'Đang xử lý', mau: 'bg-violet-100 text-violet-700' },
    xong: { ten: 'Đã hoàn thành', mau: 'bg-emerald-100 text-emerald-700' },
};
const ngayVN = (iso) => new Date(iso).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
const SO_DONG = 10;

function QuanLyYeuCau() {
    const [ds, setDs] = useState(docYeuCau);
    const [tab, setTab] = useState('');
    const [tim, setTim] = useState('');
    const [trang, setTrang] = useState(1);
    // Tin nhắn hỗ trợ: tìm cuộc trò chuyện của từng yêu cầu (nút "Xem tin nhắn")
    const [dsPhieu, setDsPhieu] = useState(docPhieu);
    useDongBo(KHOA_PHIEU, SU_KIEN_DOI_PHIEU, () => setDsPhieu(docPhieu()));
    // Khách đặt ở tab khác thì danh sách tự cập nhật
    useDongBo(KHOA_YEU_CAU, SU_KIEN_DOI, () => setDs(docYeuCau()));
    // Giữ chấm đỏ của các yêu cầu mới lúc mở trang, rồi tắt số đỏ trên menu
    const [moiLucMo] = useState(() => docYeuCau().filter((y) => y.moiChoAdmin).map((y) => y.ma));
    useEffect(() => {
        danhDauDaXem();
    }, [ds.length]);

    // Yêu cầu đang mở khung chi tiết (lưu mã để luôn lấy bản mới nhất)
    const [dangMo, setDangMo] = useState(null);
    const yeuCauMo = ds.find((y) => y.ma === dangMo);

    const dem = (id) => ds.filter((y) => giaiDoan(y) === id).length;
    const tien = tinhDoanhThuDichVu(ds);
    const tu = boDau(tim.trim());
    const loc = [...ds]
        .reverse()
        .filter((y) => !tab || giaiDoan(y) === tab)
        .filter((y) => !tu || boDau(`${y.ma} ${y.hoTen} ${y.sdt} ${y.dichVu} ${y.tenMau ?? ""}`).includes(tu));
    const soTrang = Math.max(1, Math.ceil(loc.length / SO_DONG));
    const trangHien = Math.min(trang, soTrang);
    const hien = loc.slice((trangHien - 1) * SO_DONG, trangHien * SO_DONG);

    return (
        <div className="mx-auto max-w-7xl space-y-5">
            <BannerQuanTri tieuDe="Yêu cầu dịch vụ" />

            {/* 1. 4 Ô SỐ LIỆU */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <OThongKe ten="Chờ chốt giá" so={dem('cho')} mauSo="text-amber-500" mauVach="bg-amber-400" />
                <OThongKe ten="Đang xử lý" so={dem('dang')} mauSo="text-violet-600" mauVach="bg-violet-500" />
                <OThongKe ten="Đã hoàn thành" so={dem('xong')} mauSo="text-emerald-600" mauVach="bg-emerald-500" />
                <OThongKe ten="Doanh thu dịch vụ" so={dinhDangGia(tien.daThu)} mauSo="so-tien text-red-600" mauVach="bg-sky-500" />
            </div>

            {/* 2. BẢNG YÊU CẦU: tab giai đoạn + ô tìm */}
            <section className={`min-w-0 ${THE}`}>
                <div className="flex flex-col gap-3 p-5 sm:p-6 xl:flex-row xl:items-center xl:justify-between">
                    <TabLoc
                        nhan="Trạng thái yêu cầu"
                        chon={tab}
                        onChon={(v) => {
                            setTab(v);
                            setTrang(1);
                        }}
                        ds={[
                            { id: '', ten: 'Tất cả', so: ds.length },
                            { id: 'cho', ten: 'Chờ chốt giá', so: dem('cho') },
                            { id: 'dang', ten: 'Đang xử lý', so: dem('dang') },
                            { id: 'xong', ten: 'Đã hoàn thành', so: dem('xong') },
                        ]}
                    />
                    <label className="relative block xl:w-80">
                        <span className="sr-only">Tìm yêu cầu</span>
                        <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                            <circle cx="11" cy="11" r="7" />
                            <path d="m20 20-3.5-3.5" />
                        </svg>
                        <input
                            type="search"
                            value={tim}
                            onChange={(e) => {
                                setTim(e.target.value);
                                setTrang(1);
                            }}
                            placeholder="Tìm mã, tên khách, dịch vụ..."
                            className={`h-11 w-full pl-11 ${O_NHAP}`}
                        />
                    </label>
                </div>

                {hien.length === 0 ? (
                    <div className="px-6 py-16 text-center">
                        <p className="font-semibold text-slate-600">{ds.length === 0 ? 'Chưa có yêu cầu nào' : 'Không có yêu cầu phù hợp'}</p>
                        {ds.length > 0 && <p className="mt-1 text-sm text-slate-400">Thử bỏ bộ lọc hoặc đổi từ khóa tìm.</p>}
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                                    <th className="whitespace-nowrap px-5 py-3 sm:pl-6">Mã</th>
                                    <th className="whitespace-nowrap px-4 py-3">Dịch vụ</th>
                                    <th className="hidden whitespace-nowrap px-4 py-3 md:table-cell">Khách hàng</th>
                                    <th className="hidden whitespace-nowrap px-4 py-3 lg:table-cell">Ngày gửi</th>
                                    <th className="whitespace-nowrap px-4 py-3">Trạng thái</th>
                                    <th className="hidden whitespace-nowrap px-5 py-3 text-right sm:table-cell sm:pr-6">Giá thỏa thuận</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {hien.map((y) => {
                                    const nhan = NHAN[giaiDoan(y)];
                                    const moi = moiLucMo.includes(y.ma);
                                    const phieuCuaYC = timPhieuCuaYeuCau(y, dsPhieu);
                                    return (
                                        <tr key={y.ma} onClick={() => setDangMo(y.ma)} className={`cursor-pointer transition hover:bg-slate-50 ${moi ? 'bg-red-500/[0.06]' : ''}`}>
                                            <td className="whitespace-nowrap px-5 py-4 font-mono text-[13px] font-bold text-slate-900 sm:pl-6">
                                                <span className="flex items-center gap-2">
                                                    {y.ma}
                                                    {moi && <ChamDo />}
                                                </span>
                                            </td>
                                            <td className="px-4 py-4">
                                                <span className="block font-semibold text-slate-900">{y.dichVu}</span>
                                                {y.tenMau && <span className="block max-w-[15rem] truncate text-xs 2xl:max-w-md font-semibold text-blue-600">Mẫu: {y.tenMau}</span>}
                                                <span className="block max-w-[15rem] truncate text-xs 2xl:max-w-md text-slate-500">{y.ghiChu || (y.giaTu ? `Giá từ ${y.giaTu}` : '')}</span>
                                                <span className="mt-1.5 flex items-center gap-2 text-xs text-slate-500 md:hidden">
                                                    <AnhKhach email={y.emailTaiKhoan ?? y.email} ten={y.hoTen} className="h-6 w-6" />
                                                    {y.hoTen}
                                                </span>
                                            </td>
                                            <td className="hidden px-4 py-4 md:table-cell">
                                                <span className="flex items-center gap-3">
                                                    <AnhKhach email={y.emailTaiKhoan ?? y.email} ten={y.hoTen} className="h-10 w-10" />
                                                    <span>
                                                        <span className="block whitespace-nowrap font-medium text-slate-800">{y.hoTen}</span>
                                                        <span className="block text-xs text-slate-500">{y.sdt}</span>
                                                    </span>
                                                </span>
                                            </td>
                                            <td className="hidden whitespace-nowrap px-4 py-4 text-slate-500 lg:table-cell">{ngayVN(y.ngay)}</td>
                                            <td className="px-4 py-4">
                                                <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${nhan.mau}`}>{nhan.ten}</span>
                                                {/* Mở đúng cuộc trò chuyện của yêu cầu này (không mở khung chi tiết) */}
                                                {phieuCuaYC && (
                                                    <Link
                                                        to={`/admin/phieu-ho-tro?ma=${phieuCuaYC.ma}`}
                                                        onClick={(e) => e.stopPropagation()}
                                                        title="Mở cuộc trò chuyện với khách về yêu cầu này"
                                                        className="mt-2 flex w-max items-center gap-1.5 rounded-full bg-[#2563eb]/15 px-2.5 py-1 text-xs font-bold text-[#60a5fa] ring-1 ring-[#2563eb]/30 transition hover:bg-[#2563eb] hover:text-white"
                                                    >
                                                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                            <path d="M8 10h8M8 14h5M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12Z" />
                                                        </svg>
                                                        Xem tin nhắn
                                                    </Link>
                                                )}
                                            </td>
                                            <td className="hidden whitespace-nowrap px-5 py-4 text-right sm:table-cell sm:pr-6">
                                                {tienYeuCau(y) ? <span className="so-tien font-bold text-red-600">{dinhDangGia(tienYeuCau(y))}</span> : <span className="text-slate-400">Chưa ghi</span>}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
                <PhanTrangGon trang={trangHien} soTrang={soTrang} tong={loc.length} soDong={SO_DONG} tenDuLieu="yêu cầu" onDoi={setTrang} />
            </section>

            {yeuCauMo && <ChiTietYeuCau key={yeuCauMo.ma} yeuCau={yeuCauMo} onDong={() => setDangMo(null)} />}
        </div>
    );
}

export default QuanLyYeuCau;
