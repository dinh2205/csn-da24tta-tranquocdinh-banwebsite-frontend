import { useState } from 'react';
import AnhDaiDien from '../../components/chung/AnhDaiDien';
import { AnhChuCai, OThongKe, PhanTrangGon, TabLoc } from '../../components/quantri/BoKhungDanhSach';
import { useDonHang } from '../../context/DonHangContext';
import { useTaiKhoan } from '../../context/TaiKhoanContext';
import { layKhachHang } from '../../data/thongKe';
import mauWeb from '../../data/mauWeb';
import { MOC_CHI_TIEU, daTangVoucherSN, trungGiayTo, duQuaSinhNhat, trongTuanSinhNhat, quaConNo, quaDaNhan, tangVoucherSinhNhat } from '../../data/quaTang';
import { boDau, dinhDangGia, dinhDangNgay } from '../../utils/chuyenDoi';
import { O_NHAP, THE } from './mauQuanTri';
import BannerQuanTri from '../../components/quantri/BannerQuanTri';

// Quản trị – Khách hàng (/admin/khach-hang), cùng bố cục với Đơn hàng / Yêu cầu dịch vụ:
//  - 3 ô số liệu: tổng khách đã mua, khách mới tháng này (đơn đầu tiên trong tháng), chi tiêu trung bình mỗi khách
//  - Ô tìm (tên, email, sđt) + tab sắp xếp: Chi tiêu nhiều / Nhiều đơn / Mới nhất
//  - Bảng: khách (ảnh, tên, nhãn VIP, email), số điện thoại, khách từ (ngày mua đầu), số đơn, tổng chi tiêu
// Chỉ tính khách đã có ít nhất 1 đơn. VIP: tổng chi tiêu từ NGUONG_VIP trở lên
const NGUONG_VIP = MOC_CHI_TIEU; // khách chi từ 3,5 triệu trở lên là VIP (cùng mốc quà tri ân, data/quaTang.js)
const SO_DONG = 10;
const mocMoi = (k) => k.ngayTao ?? k.dauTien ?? (k.soDon === 0 ? '9999' : '');
const XEP = {
    chiTieu: (a, b) => b.tongChi - a.tongChi,
    soDon: (a, b) => b.soDon - a.soDon || b.tongChi - a.tongChi,
    // Mới nhất: theo ngày tạo tài khoản (khách chưa đăng ký thì theo ngày mua đầu)
    // (tài khoản cũ chưa ghi ngày tạo mà 0 đơn thì coi là mới, đưa lên đầu)
    moiNhat: (a, b) => mocMoi(b).localeCompare(mocMoi(a)),
};

