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
