import { useContext } from "react";
import { CitiesContext } from "./CitiesContext";
function useCities() {
  const context = useContext(CitiesContext);
  if (context === undefined)
    throw new Error("cities contexts are used outside the provider");
  return context;
}
export { useCities };
