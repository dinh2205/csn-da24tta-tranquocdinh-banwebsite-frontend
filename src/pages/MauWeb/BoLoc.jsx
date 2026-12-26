import { GIA_TOI_DA, mauList, loaiList } from '../../data/mau/danhmuc';
import { dinhDangGia } from '../../utils/chuyenDoi';
import { GIAM_DAC_BIET } from '../../utils/khuyenmai/nhanMau';
import { MAU_CHON } from './bannerDanhMuc';
import bongMai from '../../assets/tet/bong-mai.svg';
import { BAT_NOEL, BAT_TET } from '../../utils/ngayle/batTet';

const BUOC_GIA = 50000;

const uuDaiList = [
    { id: 'dacBiet', nhan: `-${GIAM_DAC_BIET}%`, mau: 'bg-yellow-400 text-red-700', ten: 'Siêu sale' },
    { id: 'flashSale', nhan: <svg viewBox="0 0 24 24" className="ml-2.5 h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M13.5 2 4 14h6.5L9.5 22 20 9.5h-6.8L13.5 2Z" /></svg>, mau: 'bg-[linear-gradient(100deg,#2440aa_0_68%,#fbd43b_68%_100%)] text-[#fbd43b]', ten: 'Flash sale' },
    { id: 'blackFriday', nhan: 'BF', mau: 'bg-gradient-to-r from-[#03185a] to-[#0b47c4] text-[#22e3ff]', ten: 'Black Friday' },
    { id: 'giangSinh', nhan: '🎄', mau: 'bg-[linear-gradient(100deg,#b91c1c_0_60%,#15803d_60%_100%)] text-white', ten: 'Giáng Sinh' },
    { id: 'tet', nhan: <img src={bongMai} alt="" className="h-4 w-4" />, mau: 'bg-[#b3121a]', ten: 'Tết Đinh Mùi' },
].filter((u) => (BAT_TET || u.id !== 'tet') && (BAT_NOEL || u.id !== 'giangSinh'));

