import HeroSection from "@/feature/home/components/HeroSection"
import BrandBar from "@/feature/home/components/BrandBar"
import DressStyle from "@/feature/home/components/DressStyle"
import NewArrivalsSection from "@/feature/home/components/NewArrivals"
import TopSelling from "@/feature/home/components/TopSelling"
import CommentsSection from "@/feature/home/components/Comments"


const index = () => {
  return (
    <div>
      <HeroSection/>
      <BrandBar/>
      <NewArrivalsSection/>
      <TopSelling/>
      <DressStyle/>
      <CommentsSection/>
    </div>
  )
}

export default index