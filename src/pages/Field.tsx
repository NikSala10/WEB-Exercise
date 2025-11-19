import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import useDigimon from "../hook/useDigimonFetch";
import { addFavorites, setDigimon, type Digimon } from "../redux/slices/digimonSlice";
import type { RootState } from "../redux/store";

const Field = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {loading, digimons} = useDigimon()
  dispatch(setDigimon(digimons));
  
  const allDigimons = useSelector((state: RootState) => state.digimon.digimons)
  
  const handleCapturar = (digimon: Digimon) => {
    dispatch(addFavorites(digimon));
  }

  return (
    <>
      {loading && <p>Loading....</p>}
      <h1>Bienvenido </h1>
      <button  onClick={() => navigate("/dex")}>Ir a favoritos</button>
      {
        allDigimons.map((digimon: Digimon) => (
          <div key={digimon.id}>
            <p>{digimon.id}</p>
            <h2>{digimon.name}</h2>
            <img src={digimon.image} />
            <button onClick={() => handleCapturar(digimon)}>Capturar</button>
          </div>
        ))
      }
  
    </>
  );
};

export default Field;
