import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { cauHoi, nhomCauHoi } from '../../data/hoTro';
import TieuDeHoTro from './TieuDeHoTro';

// 4. CÂU HỎI THƯỜNG GẶP: lọc theo nhóm, bấm câu hỏi để mở / đóng câu trả lời.
// Link có #id câu hỏi (vd từ footer: /ho-tro#hoi-hoan-tien) thì mở sẵn câu đó (CuonTrang cuộn tới)
function CauHoiThuongGap() {
    const [nhom, setNhom] = useState('');
    const { hash } = useLocation();
    const [dangMo, setDangMo] = useState(cauHoi[0].hoi);
    // Đổi #hash (bấm link footer khi đang ở trang này) thì mở câu tương ứng, về nhóm Tất cả để chắc chắn thấy
    const [hashCu, setHashCu] = useState('');
    if (hash !== hashCu) {
        setHashCu(hash);
        const cauLink = cauHoi.find((c) => `#${c.id}` === hash);
        if (cauLink) {
            setDangMo(cauLink.hoi);
            setNhom('');
        }
    }

    const dsHien = cauHoi.filter((c) => !nhom || c.nhom === nhom);

    return (
        <section id="cau-hoi" className="mt-16 scroll-mt-menu-ho sm:mt-20">
            <TieuDeHoTro
                giua
                icon="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                nhan="Giải đáp"
                truoc="Câu hỏi"
                nhanManh="thường gặp"
                moTa="Chưa thấy câu trả lời? Bấm nút chat ở góc dưới để hỏi trực tiếp."
            />

            {/* Nhóm câu hỏi */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
                {[{ id: '', ten: 'Tất cả' }, ...nhomCauHoi].map((n) => (
                    <button
                        key={n.id || 'tat-ca'}
                        type="button"
                        onClick={() => setNhom(n.id)}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                            nhom === n.id ? 'bg-[#1863ff] text-white shadow-md shadow-blue-600/25' : 'bg-white text-[#0b1f4d] ring-1 ring-slate-200 hover:text-[#1863ff] hover:ring-[#1863ff]/40'
                        }`}
                    >
                        {n.ten}
                    </button>
                ))}
            </div>

            <div className="mx-auto mt-6 max-w-3xl space-y-3">
                {dsHien.map((c) => {
                    const mo = dangMo === c.hoi;
                    return (
                        <div key={c.hoi} id={c.id} className={`scroll-mt-menu-ho overflow-hidden rounded-2xl bg-white transition ${mo ? 'shadow-md ring-2 ring-[#1863ff]/60' : 'shadow-sm ring-1 ring-slate-200'}`}>
                            <button
                                type="button"
                                onClick={() => setDangMo(mo ? '' : c.hoi)}
                                aria-expanded={mo}
                                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-[#0b1f4d] hover:text-[#1863ff]"
                            >
                                {c.hoi}
                                <span className={`flex h-7 w-7 flex-none items-center justify-center rounded-full text-lg leading-none transition ${mo ? 'rotate-45 bg-[#1863ff] text-white' : 'bg-[#0b1f4d]/5 text-[#0b1f4d]'}`} aria-hidden="true">
                                    +
                                </span>
                            </button>
                            {mo && <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{c.dap}</p>}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default CauHoiThuongGap;
