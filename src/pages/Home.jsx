import HomeBottomText from "../components/home/HomeBottomText"
import HomeHeroText from "../components/home/HomeHeroText"
import HomeMidText from "../components/home/HomeMidText"
import HomeVideo from "../components/home/HomeVideo"

const Home = () => {
  return (
    <div className="w-screen h-screen">
      <div className="w-full h-full fixed">
        <HomeVideo/>
      </div>
      <div className="w-full h-full relative flex flex-col items-center justify-end gap-[2.7rem] lg:gap-0 lg:justify-between text-white overflow-hidden py-[0.7rem]">
        <HomeHeroText/>
        <HomeMidText/>
        <HomeBottomText/> 
      </div>
    </div>
  )
}

export default Home
