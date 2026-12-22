import { Link } from 'react-router-dom';
import { MAU_NUT } from '../../data/mauNut';

const LOI_ICH = ['Xem demo trước khi mua', 'Nhận mã nguồn ngay sau thanh toán', 'Hỗ trợ cài đặt 6 tháng'];

function ChuaCoDon() {
    return (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400 text-3xl text-white shadow-lg shadow-cyan-500/30" aria-hidden="true">
                🛍
            </div>
            <h2 className="mt-5 text-2xl font-extrabold text-slate-900">Bạn chưa có đơn hàng nào</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-500">
                Các mẫu website bạn mua sẽ hiện ở đây để xem trực tuyến và tải mã nguồn bất cứ lúc nào.
            </p>

            <ul className="mt-5 inline-flex flex-col gap-2 text-left text-sm font-medium text-slate-700">
                {LOI_ICH.map((l) => (
                    <li key={l} className="flex items-center gap-2">
                        <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-600">✓</span>
                        {l}
                    </li>
                ))}
            </ul>

            <div className="mt-7">
                <Link
                    to="/mau-website"
                    className={`inline-block rounded-xl ${MAU_NUT.nutChinh} px-5 py-3 text-sm font-bold shadow-md ${MAU_NUT.bongNutChinh} transition`}
                >
                    Khám phá mẫu website
                </Link>
            </div>
        </section>
    );
}

export default ChuaCoDon;
