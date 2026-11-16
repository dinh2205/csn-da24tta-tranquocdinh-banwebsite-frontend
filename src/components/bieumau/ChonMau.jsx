import { useEffect, useRef, useState } from 'react';
import mauWeb from '../../data/mauWeb';
import { boDau } from '../../utils/chuyenDoi';
import Icon from '../chung/Icon';

const SO_GOI_Y = 6; // hiện tối đa 6 mẫu khớp, gõ thêm để thu hẹp
const ICON_TIM = 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3';

// Ô CHỌN MẪU CÓ TÌM KIẾM (dùng ở hộp Đặt dịch vụ, form Báo lỗi): gõ tên / mã mẫu để lọc, không phải cuộn danh sách dài.
// Chưa gõ gì: gợi ý các mẫu trong uuTien (vd mẫu đã mua). Phím ↑ ↓ để chọn, Enter chọn, Esc đóng.
// value: id mẫu đã chọn ('' = chưa có / website khác), onChange(id)
function ChonMau({ id, nhan, value, onChange, uuTien = [] }) {
    const [chu, setChu] = useState('');
    const [mo, setMo] = useState(false);
    const [dong, setDong] = useState(0); // dòng đang sáng khi dùng phím
    const khung = useRef(null);
    const daChon = mauWeb.find((m) => m.id === value);

    // Bấm ra ngoài thì đóng danh sách
    useEffect(() => {
        if (!mo) return;
        const ngoai = (e) => !khung.current?.contains(e.target) && setMo(false);
        document.addEventListener('mousedown', ngoai);
        return () => document.removeEventListener('mousedown', ngoai);
    }, [mo]);

    const tim = boDau(chu.trim());
    const dsUuTien = mauWeb.filter((m) => uuTien.includes(m.id));
    const ketQua = tim ? mauWeb.filter((m) => boDau(`${m.ten} ${m.id}`).includes(tim)).slice(0, SO_GOI_Y) : dsUuTien.slice(0, SO_GOI_Y);

    const chon = (m) => {
        onChange(m.id);
        setChu('');
        setMo(false);
    };

    const nhanPhim = (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            setMo(true);
            if (ketQua.length) setDong((d) => (d + (e.key === 'ArrowDown' ? 1 : -1) + ketQua.length) % ketQua.length);
        } else if (e.key === 'Enter' && mo && ketQua[dong]) {
            e.preventDefault();
            chon(ketQua[dong]);
        } else if (e.key === 'Escape' && mo) {
            e.stopPropagation(); // chỉ đóng danh sách, không đóng cả hộp đang mở
            setMo(false);
        }
    };

    return (
        <div ref={khung} className="relative">
            <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
                {nhan}
            </label>

            {daChon ? (
                // Đã chọn: hiện thẻ mẫu + nút đổi
                <div className="flex items-center gap-3 rounded-lg border border-blue-300 bg-blue-50/50 p-2 pr-3">
                    <img src={daChon.anh[0]} alt="" className="h-10 w-16 flex-none rounded object-cover object-top" />
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-slate-900">{daChon.ten}</p>
                        <p className="text-xs text-slate-500">Mã mẫu: {daChon.id}</p>
                    </div>
                    <button
                        type="button"
                        onClick={() => {
                            onChange('');
                            setTimeout(() => document.getElementById(id)?.focus());
                        }}
                        className="flex-none rounded-md px-2.5 py-1 text-xs font-bold text-blue-700 transition hover:bg-blue-100"
                    >
                        Đổi mẫu
                    </button>
                </div>
            ) : (
                <div className="relative">
                    <Icon d={ICON_TIM} className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        id={id}
                        type="text"
                        role="combobox"
                        aria-expanded={mo}
                        aria-controls={`${id}-ds`}
                        aria-autocomplete="list"
                        autoComplete="off"
                        value={chu}
                        onChange={(e) => {
                            setChu(e.target.value);
                            setDong(0);
                            setMo(true);
                        }}
                        onFocus={() => setMo(true)}
                        onKeyDown={nhanPhim}
                        placeholder="Gõ tên hoặc mã mẫu để tìm, bỏ trống nếu chưa có"
                        className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    />
                </div>
            )}

            {!daChon && mo && (tim || ketQua.length > 0) && (
                <ul id={`${id}-ds`} role="listbox" className="absolute inset-x-0 top-full z-20 mt-1 max-h-72 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10">
                    {!tim && <li className="px-2.5 pb-1 pt-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-400">Mẫu bạn đã mua</li>}
                    {ketQua.map((m, i) => (
                        <li key={m.id} role="option" aria-selected={i === dong}>
                            <button
                                type="button"
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => chon(m)}
                                onMouseEnter={() => setDong(i)}
                                className={`flex w-full items-center gap-3 rounded-lg p-1.5 text-left transition ${i === dong ? 'bg-blue-50' : ''}`}
                            >
                                <img src={m.anh[0]} alt="" loading="lazy" className="h-9 w-14 flex-none rounded object-cover object-top" />
                                <span className="min-w-0 flex-1">
                                    <span className="block truncate text-sm font-semibold text-slate-800">{m.ten}</span>
                                    <span className="block text-xs text-slate-400">{m.id}</span>
                                </span>
                            </button>
                        </li>
                    ))}
                    {tim && ketQua.length === 0 && <li className="px-3 py-3 text-sm text-slate-500">Không tìm thấy mẫu “{chu.trim()}”. Bạn có thể ghi tên mẫu trong phần mô tả.</li>}
                </ul>
            )}
        </div>
    );
}

export default ChonMau;
