import banhTraiTet from '../../assets/tet/banh-trai-tet.webp';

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
