import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../redux/store";

const Dex = () => {
  const navigate = useNavigate();
  
  const allDigimons = useSelector((state: RootState) => state.digimon.favorites)

  return (
    <>
    <h1>Tus Capturados</h1>
    <button  onClick={() => navigate("/field")}>Ir a Field</button>
    {
        allDigimons.map((digimon) => (
          <div key={digimon.id}>
            <p>{digimon.id}</p>
            <h2>{digimon.name}</h2>
            <img src={digimon.image} />
          </div>
        ))
      }
    </>

);
};

export default Dex;
