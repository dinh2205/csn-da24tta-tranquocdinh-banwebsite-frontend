import { Link } from 'react-router-dom';
import { useDonHang } from '../../context/DonHangContext';
import { nganhList } from '../../data/danhmuc';

const BO_CUC = [{ rong: true }, {}, {}, {}, {}, {}, {}, {}, {}, { rong: true }];
const CAO_HANG = 'clamp(15.5rem,18vw,21.5rem)';

const MuiTen = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
);

const MAU_THE = {
    'xanh-duong': { nen: 'linear-gradient(110deg,#1863ff,#38b6ff)', lot: '#fbbf24' },
    'xanh-dam': { nen: 'linear-gradient(110deg,#1e3a8a,#2563eb)', lot: '#4fd8ff' },
    do: { nen: 'linear-gradient(110deg,#dc2626,#f43f5e)', lot: '#fbbf24' },
    cam: { nen: 'linear-gradient(110deg,#ea580c,#f59e0b)', lot: '#1e3a8a' },
    vang: { nen: 'linear-gradient(110deg,#d97706,#f59e0b)', lot: '#1e3a8a' },
    'xanh-la': { nen: 'linear-gradient(110deg,#15803d,#22c55e)', lot: '#fde047' },
    'xanh-ngoc': { nen: 'linear-gradient(110deg,#0f766e,#14b8a6)', lot: '#fbbf24' },
    hong: { nen: 'linear-gradient(110deg,#db2777,#f472b6)', lot: '#fde68a' },
    tim: { nen: 'linear-gradient(110deg,#6d28d9,#a855f7)', lot: '#fbbf24' },
    'do-xanh': { nen: 'linear-gradient(110deg,#e11d48,#2563eb)', lot: '#fbbf24' },
    nau: { nen: 'linear-gradient(110deg,#78350f,#b45309)', lot: '#fde68a' },
    toi: { nen:'linear-gradient(110deg,#0b1a3d,#16356e)', lot: '#22d3ee' },
};
const CHON_TAY = {
    'cong-nghe': { id: 'BHNextech' },
    'xay-dung': { id: 'GTVietRoof' },
    'du-lich': { id: 'GTVivago', the: 'do-xanh' },
    'noi-that': { id: 'BHTableHome', the: 'nau' },
};
const MAU_DU_PHONG = [MAU_THE['xanh-duong'], MAU_THE.cam, MAU_THE['xanh-la'], MAU_THE.tim, MAU_THE.do, MAU_THE['xanh-ngoc']];

function TheTen({ mau, soMau, ten, tren }) {
    return (
        <span className={`absolute left-3 max-w-[calc(100%-1.5rem)] transition-transform duration-300 group-hover:-translate-y-1 sm:left-4 ${tren ? 'top-5 sm:top-6' : 'bottom-3 sm:bottom-4'}`}>
            <span aria-hidden="true" className="absolute -left-1 -top-2 h-full w-[90%] -skew-x-12 rounded-md" style={{ background: mau.lot }} />
            <span className="relative flex -skew-x-12 items-center gap-3 rounded-md py-2 pl-4 pr-3 sm:pl-5" style={{ background: mau.nen }}>
                <span className="min-w-0 skew-x-12">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white/80 sm:text-[11px]">{soMau} mẫu website</span>
                    <span className="block truncate text-lg font-extrabold leading-tight text-white lg:text-[clamp(16px,1.25vw,23px)]">{ten}</span>
                </span>
                <span className="flex h-7 w-7 flex-none skew-x-12 items-center justify-center rounded-full bg-white/20 text-white transition group-hover:translate-x-1 group-hover:bg-white group-hover:text-[#1863ff]">
                    <MuiTen className="h-4 w-4" />
                </span>
            </span>
        </span>
    );
}

