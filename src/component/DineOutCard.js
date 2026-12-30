
export default function DineOutCard({RestData}){
    return(
        <div className="max-w-sm flex-none">
            
                <div className="relative">
                    <a target="_blank" href={RestData?.cta?.link}>
                    <img className="h-50 w-80 object-cover rounded-2xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+RestData?.info?.mediaFiles[0]?.url}></img>
                    <p className="absolute bottom-4 left-4 text-white text-xl font-bold font-sans z-10">{RestData?.info?.name}</p>
                    <p className="absolute bottom-4 right-4 text-white text-xl font-bold font-sans z-10">{RestData?.info?.rating?.value}</p>
                    <div className="absolute bottom-0 left-0 w-full h-12 bg-linear-to-t from-black via-black/60 to-transparent rounded-b-2xl"></div>
                    </a>
                </div>
            
            
        </div>
        
    )
}