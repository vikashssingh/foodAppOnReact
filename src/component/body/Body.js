import { useEffect, useState } from 'react';
import RestaurantCard from '../restaurantCard/RestaurantCard';
import './Body.css'
import Shimmer from '../shimmer/Shimmer';
const Body = () => {
    const [listOfRestaurant, setListOfRestaurant] = useState([])
    useEffect(() => {
        fetchData();
    }, []);
    const fetchData = async () => {
        const data = await fetch(
            "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.9763637&lng=77.7313137&collection=83631&tags=layout_CCS_Pizza&sortBy=&filters=&type=rcv2&offset=0&page_type=null"
        )
        const json = await data.json();
        const restaurants = [];
        for (const item of json?.data?.cards || []) {
            const infos = item?.card?.card?.info;
            if (infos) {
                restaurants.push(infos)
            }
        }
        console.log("vvvvvvvvv", restaurants)
        setListOfRestaurant(restaurants)

    }

    return listOfRestaurant.length===0 ? <Shimmer/> :(
        <div className="body">
            <div className="filter">
                <button className="filter-btn" onClick={() => {

                }}>Top rated Restaurants</button>
            </div>
            <div className="body-container">
                {listOfRestaurant.map((restaurant) => (
                    <RestaurantCard key={restaurant.id}
                        resData={restaurant} />
                ))}


            </div>

        </div>
    )
}
export default Body;