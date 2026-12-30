
export default function GroceryCard({GroceryData}){
    return(
        <div className=" flex-none text-center font-bold">
        <a href={GroceryData?.action?.link}>
            <img className="h-45 w-36 object-cover " src={"https://media-assets.swiggy.com/swiggy/image/upload/"+GroceryData?.imageId}></img>

        </a>
        <h2>{GroceryData?.action?.text}</h2>
        
        </div>
    )
}