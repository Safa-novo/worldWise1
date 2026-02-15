import { createContext, useState, useEffect } from "react";
import PropTypes from "prop-types";
const BASE_URL = "http://localhost:8000/cities";

const CitiesContext = createContext();
function CitiesProvider({ children }) {
  const [cities, setCities] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentCity, seCurrentCity] = useState({});
  //
  useEffect(function () {
    async function fetchCities() {
      try {
        setIsLoading(true);
        const res = await fetch(BASE_URL);
        const data = await res.json();
        setCities(data);
      } catch {
        alert("there an error ");
      } finally {
        setIsLoading(false);
      }
    }
    fetchCities();
  }, []);
  ///
  async function getCity(id) {
    try {
      setIsLoading(true);
      const res = await fetch(`{BASE_URL}/${id}`);
      const data = await res.json();
      seCurrentCity(data);
    } catch {
      alert("there an error ");
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <CitiesContext.Provider value={{ cities, isLoading, currentCity, getCity }}>
      {children}
    </CitiesContext.Provider>
  );
}
CitiesProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
export { CitiesProvider, CitiesContext };
