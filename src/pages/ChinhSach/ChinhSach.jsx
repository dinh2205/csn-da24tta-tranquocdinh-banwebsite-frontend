import { Link, Navigate, NavLink, useParams } from 'react-router-dom';
import { chinhSach, EMAIL, HOTLINE, NGAY_CAP_NHAT } from '../../data/noidung/chinhSach';

function Icon({ d, className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 24 24" className={`flex-none ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={d} />
        </svg>
    );
}

const DAU_DONG = {
    duoc: { d: 'M5 12.5 10 17l9-10', mau: 'bg-emerald-100 text-emerald-600' },
    cam: { d: 'M7 7l10 10M17 7 7 17', mau: 'bg-red-100 text-red-600' },
    thuong: { d: 'M9 6l6 6-6 6', mau: 'bg-blue-100 text-[#1863ff]' },
};

function Muc({ muc, so }) {
    const dau = DAU_DONG[muc.kieu] || DAU_DONG.thuong;
    return (
        <section id={`muc-${so}`} className="scroll-mt-menu-ho border-t border-slate-100 pt-8 first:border-t-0 first:pt-0">
            <h2 className="flex items-center gap-3 text-xl font-extrabold text-[#0b1f4d] sm:text-2xl">
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-[#0b1f4d] text-base text-[#f7b733]">{so}</span>
                {muc.tieuDe}
            </h2>
            <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-slate-600 sm:pl-12">
                {muc.doan?.map((p) => (
                    <p key={p}>{p}</p>
                ))}
                {muc.ds && (
                    <ul className="space-y-2.5">
                        {muc.ds.map((dong) => (
                            <li key={dong} className="flex gap-3">
                                <span className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full ${dau.mau}`}>
                                    <Icon d={dau.d} className="h-3 w-3" />
                                </span>
                                <span>{dong}</span>
                            </li>
                        ))}
                    </ul>
                )}
                {muc.buoc && (
                    <ol className="space-y-3">
                        {muc.buoc.map((b, i) => (
                            <li key={b} className="flex gap-3 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-100">
                                <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#1863ff] text-sm font-bold text-white">{i + 1}</span>
                                <span className="pt-0.5">{b}</span>
                            </li>
                        ))}
                    </ol>
                )}
                {muc.ghiChu && <p className="rounded-2xl bg-[#fff8e6] px-4 py-3 text-[#7a5200] ring-1 ring-[#f7b733]/40">{muc.ghiChu}</p>}
                {muc.xem && (
                    <Link to={muc.xem.to} className="inline-flex items-center gap-1.5 font-semibold text-[#1863ff] hover:underline">
                        Xem {muc.xem.ten}
                        <Icon d="M5 12h14M13 6l6 6-6 6" className="h-4 w-4" />
                    </Link>
                )}
            </div>
        </section>
    );
}

function ChinhSach() {
    const { loai } = useParams();
    const trang = chinhSach.find((c) => c.id === loai);
    if (!trang) return <Navigate to="/chinh-sach/dieu-khoan" replace />;

    return (
        <div className="bg-[#f5f8ff]">
            <section className="relative overflow-hidden bg-linear-to-br from-[#08245e] via-[#0b2f78] to-[#1546c4] px-trang pb-14 pt-10 text-white sm:pb-16 sm:pt-12">
                <div
                    className="pointer-events-none absolute inset-0 opacity-[0.07]"
                    style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '28px 28px' }}
                    aria-hidden="true"
                />
                <div className="relative mx-auto max-w-trang">
                    <nav aria-label="Đường dẫn" className="flex flex-wrap items-center gap-1.5 text-sm text-blue-200">
                        <Link to="/" className="hover:text-white">Trang chủ</Link>
                        <span aria-hidden="true">›</span>
                        <span>Chính sách</span>
                        <span aria-hidden="true">›</span>
                        <span className="font-semibold text-white">{trang.ten}</span>
                    </nav>
                    <div className="mt-6 flex items-start gap-4 sm:items-center sm:gap-5">
                        <span className="flex h-14 w-14 flex-none items-center justify-center rounded-2xl bg-[#f7b733] text-[#08245e] shadow-lg shadow-black/20 sm:h-16 sm:w-16">
                            <Icon d={trang.icon} className="h-7 w-7 sm:h-8 sm:w-8" />
                        </span>
                        <div>
                            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{trang.ten}</h1>
                            <p className="mt-2 max-w-2xl text-blue-100">{trang.moTa}</p>
                        </div>
                    </div>
                    <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-blue-100 ring-1 ring-white/15">
                        <Icon d="M8 3v3M16 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" className="h-4 w-4" />
                        Cập nhật lần cuối: {NGAY_CAP_NHAT}
                    </p>
                </div>
            </section>

            <div className="mx-auto grid max-w-trang items-start gap-6 px-trang py-10 sm:py-12 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-8">
                <aside className="space-y-4 lg:sticky lg:top-[calc(var(--cao-menu)+1.5rem)]">
                    <nav aria-label="Các chính sách" className="grid grid-cols-2 gap-1.5 rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200 lg:grid-cols-1">
                        {chinhSach.map((c) => (
                            <NavLink
                                key={c.id}
                                to={`/chinh-sach/${c.id}`}
                                className={({ isActive }) =>
                                    `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                                        isActive ? 'bg-[#1863ff] text-white shadow-md shadow-blue-600/25' : 'text-[#0b1f4d] hover:bg-slate-100'
                                    }`
                                }
                            >
                                <Icon d={c.icon} className="h-[18px] w-[18px]" />
                                {c.ten}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="hidden rounded-2xl bg-[#08245e] p-5 text-sm text-blue-100 lg:block">
                        <p className="font-bold text-white">Cần giải đáp thêm?</p>
                        <p className="mt-1">Đội ngũ hỗ trợ từ 8:00 đến 22:00 mỗi ngày.</p>
                        <a href={`tel:${HOTLINE.replaceAll(' ', '')}`} className="mt-4 flex items-center gap-2 font-semibold text-white hover:text-[#4fd8ff]">
                            <Icon d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" className="h-4 w-4 text-[#4fd8ff]" />
                            {HOTLINE}
                        </a>
                        <a href={`mailto:${EMAIL}`} className="mt-2 flex items-center gap-2 break-all hover:text-[#4fd8ff]">
                            <Icon d="M4 6h16v12H4zM4 7l8 6 8-6" className="h-4 w-4 text-[#4fd8ff]" />
                            {EMAIL}
                        </a>
                    </div>
                </aside>

                <article className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-10">
                    <nav aria-label="Mục lục" className="mb-8 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-100 sm:p-5">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Nội dung</p>
                        <ol className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
                            {trang.muc.map((m, i) => (
                                <li key={m.tieuDe}>
                                    <a href={`#muc-${i + 1}`} className="text-[#0b1f4d] hover:text-[#1863ff]">
                                        <span className="mr-1.5 font-bold text-[#1863ff]">{i + 1}.</span>
                                        {m.tieuDe}
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </nav>

                    <div className="space-y-8">
                        {trang.muc.map((m, i) => (
                            <Muc key={m.tieuDe} muc={m} so={i + 1} />
                        ))}
                    </div>

                    <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-linear-to-r from-[#eaf1ff] to-[#f5f8ff] p-5 ring-1 ring-blue-100 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                        <div>
                            <p className="font-bold text-[#0b1f4d]">Còn điều gì chưa rõ?</p>
                            <p className="mt-0.5 text-sm text-slate-600">Xem câu hỏi thường gặp hoặc nhắn trực tiếp cho chúng tôi.</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Link to="/ho-tro#cau-hoi" className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#0b1f4d] ring-1 ring-slate-200 transition hover:text-[#1863ff] hover:ring-[#1863ff]/40">
                                Câu hỏi thường gặp
                            </Link>
                            <Link to="/lien-he" className="rounded-xl bg-[#1863ff] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700">
                                Liên hệ hỗ trợ
                            </Link>
                        </div>
                    </div>
                </article>
            </div>
        </div>
    );
}

export default ChinhSach;
