import { Link } from "react-router"

export default function Header(){
    return(
        <header className="bg-[#ff5200] font-serif">
            <div className="flex justify-between py-8 container mx-auto max-w-[90%]">
                <img className="w-50 h-15" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"></img>
                <div className="font-serif text-white text-base font-bold flex gap-10 items-center" >
                    <a target="_blank" href="https://www.swiggy.com/corporate/">Swiggy Corporate</a>
                    <a target="_blank" href="https://partner.swiggy.com/food/login">Partner with us</a>
                    <a className="border border-white py-3 px-4 rounded-2xl" target="_blank" href="">Get the App</a>
                    <a className="border border-black bg-black py-3 px-4 rounded-2xl" target="_blank" href="">Sign in</a>

                </div>
            </div>


            <div className="pt-16 pb-8 relative">
                <img className="h-120 w-62 absolute top-0 left-0"  src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"></img>
                <img className="h-120 w-62 absolute top-0 right-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"></img>
                <div className="max-w-[60%] text-white  text-center font-bold text-5xl container mx-auto">
                    Order food & groceries. Discover best restaurants. Swiggy it!
                </div>

                <div className="max-w-[50%] container mx-auto flex gap-5 items-center z mt-5 justify-between ">
                    <input className="w-[40%] bg-white text-grey-600 rounded-2xl text-base px-2 py-3 " placeholder="Varanasi,India"></input>
                    <input className="w-[60%] bg-white text-grey-600 rounded-2xl text-base px-2 py-3 " placeholder="Search for restaurant, item or more"></input>
                </div>

            </div>


            <div className="max-w-[80%] container mx-auto flex">
                <Link to="/restaurant">
                     <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"></img>
                
                </Link>
                   

                <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1">
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"></img>
                </a>

                <a href="https://www.swiggy.com/dineout">
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"></img>
                </a>

            </div>
        </header>
    )
}