function KhamPhaLinhVuc() {
    const { mauCoLuotBan } = useDonHang();
    const dsMau = mauCoLuotBan.filter((m) => m.loai !== 'admin-dashboard');

    const theoNganh = nganhList
        .map((n) => {
            const cua = dsMau.filter((m) => m.nganh === n.id).sort((a, b) => b.luotBan - a.luotBan);
            return { ...n, soMau: cua.length, cua };
        })
        .filter((n) => n.soMau > 0)
        .sort((a, b) => (a.id === 'khac') - (b.id === 'khac') || b.soMau - a.soMau);
    const o = theoNganh.length > 2 ? [theoNganh[0], ...theoNganh.slice(2), theoNganh[1]] : theoNganh;
    const duBoCuc = o.length === BO_CUC.length;

    const nhomMau = (m) => (m?.mau === 'xanh-dam' ? 'xanh-duong' : m?.mau);
    const daDung = new Set();
    const mauChon = [];
    const theRieng = [];
    const coDinh = o.map((n, i) => (CHON_TAY[n.id] && n.cua.some((x) => x.id === CHON_TAY[n.id].id) ? i : -1)).filter((i) => i >= 0);
    const chon = (i) => {
        const ds = o[i].cua;
        const m = ds.find((x) => x.mau && !daDung.has(nhomMau(x))) ?? ds[0];
        mauChon[i] = m;
        if (m?.mau) daDung.add(nhomMau(m));
    };
    const trai = (duBoCuc ? [0, 3, 4, 7, 8] : o.map((_, i) => i)).filter((i) => !coDinh.includes(i));
    trai.forEach(chon);
    coDinh.forEach((i) => {
        const tay = CHON_TAY[o[i].id];
        const m = o[i].cua.find((x) => x.id === tay.id);
        mauChon[i] = m;
        theRieng[i] = tay.the;
        daDung.add(tay.the ?? nhomMau(m));
    });
    const conLai = o.map((_, i) => i).filter((i) => !trai.includes(i) && !coDinh.includes(i));
    const luaChon = conLai.map((i) => o[i].cua.map((m, hang) => ({ m, hang })).filter(({ m }) => m.mau && !daDung.has(nhomMau(m))));
    let tot = null;
    const thu = (k, dung, ghep, diem, phat) => {
        if (k === conLai.length) {
            if (!tot || diem > tot.diem || (diem === tot.diem && phat < tot.phat)) tot = { diem, phat, ghep: [...ghep] };
            return;
        }
        for (const { m, hang } of luaChon[k]) {
            const g = nhomMau(m);
            if (dung.has(g)) continue;
            dung.add(g);
            ghep.push(m);
            thu(k + 1, dung, ghep, diem + 1, phat + hang);
            ghep.pop();
            dung.delete(g);
        }
        ghep.push(null);
        thu(k + 1, dung, ghep, diem, phat);
        ghep.pop();
    };
    thu(0, new Set(daDung), [], 0, 0);
    conLai.forEach((i, k) => (mauChon[i] = tot?.ghep[k] ?? o[i].cua[0]));
    o.forEach((n, i) => Object.assign(n, { anhLon: mauChon[i]?.anhToanTrang ? `/mau-web/${mauChon[i].id}/anh-the-lon.webp` : null, anh: mauChon[i]?.anh?.[0], mau: theRieng[i] ?? mauChon[i]?.mau }));

    if (o.length === 0) return null;

    return (
        <section className="bg-white pb-14 pt-4 sm:pb-20">
            <div className="mx-auto max-w-[1920px] px-0">
                <div className="relative z-20 mb-8 flex flex-col items-center px-3 pt-4 text-center sm:mb-10">
                    <h2 className="text-3xl font-extrabold tracking-tight text-[#1863ff] sm:text-4xl">Mẫu web cho mọi ngành nghề</h2>
                    <div className="mt-3">
                            <Link
                                to="/mau-website#khu-loc"
                                className="group/xem mt-1 inline-flex items-center gap-2.5 rounded-full bg-linear-to-r from-[#1863ff] to-[#38b6ff] py-1.5 pl-1.5 pr-1.5 text-sm font-bold text-white transition hover:brightness-110 active:scale-95"
                            >
                                <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-extrabold tabular-nums text-[#1863ff]">{dsMau.length}</span>
                                Xem tất cả mẫu
                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 transition group-hover/xem:translate-x-0.5 group-hover/xem:bg-white group-hover/xem:text-[#1863ff]">
                                    <MuiTen className="h-3.5 w-3.5" />
                                </span>
                            </Link>
                    </div>
                </div>

                <div className="khung-giap relative p-2 sm:p-3 lg:p-4" style={{ '--cao-hang': CAO_HANG }}>
                    <div className="relative grid grid-cols-1 gap-2.5 pt-10 sm:grid-cols-2 sm:gap-3 sm:pt-14 lg:grid-cols-4 lg:grid-rows-3 lg:gap-4 lg:pt-0">
                        {o.map((n, i) => {
                            const bc = (duBoCuc && BO_CUC[i]) || {};
                            return (
                                <div key={n.id} className={`group relative h-56 overflow-hidden rounded-md bg-[#0f1b45] ring-1 ring-[#cbd5e1] sm:h-60 lg:h-(--cao-hang) lg:rounded-md ${bc.rong ? 'lg:col-span-2' : 'lg:col-span-1'}`}>
                                <Link
                                    to={`/mau-website?nganh=${n.id}#khu-loc`}
                                    aria-label={`Xem ${n.soMau} mẫu website lĩnh vực ${n.ten}`}
                                    className="absolute inset-0 block focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#4fd8ff]"
                                >
                                    {n.anh && (
                                        <img
                                            src={n.anhLon ?? n.anh}
                                            onError={(e) => { if (n.anhLon && e.currentTarget.src !== n.anh) e.currentTarget.src = n.anh; }}
                                            alt=""
                                            loading="lazy"
                                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                                        />
                                    )}
                                    <TheTen mau={MAU_THE[n.mau] ?? MAU_DU_PHONG[i % MAU_DU_PHONG.length]} soMau={n.soMau} ten={n.ten} tren={bc.tren} />
                                </Link>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default KhamPhaLinhVuc;
