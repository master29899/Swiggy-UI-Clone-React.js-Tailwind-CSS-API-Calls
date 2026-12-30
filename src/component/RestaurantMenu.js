import { useParams } from "react-router"
import { useState,useEffect } from "react";

export default function RestaurantMenu(){

    let {id}=useParams();
    console.log(id);

    const [RestData,setRestData]=useState(null)

    useEffect(()=>{
        
        async function fetchData() {
            try{
                const proxyServer="https://proxy.cors.dev/"
                const swiggyAPI_Rest=`https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=25.31500&lng=83.00580&restaurantId=${id}`
                const response = await fetch(proxyServer+swiggyAPI_Rest);
                
                const data= await response.json();
                console.log(data);
                console.log("data is fetch",data);
                setRestData(data);        
            }
            catch(error){
                console.log(error);
            }
            
        }
        fetchData();
    },[]);

    console.log(RestData,"Rest data");

    return(
        <>
        <h1>Hello the best coders...</h1>
        <h2>{id}</h2>
    

        </>
    )
}