import RestaurantCard from "./RestaurantCard";
// import resList from "../utils/mockData";
import { useEffect, useState } from "react";
import Shimmer from "./shimmer";


const Body = () => {

    const [listOfRestaurants, setListOfRestaurants] = useState([]);
    const [filteredRestaurants, setFilteredRestaurants] = useState([]);

    const [searchText , setSearchText] = useState("");

    useEffect(()=>{
       fetchData();
    } , [])

    const fetchData = async () =>{
      const data = await fetch('https://proxy.corsfix.com/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9352403&lng=77.624532&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING#');
      
      const json = await data.json();

      console.log(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);

      setListOfRestaurants(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
      setFilteredRestaurants(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
    }


    // if(listOfRestaurants.length === 0){
    //     return <Shimmer />
    // }

    return listOfRestaurants.length === 0 ? (
      <Shimmer />
    ) : (
        <div className="body">

      
     <div className="filter">
       <div className="search-container">
            <input type="text" className="search-input" placeholder="Search for restaurants" 
              value={searchText} 
              onChange={(e)=>{
                setSearchText(e.target.value);
              }}
            />
            <button className="search-btn" 
            onClick={()=>{



                const filterRestaurant = listOfRestaurants.filter((res)=>
                    res.info.name.toLowerCase().includes(searchText.toLowerCase())
                );
               setFilteredRestaurants(filterRestaurant);
                // console.log(filterRestaurant);
                // console.log(searchText);

        

            }}
            >Search</button>
            

       </div>

        

        <button
          className="filter-btn"
          onClick={() => {
            // * Filter logic
            const filteredList = listOfRestaurants.filter(
              (res) => res.info.avgRating > 4
            );

            setListOfRestaurants(filteredList);
            console.log(filteredList);
          }}
        >
          Top Rated Restaurants
        </button>
      </div>
           <div className="res-container">
        {

            filteredRestaurants.map((restaurant) => {
                return <RestaurantCard key={restaurant.info.id} resData={restaurant} />; 
            })

        }
           </div>
        </div>
    )
}

export default Body;