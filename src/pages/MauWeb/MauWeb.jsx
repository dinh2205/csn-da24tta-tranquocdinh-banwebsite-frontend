import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import KhuLocMau from './KhuLocMau';
import useLocMau from './useLocMau';
import { docDanhSach, luuDanhSach, useLaQuayLai } from './nhoDanhSach';

function MauWeb() {
    const [searchParams] = useSearchParams();
    const { hash, search, key } = useLocation();
    const laQuayLai = useLaQuayLai();
    const khuLoc = useRef(null);
    const loc = useLocMau();

    const cuonToi = (khung) => {
        const caoMenu = document.getElementById('thanh-menu')?.offsetHeight || document.querySelector('header')?.offsetHeight || 0;
        window.scrollTo(0, khung.current.getBoundingClientRect().top + window.scrollY - caoMenu);
    };

    const cuonToiKetQua = () => setTimeout(() => {
        const thanh = document.querySelector('.thanh-ket-qua');
        if (!thanh) return;
        const caoMenu = document.getElementById('thanh-menu')?.offsetHeight || document.querySelector('header')?.offsetHeight || 0;
        window.scrollTo({ top: thanh.getBoundingClientRect().top + window.scrollY - caoMenu - 44, behavior: 'smooth' });
    }, 80);

    useEffect(() => {
        luuDanhSach({ search });
    }, [search]);

    useLayoutEffect(() => {
        return () => luuDanhSach({ viTri: window.scrollY });
    }, []);

    useEffect(() => {
        const daLuu = docDanhSach();
        if (laQuayLai && daLuu.viTri != null) {
            let lan = 0;
            let hen;
            const cuon = () => {
                window.scrollTo(0, daLuu.viTri);
                if (Math.abs(window.scrollY - daLuu.viTri) > 2 && ++lan < 30) hen = setTimeout(cuon, 50);
            };
            cuon();
            return () => clearTimeout(hen);
        }
        luuDanhSach({ viTri: null });
        if (!searchParams.get('tim') && !searchParams.get('loai') && !searchParams.get('uudai') && hash !== '#khu-loc') return;
        if (searchParams.get('tim') && !searchParams.get('uudai') && !searchParams.get('loai')) cuonToiKetQua();
        else cuonToi(khuLoc);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const khoaCu = useRef(key);
    useEffect(() => {
        if (key === khoaCu.current) return;
        khoaCu.current = key;
        if (searchParams.get('uudai') && !searchParams.get('tim')) cuonToi(khuLoc);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [key]);

    return (
        <div className="bg-[#ebedf4]">
            <div ref={khuLoc}>
                <KhuLocMau loc={loc} />
            </div>
        </div>
    );
}

export default MauWeb;
