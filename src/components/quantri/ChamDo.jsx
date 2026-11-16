// Chấm đỏ nhấp nháy: có cập nhật mới chưa xem (dùng ở các trang quản trị)
function ChamDo({ className = '' }) {
    return (
        <span className={`relative inline-flex h-2.5 w-2.5 flex-none ${className}`} aria-label="Có cập nhật mới">
            <span className="absolute inset-0 animate-ping rounded-full bg-red-500 opacity-75" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-red-500" />
        </span>
    );
}

export default ChamDo;
