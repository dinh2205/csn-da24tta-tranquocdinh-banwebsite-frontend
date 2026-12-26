import { useEffect } from 'react';

function TamDungHieuUng() {
  useEffect(() => {
    const daXem = new WeakSet();
    const mat = new IntersectionObserver(
      (ds) => ds.forEach((d) => d.target.toggleAttribute('data-ngoai', !d.isIntersecting)),
      { rootMargin: '120px 0px' },
    );
    const quet = () =>
      document.querySelectorAll('section, footer, [data-theo-doi]').forEach((o) => {
        if (daXem.has(o)) return;
        daXem.add(o);
        mat.observe(o);
      });
    let hen;
    const canh = new MutationObserver(() => {
      clearTimeout(hen);
      hen = setTimeout(quet, 200);
    });
    quet();
    canh.observe(document.body, { childList: true, subtree: true });
    return () => {
      clearTimeout(hen);
      canh.disconnect();
      mat.disconnect();
    };
  }, []);

  return null;
}

export default TamDungHieuUng;
