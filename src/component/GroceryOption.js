

import { GroceryGridCards } from "../utils/GroceryData"
import GroceryCard from "./GroceryCard"


export default function GroceryOption(){
    return(
        <>
        <div>
            <div>
                <h1 className="mt-20 text-3xl font-stretch-expanded font-bold ml-40" >Shop groceries on Instamart</h1>
            </div>
            
            <div className="w-[80%] container mx-auto flex flex-nowrap overflow-x-auto gap-5 mt-5 ">{
                GroceryGridCards.map((GroceryData)=><GroceryCard key={GroceryData?.id} GroceryData={GroceryData} ></GroceryCard>)
                }
                
            </div>

        </div>
        </>
    )
}