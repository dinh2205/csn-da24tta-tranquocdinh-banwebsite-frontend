const HINH = {
    'Chỉnh sửa nội dung': (
        <>
            <rect x="6" y="5" width="28" height="38" rx="5" fill="#bfd7ff" />
            <rect x="11" y="11" width="18" height="11" rx="2.5" fill="#1863ff" />
            <path d="m13 20 4.5-5 3.5 3.5 2-2 4 3.500Z" fill="#fff" />
            <path d="M12.5 28h15M12.5 34h9" stroke="#5b8def" strokeWidth="3" strokeLinecap="round" />
            <path d="m24.5 39 1.5-6.5 12-12 5 5-12 12Z" fill="#ffb020" />
            <path d="m35.5 23 2.5-2.500a2.5 2.5 0 0 1 3.5 0l1.5 1.500a2.5 2.5 0 0 1 0 3.500L40.5 28Z" fill="#f4511e" />
            <path d="m24.5 39 1.5-6.5 5 5Z" fill="#0b1f4d" />
        </>
    ),
    'Thiết kế banner': (
        <>
            <rect x="3" y="9" width="42" height="30" rx="6" fill="#7cc4ff" />
            <circle cx="14" cy="18" r="4.5" fill="#ffd43b" />
            <path d="M3 33l11-10 9 8 8-9 14 13a6 6 0 0 1-6 4H9a6 6 0 0 1-6-6Z" fill="#16a34a" />
            <path d="M20 39 31 22l14 13a6 6 0 0 1-6 4Z" fill="#0f7a37" />
            <path d="M37 3l1.8 4.700L43.5 9.500l-4.7 1.800L37 16l-1.8-4.7-4.7-1.8 4.7-1.800Z" fill="#ff7a1a" />
        </>
    ),
    'Thiết kế logo': (
        <>
            <path d="m16 28-5 16 7-2.500L22 47l5-15ZM32 28l5 16-7-2.500L26 47l-5-15Z" fill="#e11d74" />
            <circle cx="24" cy="19" r="16.5" fill="#7c3aed" />
            <circle cx="24" cy="19" r="12" fill="#a78bfa" />
            <path d="m24 9.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9Z" fill="#ffd43b" />
        </>
    ),
    'Đăng ký tên miền & hosting': (
        <>
            <circle cx="22" cy="22" r="18" fill="#38bdf8" />
            <path d="M22 4c-6 4-9 10.5-9 18s3 14 9 18c6-4 9-10.5 9-18S28 8 22 4ZM4.5 22h35M7 13h30M7 31h30" fill="none" stroke="#fff" strokeWidth="2.4" />
            <path d="m26 24 18.5 7-7.5 3.500L33.5 42Z" fill="#ff5a1f" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" />
        </>
    ),
    'Thêm tính năng': (
        <>
            <path d="M9 5h22a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H18l-8 7v-7H9a6 6 0 0 1-6-6V11a6 6 0 0 1 6-6Z" fill="#22b455" />
            <path d="M11 13h18M11 19h11" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
            <path d="M23 21h17a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-1v6l-7-6h-9a5 5 0 0 1-5-5v-9a5 5 0 0 1 5-5Z" fill="#1863ff" stroke="#fff" strokeWidth="2" />
            <circle cx="25" cy="30.5" r="2" fill="#fff" />
            <circle cx="31.5" cy="30.5" r="2" fill="#fff" />
            <circle cx="38" cy="30.5" r="2" fill="#fff" />
        </>
    ),
    'Tối ưu SEO & tốc độ': (
        <>
            <path d="M29 29 43 43" stroke="#0b1f4d" strokeWidth="6.5" strokeLinecap="round" />
            <circle cx="20" cy="20" r="16.5" fill="#ff8a1f" />
            <circle cx="20" cy="20" r="12.5" fill="#fff" />
            <rect x="12" y="20" width="4" height="7" rx="1.3" fill="#38bdf8" />
            <rect x="18" y="16" width="4" height="11" rx="1.3" fill="#1863ff" />
            <rect x="24" y="12" width="4" height="15" rx="1.3" fill="#16a34a" />
        </>
    ),
};

function IconDichVu({ ten, className }) {
    return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
            {HINH[ten]}
        </svg>
    );
}

export default IconDichVu;
