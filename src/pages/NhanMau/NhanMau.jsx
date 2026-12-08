import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { timMau } from '../../data/mauWeb';
import { layDonTheoMa } from '../../data/thanhToan';

// TRANG NHẬN MẪU (/nhan-mau/:ma): nút trong email xác nhận thanh toán dẫn tới đây. Không cần đăng nhập, mở ở máy nào cũng được
// (mã đơn ngẫu nhiên nên khó đoán). Hỏi máy chủ theo mã: đơn đã thanh toán mới hiện nút tải mã nguồn.
// Email trỏ về trang này thay vì link .zip trực tiếp, vì thư có link file nén dễ bị đưa vào Thư rác
const NUT = 'rounded-xl bg-[#1863ff] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0f52e0]';

function NhanMau() {
    const { ma } = useParams();
    const [lan, setLan] = useState(0); // bấm "Thử lại" thì hỏi lại
    const [kq, setKq] = useState(null); // null = đang tải
    useEffect(() => {
        let bo = false;
        setKq(null);
        layDonTheoMa([ma]).then((r) => !bo && setKq(r));
        return () => {
            bo = true;
        };
    }, [ma, lan]);

    const don = kq?.ok ? kq.don[0] : null;
    const daTra = don?.trangThai === 'da-thanh-toan';
    const mangLoi = kq && !kq.ok && kq.maLoi !== 400;

    return (
        <div className="bg-[#f5f7fb] px-4 py-12 sm:py-16">
            <div className="mx-auto min-h-[45vh] max-w-2xl" aria-live="polite">
                <h1 className="text-2xl font-extrabold text-[#0b1f4d] sm:text-3xl">{daTra ? 'Mẫu website của bạn' : 'Nhận mẫu website'}</h1>
                <p className="mt-1 text-slate-500">Đơn hàng #{ma}</p>

                {!kq ? (
                    <p className="mt-8 text-slate-500">Đang tải đơn hàng…</p>
                ) : daTra ? (
                    <>
                        <ul className="mt-6 divide-y divide-slate-100 rounded-2xl bg-white ring-1 ring-slate-200">
                            {don.items.map((it) => {
                                const mau = timMau(it.id);
                                return (
                                    <li key={it.id} className="flex flex-wrap items-center gap-4 p-4">
                                        {mau?.anh?.[0] && <img src={mau.anh[0]} alt="" className="h-16 w-24 flex-none rounded-lg object-cover object-top ring-1 ring-slate-200" />}
                                        <span className="min-w-40 flex-1 font-semibold text-slate-900">{mau?.ten ?? it.ten ?? it.id}</span>
                                        {mau?.nguonZip ? (
                                            <a href={mau.nguonZip} download={`${it.id}.zip`} className={NUT}>
                                                Tải mã nguồn
                                            </a>
                                        ) : (
                                            <Link to="/lien-he" className="text-sm font-semibold text-[#1863ff] hover:underline">
                                                Liên hệ để nhận file
                                            </Link>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                        <p className="mt-4 text-sm text-slate-500">Tải xong, bạn giải nén file rồi làm theo video hướng dẫn ở trang Hỗ trợ. Giữ lại email để tải lại khi cần.</p>
                    </>
                ) : (
                    <div className="mt-6 rounded-2xl bg-white p-6 ring-1 ring-slate-200">
                        <p className="text-slate-700">
                            {mangLoi
                                ? 'Chưa kết nối được máy chủ. Bạn kiểm tra mạng rồi thử lại nhé.'
                                : don?.trangThai === 'da-huy'
                                  ? 'Đơn hàng này đã bị hủy nên không tải được mẫu.'
                                  : don
                                    ? 'Đơn hàng chưa nhận được thanh toán. Nếu vừa chuyển khoản, bạn chờ khoảng 1 phút rồi thử lại.'
                                    : 'Không tìm thấy đơn hàng này. Bạn kiểm tra lại đường link trong email nhé.'}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-4">
                            {(mangLoi || don?.trangThai === 'cho-xac-nhan') && (
                                <button type="button" onClick={() => setLan(lan + 1)} className={NUT}>
                                    Thử lại
                                </button>
                            )}
                            <Link to="/lien-he" className="text-sm font-semibold text-[#1863ff] hover:underline">
                                Liên hệ hỗ trợ
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default NhanMau;
