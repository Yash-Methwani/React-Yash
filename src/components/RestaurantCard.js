import { CDN_URL } from "../utils/constants";

const RestaurantCard = (props) => {
  const { resData } = props;
  const {name , cuisines , avgRating , deliveryTime , costForTwo , cloudinaryImageId} = resData?.data;
   
    return (
        <div className="res-card">
            <img 
                className="res-logo"
                alt="res-logo"
                src={CDN_URL+cloudinaryImageId}
            />
            <h3>{name} </h3>
            <p>{cuisines.join(' , ')}</p>
            <h4>{avgRating} Star</h4>
            <h4>₹{costForTwo / 100} FOR TWO</h4>
            <h4>{deliveryTime} minutes</h4>
        </div>
    )
}

export default RestaurantCard;