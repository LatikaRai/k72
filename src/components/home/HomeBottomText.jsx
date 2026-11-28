import { Link } from "react-router"

const HomeBottomText = () => {
  return (
    <div className="w-full flex items-center justify-center text-[7.5vw] gap-[0.8rem] lg:gap-[2rem] uppercase">
      <Link to={'/work'} className="border-3 border-white rounded-full lg:px-[2rem] px-[1.1rem] leading-[7vw] lg:pt-[0.5vw] hover:border-[#D3FD50] hover:text-[#D3FD50]">Work</Link>
      <Link to={'/about'} className="border-3 border-white rounded-full lg:px-[2rem] px-[1.1rem] leading-[7vw] lg:pt-[0.5vw] hover:border-[#D3FD50] hover:text-[#D3FD50]">Agency</Link>
    </div>
  )
}

export default HomeBottomText
