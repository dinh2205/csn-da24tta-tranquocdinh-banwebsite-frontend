import banhTraiTet from '../../assets/tet/banh-trai-tet.webp';

// TRANG TRÍ THÂN THẺ MẪU sự kiện Tết (nền xanh vỏ dưa hấu): dưa hấu, bánh chưng, bánh tét trước mâm tròn đỏ ở góc phải dưới (ảnh chủ web cung cấp).
// Đặt trong thân thẻ (relative, overflow-hidden), không chặn chuột; nội dung thẻ nằm trên (index.css .than-giang-sinh)
function TrangTriTheTet() {
    return (
        <span className="tt-gs pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <span className="hinh-tet">
                <img src={banhTraiTet} alt="" />
            </span>
        </span>
    );
}

export default TrangTriTheTet;
