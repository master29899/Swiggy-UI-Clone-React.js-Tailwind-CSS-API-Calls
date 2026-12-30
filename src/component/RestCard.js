
import { Link } from "react-router"

export default function RestCard({restInfo}){
    return(
        <Link to={"/city/varanasi/"+restInfo?.info?.id}>
        
        <div className="max-w-70 mb-2 tansition duration-150 ease-in-out hover:scale-95">
             <img className="w-70 h-45 object-cover rounded-xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+restInfo?.info?.cloudinaryImageId}></img>
             <div className="w-[95%] mx-auto">
                <div className="font-bold text-xl ">{restInfo?.info?.name}</div>
                <div className="text-lg flex items-center gap-2 font-semibold ">
                    <svg className="mt-1"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
>
                    {/* Green Circle */}
                    <circle cx="12" cy="12" r="12" fill="#16A34A" />

                    {/* White Star */}
                    <path
                    d="M12 4L14.47 9.03L20 9.83L16 13.75L16.94 19.27L12 16.67L7.06 19.27L8 13.75L4 9.83L9.53 9.03L12 4Z"
                    fill="white"
                                />
                    </svg>
                    <span>{restInfo?.info?.avgRating}</span>
                    <span>{restInfo?.info?.sla?.slaString}</span>
                </div>

                <div className="text-grey-600 truncate ">{restInfo?.info?.cuisines.join(" ")}</div>
                
             </div>
             
        </div>
        </Link>
           
    )
}