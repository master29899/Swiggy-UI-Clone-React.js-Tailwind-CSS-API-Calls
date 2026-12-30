import Header from "./Header"
import FoodOption from "./FoodOption"
import DineOption from "./DineOption"
import GroceryOption from "./GroceryOption"


export default function Home(){
    return(
        <>
        <Header></Header>
        <FoodOption></FoodOption>
        <GroceryOption></GroceryOption>
        <DineOption></DineOption>
        </>
    )
}