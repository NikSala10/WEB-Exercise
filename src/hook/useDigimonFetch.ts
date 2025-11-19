import { useState, useEffect } from "react";

const useDigimon = () => {
    const [digimons, setDigimons] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    //Option 1
    useEffect(() => {
    const getDigimons = async () => {
      try {
        const datos = await fetch('https://digi-api.com/api/v1/digimon?pageSize=25').then((res) => res.json());
        setDigimons(datos.content);
      } catch {
        setError( 'Error fetching digimons' );
      } finally {
        setLoading(false);
      }
    }
    getDigimons();
  },[])

  return { digimons, error, loading }
}

export default useDigimon;