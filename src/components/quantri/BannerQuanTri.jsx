// Tiêu đề đầu mỗi trang quản trị: cùng kiểu chữ "WEBSITE DESIGN" ở Tổng quan (in hoa, đậm, nghiêng).
// Nửa đầu tên trang màu xanh dương sáng, nửa sau màu vàng cam (2 màu của logo), vd "MẪU | WEBSITE", "YÊU CẦU | DỊCH VỤ".
// Nút thao tác của trang (nếu có) nằm cùng hàng bên phải.
function BannerQuanTri({ tieuDe, children }) {
    const tu = tieuDe.split(' ');
    const giua = Math.ceil(tu.length / 2);
    return (
        <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-3xl font-black uppercase italic tracking-tight sm:text-4xl">
                <span style={{ color: '#38b6ff' }}>{tu.slice(0, giua).join(' ')}</span>{' '}
                <span style={{ color: '#f7b733' }}>{tu.slice(giua).join(' ')}</span>
            </h1>
            {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
        </div>
    );
}

export default BannerQuanTri;
