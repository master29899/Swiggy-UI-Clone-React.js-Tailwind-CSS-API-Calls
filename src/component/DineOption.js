
import { dineoutRestaurants } from "../utils/DineData"
import DineOutCard from "./DineOutCard"

export default function DineOption(){
    return(
        <div className="w-[80%] mx-auto mt-10  mb-20">
            <p className="mt-20 text-3xl font-stretch-expanded font-bold ">Discover best restaurants on Dineout</p>
            <div className="flex flex-nowrap overflow-x-auto mt-5 gap-4">
                {
                dineoutRestaurants.map((RestData)=><DineOutCard key={RestData?.info?.id} RestData={RestData}></DineOutCard>)
                }
            </div>
        </div>
    )

} 