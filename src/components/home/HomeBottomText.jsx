import { Link } from "react-router"

const HomeBottomText = () => {
  return (
    <div className="w-full flex items-center justify-center text-[2.3rem] gap-[0.8rem] lg:gap-[2rem] lg:text-[6.6rem] uppercase">
      <Link className="border-3 border-white rounded-full lg:px-[2rem] px-[1.1rem] leading-[2.3rem] lg:leading-[5.8rem] lg:pt-[0.4rem] hover:border-[#D3FD50] hover:text-[#D3FD50]">Work</Link>
      <Link className="border-3 border-white rounded-full lg:px-[2rem] px-[1.1rem] leading-[2.3rem] lg:leading-[5.8rem] lg:pt-[0.4rem] hover:border-[#D3FD50] hover:text-[#D3FD50]">Agency</Link>
    </div>
  )
}

export default HomeBottomText
