import './RestaurantCard.css'
const RestaurantCard = ({ resData }) => {
    const {
        cloudinaryImageId,
        name,
        avgRating,
        cuisine,
        costForTwo,
        sla,
        totalRatingsString,

    } = resData;
    return (
        <div className="resto-card">
            <img
                className="resto-logo"
                alt="restaurant-logo"
                src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" +
                    cloudinaryImageId} />
            <div className="resto-name">
                <h3>{name}</h3>
                <p>{cuisine?.join(", ")}</p>
                <p>{avgRating}</p>
                <p>{costForTwo}</p>
                <p>{sla?.deliveryTime} min</p>
                <p>{totalRatingsString}</p>
            </div>


        </div>
    )
}
export default RestaurantCard;