function BoLoc({ boLoc, setBoLoc, loai, onChonLoai, onXoa, onAn, hien, dsMau, kiemTraUuDai }) {
    return (
        <aside className={`${hien ? 'block' : 'hidden'} h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:relative lg:z-10 lg:block lg:h-auto lg:rounded-none lg:border-0 lg:shadow-none lg:before:absolute lg:before:inset-y-0 lg:before:right-full lg:before:w-[100vw] lg:before:bg-white lg:before:content-['']`}>
            <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">Bộ lọc</h2>
                <div className="flex items-center gap-3">
                    <button type="button" onClick={onXoa} className="text-xs text-slate-500 transition hover:text-red-600">
                        ✕ Xóa bộ lọc
                    </button>
                    <button
                        type="button"
                        onClick={onAn}
                        title="Ẩn bộ lọc"
                        aria-label="Ẩn bộ lọc"
                        className="hidden h-7 w-7 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-[#1863ff] hover:bg-[#1863ff] hover:text-white lg:flex"
                    >
                        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                            <path d="m12 5-5 5 5 5" />
                        </svg>
                    </button>
                </div>
            </div>

            <div className="space-y-6">
                <div>
                    <h3 className="mb-3 text-sm font-bold text-slate-900">Danh mục</h3>
                    <div className="-mx-2 space-y-1">
                        {[{ id: '', ten: 'Tất cả' }, ...loaiList].map((l) => {
                            const dangChon = (loai ?? '') === l.id;
                            return (
                                <label
                                    key={l.id || 'tat-ca'}
                                    className={`flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 text-sm transition ${dangChon ? `${MAU_CHON} font-semibold shadow-md` : 'text-slate-700 hover:bg-slate-50'}`}
                                >
                                    <input
                                        type="radio"
                                        name="danh-muc"
                                        checked={dangChon}
                                        onChange={() => onChonLoai(l.id)}
                                        className={`h-4 w-4 cursor-pointer ${dangChon ? 'accent-white' : 'accent-blue-600'}`}
                                    />
                                    <span className="flex-1">{l.ten}</span>
                                    <span className={`text-xs ${dangChon ? 'opacity-80' : 'text-slate-400'}`}>
                                        {l.id ? dsMau.filter((m) => m.loai === l.id).length : dsMau.length}
                                    </span>
                                </label>
                            );
                        })}
                    </div>
                </div>

                <div>
                    <h3 className="mb-3 text-sm font-bold text-slate-900">Ưu đãi</h3>
                    <div className="space-y-3.5">
                        {uuDaiList.map((u) => {
                            const daHet = !kiemTraUuDai[u.id];
                            return (
                                <label key={u.id} className={`flex items-center gap-3 text-sm ${daHet ? 'cursor-not-allowed text-slate-400' : 'cursor-pointer text-slate-700'}`}>
                                    <input
                                        type="radio"
                                        name="uu-dai"
                                        checked={boLoc.uuDai === u.id}
                                        readOnly
                                        disabled={daHet}
                                        onClick={() => setBoLoc({ ...boLoc, uuDai: boLoc.uuDai === u.id ? '' : u.id })}
                                        className={`h-4 w-4 accent-blue-600 ${daHet ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                                    />
                                    <span className={`w-12 flex-none rounded-md py-0.5 text-center text-xs font-bold ${daHet ? 'bg-slate-200 text-slate-400' : u.mau}`}>{u.nhan}</span>
                                    <span className="flex-1 whitespace-nowrap">
                                        {u.ten}
                                        {daHet && <span className="block text-xs">Đã kết thúc</span>}
                                    </span>
                                    {!daHet && <span className="text-xs text-slate-400">{dsMau.filter(kiemTraUuDai[u.id]).length}</span>}
                                </label>
                            );
                        })}
                    </div>
                </div>

                <div>
                    <h3 className="mb-3 text-sm font-bold text-slate-900">Màu sắc chủ đạo</h3>
                    <div className="flex flex-wrap gap-3">
                        {mauList.map((m) => {
                            const dangChon = boLoc.mau === m.id;
                            return (
                                <button
                                    key={m.id}
                                    type="button"
                                    onClick={() => setBoLoc({ ...boLoc, mau: dangChon ? '' : m.id })}
                                    title={m.ten}
                                    aria-label={m.ten}
                                    className={`h-7 w-7 rounded-full ${m.swatch} ring-2 ring-offset-2 transition ${dangChon ? 'ring-blue-600' : 'ring-transparent hover:ring-slate-300'
                                        }`}
                                />
                            );
                        })}
                    </div>
                </div>

                <div>
                    <h3 className="mb-3 text-sm font-bold text-slate-900">Khoảng giá</h3>
                    <div className="mb-3 flex justify-between text-sm font-semibold text-blue-600">
                        <span>{dinhDangGia(boLoc.giaToiThieu)}</span>
                        <span>{dinhDangGia(boLoc.giaToiDa)}</span>
                    </div>

                    <div className="relative h-5">
                        <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-slate-200" />
                        <div
                            className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-blue-600"
                            style={{
                                left: `${(boLoc.giaToiThieu / GIA_TOI_DA) * 100}%`,
                                right: `${100 - (boLoc.giaToiDa / GIA_TOI_DA) * 100}%`,
                            }}
                        />
                        <input
                            type="range"
                            min={0}
                            max={GIA_TOI_DA}
                            step={BUOC_GIA}
                            value={boLoc.giaToiThieu}
                            onChange={(e) => setBoLoc({ ...boLoc, giaToiThieu: Math.min(Number(e.target.value), boLoc.giaToiDa - BUOC_GIA) })}
                            aria-label="Giá từ"
                            className="thanh-keo"
                            style={{ zIndex: boLoc.giaToiThieu > GIA_TOI_DA / 2 ? 2 : 1 }}
                        />
                        <input
                            type="range"
                            min={0}
                            max={GIA_TOI_DA}
                            step={BUOC_GIA}
                            value={boLoc.giaToiDa}
                            onChange={(e) => setBoLoc({ ...boLoc, giaToiDa: Math.max(Number(e.target.value), boLoc.giaToiThieu + BUOC_GIA) })}
                            aria-label="Giá đến"
                            className="thanh-keo"
                        />
                    </div>

                    <div className="mt-2 flex justify-between text-xs text-slate-400">
                        <span>{dinhDangGia(0)}</span>
                        <span>{dinhDangGia(GIA_TOI_DA)}</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}

export default BoLoc;
