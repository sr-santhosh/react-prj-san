import { CDN_URL } from "../utils/constants";

export const RestaurantCard = (props) => {
  const { restData } = props;

  const { name, cloudinaryImageId, avgRating, sla, costForTwo, cuisines } =
    restData;

  return (
    <div className="resCard">
      <h2>{name}</h2>
      <img className="res-logo" src={CDN_URL + cloudinaryImageId}></img>
      <h3>{cuisines.join(", ")}</h3>
      <h4>Rating: {avgRating}</h4>
      <h4>Delivery in {sla.slaString}</h4>
      <h4>{costForTwo}</h4>
    </div>
  );
};
