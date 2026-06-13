import heroImage from "../../../../assets/images/home/hero_image.jpg"
import { StarIconS } from "@/assets/icons";
import { StarIconL } from "@/assets/icons";
import { NavLink } from "react-router-dom";


 const HeroSection = () => {
  return (
    <div className="bg-[#F2F0F1] pt-10 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 items-end gap-6 px-4">
        
        <div className="flex flex-col gap-4 text-start py-6">
          <p className="text-3xl font-extrabold lg:text-6xl">
            FIND CLOTHES THAT MATCHES YOUR STYLE
          </p>
          <p className="text-lg text-gray-600 mt-4">
            Browse through our diverse range of meticulously crafted garments, 
            designed to bring out your individuality and cater to your sense of style.
          </p>
          <NavLink to="/shop" className="bg-black w-full lg:max-w-fit text-white py-4 px-12 rounded-full hover:bg-gray-800 transition">
            Shop Now
          </NavLink>
         <div className="grid grid-cols-2 md:grid-cols-3 text-center md:text-start gap-8 mt-4">
            <div>
              <p className="text-2xl font-bold md:text-4xl">200+</p>
              <p className="text-xs text-gray-500">International Brands</p>
            </div>
            <div>
              <p className="text-2xl font-bold md:text-4xl">2,000+</p>
              <p className="text-xs text-gray-500">High-Quality Products</p>
            </div>
            <div className="col-span-2 md:col-span-1">
              <p className="text-2xl font-bold md:text-4xl">30,000+</p>
              <p className="text-xs text-gray-500">Happy Customers</p>
            </div>
          </div>
        </div>
<div className="flex justify-center w-full">
  
  <div className="relative inline-block">
    <img
      src={heroImage}
      alt="Hero"
      className="block w-auto max-h-125 lg:max-h-150 object-contain"
    />

    <div className="absolute bottom-40  left-0 animate-pulse z-10">
        <StarIconS />
    </div>
    <div className="absolute top-10 right-0 animate-pulse z-10">
        <StarIconL />
    </div>
  </div>

</div>

      </div>
    </div>
  )
}
export default HeroSection