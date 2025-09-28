import { useState } from "react";
import { REST_LIST } from "../utils/mockData";
import { RestaurantCard } from "./RestaurantCard";

export const Body = () => {
  const [filteredRestaurats, setListofRest] = useState(REST_LIST);
  return (
    <div>
      <button
        className="filterBtn"
        onClick={() => {
          const topRated = filteredRestaurats.filter(
            (res) => res.info.avgRating >= 4.3
          );
          setListofRest(topRated);
        }}
      >
        Filter Top Rated
      </button>
      <button
        className="filterBtn"
        onClick={() => {
          setListofRest(REST_LIST);
        }}
      >
        Show All
      </button>

      <div className="resContainer">
        {filteredRestaurats.map((restaurant) => {
          return (
            <RestaurantCard
              key={restaurant.info.id}
              restData={restaurant.info}
            />
          );
        })}
      </div>
    </div>
  );
};
