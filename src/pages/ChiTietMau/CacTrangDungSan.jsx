// CÔNG NGHỆ & CÔNG CỤ (cột phải trang chi tiết, đứng yên khi cuộn nên nằm cạnh phần đánh giá).
// Bố cục kiểu poster: nền xanh nhạt, tiêu đề nghiêng đậm có vạch tốc độ, dải sáng uốn cong, logo công nghệ to nổi so le ở giữa,
// 3 ô xanh có nút mũi tên tròn ở đáy. Logo màu gốc từ bộ Devicon (giấy phép MIT), chỉ để giới thiệu công nghệ mẫu dùng
import icReact from '../../assets/cong-nghe/dv-react.svg';
import icVite from '../../assets/cong-nghe/dv-vitejs.svg';
import icTailwind from '../../assets/cong-nghe/dv-tailwindcss.svg';
import icTs from '../../assets/cong-nghe/dv-typescript.svg';
import icJs from '../../assets/cong-nghe/dv-javascript.svg';
import icRouter from '../../assets/cong-nghe/dv-reactrouter.svg';
import icNode from '../../assets/cong-nghe/dv-nodejs.svg';
import icVscode from '../../assets/cong-nghe/dv-vscode.svg';
import icGit from '../../assets/cong-nghe/dv-git.svg';

// Logo nổi: vị trí, cỡ (%), độ nghiêng; logo chính to ở giữa
const LOGO = [
    { ten: 'React', anh: icReact, vi: 'left-[30%] top-[30%] w-[40%] -rotate-6 z-20', chinh: true },
    { ten: 'Tailwind CSS', anh: icTailwind, vi: 'left-[4%] top-[10%] w-[30%] rotate-[-10deg] z-10' },
    { ten: 'Vite', anh: icVite, vi: 'right-[6%] top-[4%] w-[24%] rotate-12 z-10' },
    { ten: 'TypeScript', anh: icTs, vi: 'right-[4%] top-[42%] w-[22%] rotate-6 z-10' },
    { ten: 'JavaScript', anh: icJs, vi: 'left-[6%] top-[58%] w-[20%] -rotate-12 z-10' },
    { ten: 'VS Code', anh: icVscode, vi: 'left-[30%] top-[74%] w-[18%] rotate-6 z-10' },
    { ten: 'Node.js', anh: icNode, vi: 'right-[26%] top-[76%] w-[17%] -rotate-6 z-10' },
    { ten: 'Git', anh: icGit, vi: 'left-[40%] top-[4%] w-[14%] rotate-12 z-10' },
    { ten: 'React Router', anh: icRouter, vi: 'right-[2%] top-[74%] w-[16%] rotate-3 z-10' },
];

const O_DAY = [
    { tren: 'React + Vite', duoi: 'Siêu nhanh' },
    { tren: 'Tailwind', duoi: 'Dễ chỉnh', giua: true },
    { tren: 'Mã nguồn', duoi: '100%' },
];

function VachToc({ className }) {
    return (
        <span aria-hidden="true" className={`flex flex-col gap-1 ${className}`}>
            <span className="h-1.5 w-7 -skew-x-[30deg] bg-[#1863ff]" />
            <span className="ml-2 h-1.5 w-5 -skew-x-[30deg] bg-[#1863ff]" />
            <span className="h-1.5 w-7 -skew-x-[30deg] bg-[#1863ff]" />
        </span>
    );
}

function CacTrangDungSan() {
    return (
        <section className="relative overflow-hidden rounded-2xl bg-linear-to-b from-[#dbeafe] via-[#e8f1ff] to-[#f5f9ff] p-4 pb-7 ring-1 ring-[#cfe0ff] lg:sticky lg:top-24">
            {/* Tiêu đề nghiêng đậm + vạch tốc độ */}
            <div className="relative px-2 pt-2 text-center">
                <div className="flex items-center justify-center gap-2">
                    <VachToc />
                    <h2 className="-skew-x-12 text-[2rem] font-black uppercase italic leading-none tracking-tight text-[#1453e6] sm:text-[2.3rem]">
                        Công nghệ <span className="text-[1.2rem] align-top sm:text-[1.35rem]">hiện đại</span>
                    </h2>
                </div>
                <p className="mt-1 -skew-x-12 text-xl font-black uppercase italic tracking-tight text-[#1863ff]">Website Design Tech</p>
                <span aria-hidden="true" className="absolute right-3 top-[3.3rem] h-2 w-16 bg-[repeating-linear-gradient(90deg,#1863ff_0_6px,transparent_6px_10px)] opacity-60" />
            </div>

            {/* Khu logo nổi trên dải sáng uốn cong */}
            <div className="relative mt-3 aspect-[10/9]">
                <svg viewBox="0 0 400 360" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
                    <defs>
                        <linearGradient id="dai-sang" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0" stopColor="#93c5fd" stopOpacity="0" />
                            <stop offset="0.5" stopColor="#60a5fa" stopOpacity="0.8" />
                            <stop offset="1" stopColor="#ffffff" stopOpacity="0.9" />
                        </linearGradient>
                    </defs>
                    <path d="M-20 300C90 180 240 120 420 170" fill="none" stroke="url(#dai-sang)" strokeWidth="38" strokeLinecap="round" opacity="0.55" />
                    <path d="M-20 320C110 210 250 160 420 200" fill="none" stroke="#fff" strokeWidth="6" opacity="0.9" />
                    <path d="M-20 270C100 160 230 110 420 140" fill="none" stroke="#bfdbfe" strokeWidth="4" opacity="0.9" />
                    {/* Mũi tên chevron */}
                    <path d="M300 250l14 14-14 14M318 250l14 14-14 14M336 250l14 14-14 14" fill="none" stroke="#3b82f6" strokeWidth="6" opacity="0.5" />
                </svg>
                {LOGO.map((l) => (
                    <figure key={l.ten} title={l.ten} className={`absolute aspect-square ${l.vi}`}>
                        <span className={`flex h-full w-full items-center justify-center rounded-[28%] bg-white/90 ring-1 ring-white ${l.chinh ? 'p-[16%]' : 'p-[20%]'}`}>
                            <img src={l.anh} alt={l.ten} className="h-full w-full object-contain" />
                        </span>
                    </figure>
                ))}
            </div>

            {/* 3 ô xanh có nút mũi tên tròn */}
            <div className="relative mt-2 grid grid-cols-3 gap-2">
                {O_DAY.map((o) => (
                    <div
                        key={o.tren}
                        className={`relative flex flex-col items-center justify-center rounded-lg bg-linear-to-b from-[#2563eb] to-[#1d4ed8] px-1 pb-5 pt-2.5 text-center text-white ring-2 ring-[#93c5fd]/70 ${o.giua ? '-mt-2' : ''}`}
                    >
                        <span className="text-[11px] font-bold uppercase leading-tight">{o.tren}</span>
                        <span className="text-base font-black uppercase leading-tight text-[#7ee8ff]">{o.duoi}</span>
                        <span aria-hidden="true" className="absolute -bottom-3 left-1/2 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full bg-white text-[#1863ff] ring-2 ring-[#1d4ed8]">
                            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m9 6 6 6-6 6" />
                            </svg>
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default CacTrangDungSan;
