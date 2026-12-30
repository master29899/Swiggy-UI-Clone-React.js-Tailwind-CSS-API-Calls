import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./component/Home";
import Restaurant from "./component/Restaurant"
import RestaurantMenu from "./component/RestaurantMenu";




function App(){
    return(
        <>
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home></Home>}></Route>
            <Route path="/restaurant" element={<Restaurant></Restaurant>}></Route>
            <Route path="/city/varanasi/:id" element={<RestaurantMenu></RestaurantMenu>}></Route>
        </Routes>
        </BrowserRouter>
        
        </>
    )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App></App>);