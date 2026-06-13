import {Versace} from "@/assets/icons"
import {Zara} from "@/assets/icons" 
import { Gucci } from "@/assets/icons"
import {Prada} from '@/assets/icons'
import {CalvinKlein} from "@/assets/icons"

const BrandBar = () => {
  return (
    <div className="bg-black flex flex-wrap justify-around items-center gap-2 py-5 ">
        <Versace className="w-30 md:w-41.5 h-auto" />
        <Zara className="w-15 md:w-22.75 h-auto" />
        <Gucci className="w-25 md:w-39 h-auto" />
        <Prada className="w-32.5 md:w-48.5 h-auto" />
        <CalvinKlein className="w-35 md:w-51.5 h-auto" />
    </div>
  )
}

export default BrandBar