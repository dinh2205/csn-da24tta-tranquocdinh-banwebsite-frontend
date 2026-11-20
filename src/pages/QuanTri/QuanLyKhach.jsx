import { useState } from 'react';
import AnhDaiDien from '../../components/chung/AnhDaiDien';
import { AnhChuCai, OThongKe, PhanTrangGon, TabLoc } from '../../components/quantri/BoKhungDanhSach';
import { useDonHang } from '../../context/DonHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { layKhachHang } from '../../data/thongKe';
import { boDau, dinhDangGia, dinhDangNgay } from '../../utils/chuyenDoi';
import { O_NHAP, THE } from './mauQuanTri';
import BannerQuanTri from '../../components/quantri/BannerQuanTri';

// Quản trị – Khách hàng (/admin/khach-hang), cùng bố cục với Đơn hàng / Yêu cầu dịch vụ:
//  - 3 ô số liệu: tổng khách đã mua, khách mới tháng này (đơn đầu tiên trong tháng), chi tiêu trung bình mỗi khách
//  - Ô tìm (tên, email, sđt) + tab sắp xếp: Chi tiêu nhiều / Nhiều đơn / Mới nhất
//  - Bảng: khách (ảnh, tên, nhãn VIP, email), số điện thoại, khách từ (ngày mua đầu), số đơn, tổng chi tiêu
// Chỉ tính khách đã có ít nhất 1 đơn. VIP: tổng chi tiêu từ NGUONG_VIP trở lên
const NGUONG_VIP = 1000000; // khách chi từ 1 triệu trở lên gắn VIP (đổi số này nếu muốn)
const SO_DONG = 10;
const XEP = {
    chiTieu: (a, b) => b.tongChi - a.tongChi,
    soDon: (a, b) => b.soDon - a.soDon || b.tongChi - a.tongChi,
    moiNhat: (a, b) => (b.dauTien ?? '').localeCompare(a.dauTien ?? ''),
};

function QuanLyKhach() {
    const { taiKhoan } = useTaiKhoan();
    const { donHang } = useDonHang();
    const [xep, setXep] = useState('chiTieu');
    const [tim, setTim] = useState('');
    const [trang, setTrang] = useState(1);

    const daMua = layKhachHang(donHang, taiKhoan).filter((k) => k.soDon > 0);
    const thangNay = new Date().toISOString().slice(0, 7);
    const khachMoi = daMua.filter((k) => k.dauTien?.slice(0, 7) === thangNay).length;
    const tongChi = daMua.reduce((t, k) => t + k.tongChi, 0);
    const trungBinh = daMua.length ? Math.round(tongChi / daMua.length / 1000) * 1000 : 0;

    const tu = boDau(tim.trim());
    const loc = daMua.filter((k) => !tu || boDau(`${k.hoTen} ${k.email} ${k.sdt ?? ''}`).includes(tu)).sort(XEP[xep]);
    const soTrang = Math.max(1, Math.ceil(loc.length / SO_DONG));
    const trangHien = Math.min(trang, soTrang);
    const hien = loc.slice((trangHien - 1) * SO_DONG, trangHien * SO_DONG);

    return (
        <div className="mx-auto max-w-7xl space-y-5">
            <BannerQuanTri tieuDe="Khách hàng" />

            {/* 1. 3 Ô SỐ LIỆU */}
            <div className="grid gap-4 sm:grid-cols-3">
                <OThongKe ten="Tổng khách hàng" so={daMua.length} mauVach="bg-blue-500" />
                <OThongKe ten="Khách mới tháng này" so={khachMoi} mauSo="text-emerald-600" mauVach="bg-emerald-500" />
                <OThongKe ten="Chi tiêu trung bình" so={dinhDangGia(trungBinh)} mauSo="so-tien text-red-600" mauVach="bg-sky-500" />
            </div>

            {/* 2. BẢNG KHÁCH: ô tìm + tab sắp xếp */}
            <section className={`min-w-0 ${THE}`}>
                <div className="flex flex-col gap-3 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
                    <label className="relative block lg:w-96">
                        <span className="sr-only">Tìm khách hàng</span>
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
                            placeholder="Tìm tên, email, số điện thoại..."
                            className={`h-11 w-full pl-11 ${O_NHAP}`}
                        />
                    </label>
                    <TabLoc
                        nhan="Sắp xếp khách hàng"
                        chon={xep}
                        onChon={(v) => {
                            setXep(v);
                            setTrang(1);
                        }}
                        ds={[
                            { id: 'chiTieu', ten: 'Chi tiêu nhiều' },
                            { id: 'soDon', ten: 'Nhiều đơn' },
                            { id: 'moiNhat', ten: 'Mới nhất' },
                        ]}
                    />
                </div>

                {hien.length === 0 ? (
                    <div className="px-6 py-16 text-center">
                        <p className="font-semibold text-slate-600">{daMua.length === 0 ? 'Chưa có khách hàng nào' : 'Không tìm thấy khách phù hợp'}</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                                    <th className="whitespace-nowrap px-5 py-3 sm:pl-6">Khách hàng</th>
                                    <th className="hidden whitespace-nowrap px-4 py-3 md:table-cell">Email</th>
                                    <th className="hidden whitespace-nowrap px-4 py-3 md:table-cell">Số điện thoại</th>
                                    <th className="hidden whitespace-nowrap px-4 py-3 lg:table-cell">Khách từ</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-right">Số đơn</th>
                                    <th className="whitespace-nowrap px-5 py-3 text-right sm:pr-6">Tổng chi tiêu</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {hien.map((k) => (
                                    <tr key={k.email} className="transition hover:bg-slate-50">
                                        <td className="px-5 py-3.5 sm:pl-6">
                                            <span className="flex items-center gap-3">
                                                {k.anh ? <AnhDaiDien user={k} className="h-10 w-10 flex-none text-sm" /> : <AnhChuCai ten={k.hoTen} />}
                                                <span className="min-w-0">
                                                    <span className="flex items-center gap-2">
                                                        <span className="truncate font-semibold text-slate-900">{k.hoTen}</span>
                                                        {k.tongChi >= NGUONG_VIP && <span className="flex-none rounded-md bg-amber-100 px-1.5 py-0.5 text-[11px] font-bold text-amber-700">VIP</span>}
                                                    </span>
                                                </span>
                                            </span>
                                        </td>
                                        <td className="hidden whitespace-nowrap px-4 py-3.5 text-slate-600 md:table-cell">{k.email}</td>
                                        <td className="hidden whitespace-nowrap px-4 py-3.5 text-slate-600 md:table-cell">{k.sdt || '—'}</td>
                                        <td className="hidden whitespace-nowrap px-4 py-3.5 text-slate-600 lg:table-cell">{k.dauTien ? dinhDangNgay(k.dauTien) : '—'}</td>
                                        <td className="whitespace-nowrap px-4 py-3.5 text-right font-bold text-slate-900">{k.soDon}</td>
                                        <td className="so-tien whitespace-nowrap px-5 py-3.5 text-right font-bold text-red-600 sm:pr-6">{dinhDangGia(k.tongChi)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                <PhanTrangGon trang={trangHien} soTrang={soTrang} tong={loc.length} soDong={SO_DONG} tenDuLieu="khách hàng" onDoi={setTrang} />
            </section>
        </div>
    );
}

export default QuanLyKhach;