function QuanLyKhach() {
    const { taiKhoan, duyetNgaySinh, datTestSinhNhat } = useTaiKhoan();
    // Yêu cầu xác minh ngày sinh đang chờ (lấy từ tài khoản, kể cả khách chưa mua) + yêu cầu đang mở để xem ảnh
    const choDuyet = taiKhoan.filter((t) => t.xacMinhNgaySinh === 'cho-duyet' && t.minhChung?.anh);
    const [dangDuyet, setDangDuyet] = useState(null);
    const [moXacMinh, setMoXacMinh] = useState(false);
    const { donHang } = useDonHang();
    const [thongBao, setThongBao] = useState('');
    const [xep, setXep] = useState('chiTieu');
    const [tim, setTim] = useState('');
    const [trang, setTrang] = useState(1);

    // Khách hàng = người đã mua ít nhất 1 đơn (tài khoản 0 đơn không hiện ở bảng; yêu cầu xác minh ngày sinh vẫn xem ở nút "Duyệt ngày sinh")
    const tatCaKhach = layKhachHang(donHang, taiKhoan);
    const daMua = tatCaKhach.filter((k) => k.soDon > 0);
    const thangNay = new Date().toISOString().slice(0, 7);
    const khachMoi = daMua.filter((k) => k.dauTien?.slice(0, 7) === thangNay).length;
    const tongChi = daMua.reduce((t, k) => t + k.tongChi, 0);
    const trungBinh = daMua.length ? Math.round(tongChi / daMua.length / 1000) * 1000 : 0;

    const tu = boDau(tim.trim());
    // Bảng: khách đã mua + tài khoản đang bật test sinh nhật. Gõ tìm thì ra cả tài khoản chưa mua (để bật test / tra cứu)
    const loc = (tu ? tatCaKhach : tatCaKhach.filter((k) => k.soDon > 0 || k.testSinhNhat)).filter((k) => !tu || boDau(`${k.hoTen} ${k.email} ${k.sdt ?? ''}`).includes(tu)).sort(XEP[xep]);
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
                    <div className="flex flex-wrap items-center gap-3 lg:flex-nowrap">
                        {/* Nút nhỏ XÁC MINH NGÀY SINH: số yêu cầu chờ duyệt, bấm mở danh sách nhỏ → "Xem" mở ảnh giấy tờ để Duyệt / Từ chối */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setMoXacMinh(!moXacMinh)}
                                aria-expanded={moXacMinh}
                                title="Xác minh ngày sinh: khách gửi giấy tờ chờ duyệt" className={`relative flex h-11 flex-none items-center gap-2 rounded-xl border px-3.5 text-sm font-semibold transition ${choDuyet.length ? 'border-pink-400/60 text-pink-500 hover:bg-pink-500/10' : 'border-slate-200 text-slate-500 hover:bg-slate-100'}`}
                            >
                                <span aria-hidden="true">🎂</span>
                                <span className="whitespace-nowrap">Duyệt ngày sinh</span>
                                <span className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold ${choDuyet.length ? 'bg-pink-500 text-white' : 'bg-slate-200 text-slate-500'}`}>{choDuyet.length}</span>
                            </button>
                            {moXacMinh && (
                                <div className="absolute right-0 top-full z-30 mt-2 w-80">
                                <div className={`p-3 shadow-2xl ${THE}`}>
                                    <p className="px-1 pb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Chờ duyệt giấy tờ</p>
                                    {choDuyet.length === 0 ? (
                                        <p className="px-1 py-4 text-center text-sm text-slate-400">Chưa có yêu cầu nào</p>
                                    ) : (
                                        <ul className="max-h-72 space-y-1 overflow-y-auto">
                                            {choDuyet.map((t) => (
                                                <li key={t.email} className="flex items-center gap-2.5 rounded-lg p-2 hover:bg-slate-50">
                                                    <span className="min-w-0 flex-1">
                                                        <span className="block truncate text-sm font-semibold text-slate-900">{t.hoTen}</span>
                                                        <span className="block truncate text-xs text-slate-500">Ngày sinh khai: {dinhDangNgay(t.ngaySinh)}</span>
                                                        {trungGiayTo(taiKhoan, t).length > 0 && <span className="block text-[11px] font-bold text-red-500">⚠ Trùng tên + ngày sinh</span>}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setDangDuyet(t);
                                                            setMoXacMinh(false);
                                                        }}
                                                        className="flex-none rounded-lg bg-pink-600 px-2.5 py-1 text-xs font-bold text-white transition hover:bg-pink-500"
                                                    >
                                                        Xem
                                                    </button>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                                </div>
                            )}
                        </div>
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
                </div>

                {hien.length === 0 ? (
                    <div className="px-6 py-16 text-center">
                        <p className="font-semibold text-slate-600">{tatCaKhach.length === 0 ? 'Chưa có khách hàng nào' : 'Không tìm thấy khách phù hợp'}</p>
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
                                    <tr key={k.email} className="group/kh transition hover:bg-slate-50">
                                        <td className="px-5 py-3.5 sm:pl-6">
                                            <span className="flex items-center gap-3">
                                                {/* VIP: viền vàng quanh avatar + vương miện nhỏ (không dùng nhãn chữ) */}
                                                <span className={`relative flex-none rounded-full ${k.tongChi >= NGUONG_VIP ? 'bg-linear-to-br from-amber-300 via-yellow-400 to-amber-600 p-0.5 shadow-[0_0_10px_rgb(251_191_36/0.55)]' : ''}`} title={k.tongChi >= NGUONG_VIP ? `Khách VIP (chi tiêu từ ${dinhDangGia(NGUONG_VIP)})` : undefined}>
                                                    {k.anh ? <AnhDaiDien user={k} className="h-10 w-10 flex-none text-sm" /> : <AnhChuCai ten={k.hoTen} />}
                                                    {k.tongChi >= NGUONG_VIP && <span className="absolute -right-1.5 -top-2 text-sm drop-shadow" aria-label="VIP">👑</span>}
                                                </span>
                                                <span className="min-w-0 flex-1">
                                                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                                        <span className="truncate font-semibold text-slate-900">{k.hoTen}</span>
                                                        {k.soDon === 0 && <span title="Đã đăng ký tài khoản nhưng chưa mua mẫu nào" className="flex-none rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] font-bold text-slate-500">Chưa mua</span>}
                                                        {/* Nhãn nhỏ trạng thái xác minh ngày sinh (chờ duyệt: bấm để xem ảnh) */}
                                                        {k.xacMinhNgaySinh === 'da-duyet' && <span title="Ngày sinh đã xác minh bằng giấy tờ" className="flex-none rounded-md bg-sky-100 px-1.5 py-0.5 text-[11px] font-bold text-sky-700">✓ Ngày sinh</span>}
                                                        {k.xacMinhNgaySinh === 'cho-duyet' && k.minhChung?.anh && (
                                                            <button type="button" onClick={() => setDangDuyet(taiKhoan.find((t) => t.email === k.email) ?? k)} className="flex-none rounded-md bg-pink-500 px-1.5 py-0.5 text-[11px] font-bold text-white transition hover:bg-pink-400">
                                                                🎂 Duyệt ngày sinh
                                                            </button>
                                                        )}
                                                    </span>
                                                    {/* QUÀ TRI ÂN: nút nhỏ, bấm mở danh sách (các mẫu đã nhận + quà đang chờ khách chọn) */}
                                                    {k.coTaiKhoan && (quaConNo(donHang, k.email) > 0 || quaDaNhan(donHang, k.email).length > 0) && (
                                                        <details className="group/qua mt-1 w-fit">
                                                            <summary className="inline-flex cursor-pointer list-none select-none items-center gap-1 rounded-md bg-emerald-50 px-1.5 py-0.5 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200 transition hover:bg-emerald-100 [&::-webkit-details-marker]:hidden">
                                                                🎁 Quà ({quaDaNhan(donHang, k.email).length + quaConNo(donHang, k.email)})
                                                                {quaConNo(donHang, k.email) > 0 && <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-label="có quà chưa chọn" />}
                                                                <span className="transition group-open/qua:rotate-180">▾</span>
                                                            </summary>
                                                            <ul className="mt-1 space-y-1 rounded-lg bg-slate-50 p-2 text-[11px] ring-1 ring-slate-200">
                                                                {quaDaNhan(donHang, k.email).map((d) => (
                                                                    <li key={d.ma} className="flex items-center gap-1.5 whitespace-nowrap text-slate-600">
                                                                        <span className="text-emerald-600">✓</span>
                                                                        <span className="font-semibold">{mauWeb.find((m) => m.id === d.items[0].id)?.ten ?? d.items[0].id}</span>
                                                                        <span className="text-slate-400">· {dinhDangNgay(d.ngay)}</span>
                                                                    </li>
                                                                ))}
                                                                {Array.from({ length: quaConNo(donHang, k.email) }, (_, i) => (
                                                                    <li key={`cho-${i}`} className="font-semibold text-amber-600">⏳ Chờ khách chọn mẫu quà</li>
                                                                ))}
                                                            </ul>
                                                        </details>
                                                    )}
                                                </span>
                                                {/* BÊN PHẢI Ô: sinh nhật + nút test sinh nhật */}
                                                <span className="ml-auto flex flex-none flex-col items-end gap-1">
                                                        {(k.testSinhNhat || trongTuanSinhNhat(k.ngaySinh)) &&
                                                            (duQuaSinhNhat(k) ? (
                                                                <span title="Hôm nay là sinh nhật, web đã tự gửi quà (1 mẫu + giảm 30%)" className="flex-none rounded-md bg-pink-100 px-1.5 py-0.5 text-[11px] font-bold text-pink-600">🎂 Sinh nhật</span>
                                                            ) : (
                                                                daTangVoucherSN(k.email) ? (
                                                                    <span title="Admin đã tặng quà sinh nhật" className="flex-none rounded-md bg-pink-100 px-1.5 py-0.5 text-[11px] font-bold text-pink-600">🎂 Đã tặng quà sinh nhật</span>
                                                                ) : (
                                                                    <span className="flex flex-none items-center gap-1.5">
                                                                        <span title="Ngày sinh chưa được xác minh bằng giấy tờ nên web không tự tặng" className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] font-bold text-slate-500">🎂 Sinh nhật · chưa xác minh</span>
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => {
                                                                                const v = tangVoucherSinhNhat(k.email);
                                                                                if (v) setThongBao(`Đã tặng voucher sinh nhật ${v.ma} (tặng 1 mẫu + giảm 30% đơn từ 500k) cho ${k.hoTen}. Khách mở web sẽ thấy thiệp chúc mừng.`);
                                                                            }}
                                                                            className="rounded-md bg-pink-600 px-2 py-0.5 text-[11px] font-bold text-white transition hover:bg-pink-500"
                                                                        >
                                                                            Tặng quà sinh nhật
                                                                        </button>
                                                                    </span>
                                                                )
                                                            ))}
                                                        {/* CHẾ ĐỘ TEST SINH NHẬT (chạy thử): đang bật thì hiện chip có nút tắt; chưa bật thì nút nhỏ chỉ hiện khi rê chuột vào dòng */}
                                                        {k.coTaiKhoan &&
                                                            (k.testSinhNhat ? (
                                                                <button type="button" onClick={() => datTestSinhNhat(k.email, false)} title="Đang test: tài khoản này lúc nào vào web cũng là tuần sinh nhật. Bấm để tắt" className="flex-none rounded-md border border-dashed border-pink-400 px-1.5 py-0.5 text-[11px] font-bold text-pink-500 transition hover:bg-pink-500/10">
                                                                    🧪 Test sinh nhật ✕
                                                                </button>
                                                            ) : (
                                                                <button type="button" onClick={() => datTestSinhNhat(k.email, true)} title="Bật chế độ test: tài khoản này lúc nào vào web cũng là tuần sinh nhật, thiệp luôn hiện" className="flex-none rounded-md border border-dashed border-slate-300 px-1.5 py-0.5 text-[11px] font-bold text-slate-400 opacity-0 transition hover:text-pink-500 focus:opacity-100 group-hover/kh:opacity-100">
                                                                    🧪 Test sinh nhật
                                                                </button>
                                                            ))}
                                                </span>
                                            </span>
                                        </td>
                                        <td className="hidden whitespace-nowrap px-4 py-3.5 text-slate-600 md:table-cell">{k.email}</td>
                                        <td className="hidden whitespace-nowrap px-4 py-3.5 text-slate-600 md:table-cell">{k.sdt || '—'}</td>
                                        <td className="hidden whitespace-nowrap px-4 py-3.5 text-slate-600 lg:table-cell">{k.dauTien ?? k.ngayTao ? dinhDangNgay(k.dauTien ?? k.ngayTao) : '—'}</td>
                                        <td className="whitespace-nowrap px-4 py-3.5 text-right font-bold text-slate-900">{k.soDon}</td>
                                        <td className="so-tien whitespace-nowrap px-5 py-3.5 text-right font-bold text-red-600 sm:pr-6">{dinhDangGia(k.tongChi)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                {thongBao && <p className="mx-5 mb-3 rounded-lg bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-600 sm:mx-6">{thongBao}</p>}
                <PhanTrangGon trang={trangHien} soTrang={soTrang} tong={loc.length} soDong={SO_DONG} tenDuLieu="khách hàng" onDoi={setTrang} />
            </section>

            {dangDuyet && (
                <HopDuyetNgaySinh
                    tk={dangDuyet}
                    trung={trungGiayTo(taiKhoan, dangDuyet)}
                    onDong={() => setDangDuyet(null)}
                    onKetQua={(dongY, lyDo) => {
                        duyetNgaySinh(dangDuyet.email, dongY, lyDo);
                        setThongBao(dongY ? `Đã xác minh ngày sinh của ${dangDuyet.hoTen}. Ảnh giấy tờ đã được xóa.` : `Đã từ chối xác minh của ${dangDuyet.hoTen}. Ảnh giấy tờ đã được xóa.`);
                        setDangDuyet(null);
                    }}
                />
            )}
        </div>
    );
}

// Hộp xem ảnh giấy tờ: so họ tên + ngày sinh khai với ảnh, cảnh báo trùng tài khoản khác, rồi Duyệt hoặc Từ chối (chọn lý do)
const LY_DO = ['Ảnh mờ, không đọc được họ tên / ngày sinh', 'Ngày sinh trên giấy tờ không khớp', 'Họ tên trên giấy tờ không khớp tài khoản', 'Giấy tờ đã dùng cho tài khoản khác', 'Ảnh không phải giấy tờ hợp lệ'];
function HopDuyetNgaySinh({ tk, trung, onDong, onKetQua }) {
    const [tuChoi, setTuChoi] = useState(false);
    const [lyDo, setLyDo] = useState(LY_DO[0]);
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" onClick={onDong}>
            <div role="dialog" aria-modal="true" aria-label="Duyệt xác minh ngày sinh" onClick={(e) => e.stopPropagation()} className={`flex max-h-[90vh] w-full max-w-2xl flex-col overflow-y-auto p-5 sm:p-6 ${THE}`}>
                <h2 className="text-lg font-extrabold text-slate-900">🎂 Xác minh ngày sinh</h2>
                <div className="mt-3 grid gap-2 rounded-xl bg-slate-50 p-3 text-sm sm:grid-cols-3">
                    <p>
                        <span className="block text-xs text-slate-400">Họ tên khai</span>
                        <b className="text-slate-900">{tk.hoTen}</b>
                    </p>
                    <p>
                        <span className="block text-xs text-slate-400">Ngày sinh khai</span>
                        <b className="text-slate-900">{dinhDangNgay(tk.ngaySinh)}</b>
                    </p>
                    <p className="min-w-0">
                        <span className="block text-xs text-slate-400">Tài khoản</span>
                        <b className="block truncate text-slate-900">{tk.email}</b>
                    </p>
                </div>
                {trung.length > 0 && (
                    <p className="mt-3 rounded-xl bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-600">
                        ⚠ Trùng họ tên + ngày sinh với: {trung.map((t) => t.email).join(', ')}. Có thể 1 người dùng cùng giấy tờ cho nhiều tài khoản.
                    </p>
                )}
                <img src={tk.minhChung.anh} alt={`Giấy tờ của ${tk.hoTen}`} className="mt-4 max-h-[50vh] w-full rounded-xl bg-slate-100 object-contain" />
                <p className="mt-2 text-xs text-slate-400">Gửi lúc {new Date(tk.minhChung.lucGui).toLocaleString('vi-VN')} · Duyệt hay từ chối xong ảnh sẽ bị xóa</p>
                {tuChoi ? (
                    <div className="mt-4 space-y-3">
                        <select value={lyDo} onChange={(e) => setLyDo(e.target.value)} aria-label="Lý do từ chối" className={`h-10 w-full px-3 ${O_NHAP}`}>
                            {LY_DO.map((l) => (
                                <option key={l}>{l}</option>
                            ))}
                        </select>
                        <div className="flex justify-end gap-2">
                            <button type="button" onClick={() => setTuChoi(false)} className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-500 transition hover:bg-slate-100">
                                Quay lại
                            </button>
                            <button type="button" onClick={() => onKetQua(false, lyDo)} className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-500">
                                Xác nhận từ chối
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="mt-4 flex flex-wrap justify-end gap-2">
                        <button type="button" onClick={onDong} className="mr-auto rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-500 transition hover:bg-slate-100">
                            Để sau
                        </button>
                        <button type="button" onClick={() => setTuChoi(true)} className="rounded-xl border border-red-300 px-4 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-500/10">
                            Từ chối
                        </button>
                        <button type="button" onClick={() => onKetQua(true)} className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-500">
                            ✓ Duyệt, ngày sinh đúng
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default QuanLyKhach;
