import { ImageGridCards } from "../utils/FoodData"
import FoodCard from "./FoodCard"


export default function FoodOption(){
    return(
        <>
            <div>
                <h1 className="mt-20 text-3xl font-stretch-expanded font-bold ml-40">Order our best food options</h1>
            </div>
            
            <div className="w-[80%] container mx-auto flex flex-nowrap overflow-x-auto gap-5 mt-5"  >
                {
                
                 ImageGridCards.map((foodData)=><FoodCard key={foodData?.id} foodData={foodData}></FoodCard>)
                }
               
            </div>
        </>
        
    )
}