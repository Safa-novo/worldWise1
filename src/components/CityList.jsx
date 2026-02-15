import styles from "./CityList.module.css";
//import PropTypes from "prop-types";
import CityItem from "./CityItem";
import Spinner from "./Spinner";
import Message from "./Message";
import { useCities } from "../context/useCities";

//
function CityList() {
  const { cities, isLoading } = useCities();
  //
  if (isLoading) return <Spinner />;
  if (!cities.length) return <Message message="addyoud gdfx sfftth" />;
  return (
    <div>
      <ul className={styles.cityList}>
        {cities.map((city) => (
          <CityItem city={city} key={city.id} />
        ))}
      </ul>
    </div>
  );
}

export default CityList;
