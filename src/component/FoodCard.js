
export default function FoodCard({foodData}){
    return(
        <>  
            <div className="flex-none">
                <a href={foodData?.action?.link}>
                <img className="h-45 w-36 object-cover " src={"https://media-assets.swiggy.com/swiggy/image/upload/"+foodData?.imageId}></img>
                </a>
            </div>
            
        </>
    )
}