// HIỆU ỨNG TUNG GIẤY lúc hộp quà mở: giấy vụn + dải ruy băng xoăn bật tung từ giữa hộp ra mọi phía rồi chao nhẹ rơi xuống.
// Vẽ bằng canvas, không dùng thư viện. Máy bật "giảm chuyển động" thì bỏ qua.
//   const dung = tungGiay(canvas, [{ x, y, tre }], mangMau)   // x, y: tâm mỗi hộp trên màn hình (px); tre: giây; dung() để dừng
const ngauNhien = (a, b) => a + Math.random() * (b - a);

const taoManh = (goc, mauSac, rong) => {
    const ruyBang = Math.random() < 0.22;
    // Bung đủ mọi hướng, hơi nghiêng lên trên cho có lực bật; màn hình nhỏ thì bắn gần hơn
    const huong = ngauNhien(0, Math.PI * 2);
    const luc = ngauNhien(350, 1500) * Math.min(1, 0.55 + rong / 2800);
    return {
        ruyBang,
        x: goc.x + ngauNhien(-12, 12),
        y: goc.y + ngauNhien(-30, 30),
        vx: Math.cos(huong) * luc,
        vy: Math.sin(huong) * luc * 0.8 - 320,
        tre: goc.tre ?? 0,
        doi: ngauNhien(2.6, 4.2),
        mau: mauSac[Math.floor(Math.random() * mauSac.length)],
        dai: ruyBang ? ngauNhien(46, 84) : ngauNhien(8, 15),
        day: ruyBang ? ngauNhien(3, 5) : ngauNhien(5, 9),
        xoay: ngauNhien(0, 6.28),
        vXoay: ngauNhien(-5, 5) * (ruyBang ? 0.4 : 1),
        lat: ngauNhien(0, 6.28),
        vLat: ngauNhien(5, 12),
    };
};

const veManh = (c, m, t) => {
    c.save();
    c.globalAlpha = Math.min(1, (m.doi - t) / 0.7);
    c.translate(m.x, m.y);
    c.rotate(m.xoay);
    if (m.ruyBang) {
        c.strokeStyle = m.mau;
        c.lineWidth = m.day;
        c.lineCap = 'round';
        c.beginPath();
        for (let k = 0; k <= 24; k++) c.lineTo((k / 24 - 0.5) * m.dai, Math.sin(k * 0.62 + m.lat * 0.5) * 8);
        c.stroke();
    } else {
        // Giấy lật qua lật lại khi rơi
        c.scale(1, Math.cos(m.lat));
        c.fillStyle = m.mau;
        c.fillRect(-m.dai / 2, -m.day / 2, m.dai, m.day);
    }
    c.restore();
};

export const tungGiay = (canvas, cacGoc, mauSac) => {
    const c = canvas?.getContext('2d');
    if (!c || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
    const rong = window.innerWidth;
    const cao = window.innerHeight;
    const net = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = rong * net;
    canvas.height = cao * net;
    c.scale(net, net);
    const soManh = Math.round((rong < 640 ? 110 : 200) / cacGoc.length);
    let ds = cacGoc.flatMap((g) => Array.from({ length: soManh }, () => taoManh(g, mauSac, rong)));
    const batDau = performance.now();
    let truoc = batDau;
    let khung = 0;
    const ve = (luc) => {
        const dt = Math.min(0.04, Math.max(0, (luc - truoc) / 1000));
        const daQua = (luc - batDau) / 1000;
        truoc = luc;
        c.clearRect(0, 0, rong, cao);
        ds = ds.filter((m) => daQua - m.tre < m.doi && m.y < cao + 60);
        ds.forEach((m) => {
            const t = daQua - m.tre;
            if (t < 0) return;
            // Bật mạnh lúc đầu, bị không khí cản chậm lại rồi rơi từ từ
            const can = Math.exp(-2.3 * dt);
            m.vx *= can;
            m.vy = m.vy * can + 560 * dt;
            m.lat += m.vLat * dt;
            m.xoay += m.vXoay * dt;
            m.x += (m.vx + Math.sin(m.lat * 0.5) * 35) * dt;
            m.y += m.vy * dt;
            veManh(c, m, t);
        });
        if (ds.length) khung = requestAnimationFrame(ve);
    };
    khung = requestAnimationFrame(ve);
    return () => cancelAnimationFrame(khung);
};
