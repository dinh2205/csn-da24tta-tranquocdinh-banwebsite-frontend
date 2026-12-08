import dauDe from '../../assets/tet/dau-de.svg';

// NHÃN TẾT góc phải ảnh thẻ mẫu: đầu dê nhô ra khỏi dải đỏ, bên cạnh là chữ "TẾT Đinh Mùi". Thẻ hẹp thì nhỏ lại cho khỏi đè nhãn % giảm
function NhanTet() {
    return (
        <span className="pointer-events-none absolute right-2 top-2 flex items-center text-[16px] drop-shadow-md @max-[18rem]:text-[13px]" role="img" aria-label="Tết Đinh Mùi">
            <img src={dauDe} alt="" className="relative z-10 h-[3.2em] w-[3.2em]" />
            <span className="-ml-[1.6em] flex flex-col items-center rounded-r-full bg-linear-to-b from-[#cf1b22] to-[#97090f] py-[0.22em] pl-[1.85em] pr-[0.85em] leading-none">
                <span className="text-[0.68em] font-extrabold tracking-[0.18em] text-white">TẾT</span>
                <span className="mt-[0.12em] whitespace-nowrap font-co-chu text-[1.08em] leading-[1.1] text-[#fff07a]">Đinh Mùi</span>
            </span>
        </span>
    );
}

export default NhanTet;
