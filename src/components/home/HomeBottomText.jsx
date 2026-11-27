import { Link } from "react-router"

const HomeBottomText = () => {
  return (
    <div className="w-full flex items-center justify-center gap-[2rem] text-[6.6rem] uppercase">
      <Link className="border-3 border-white rounded-full px-[2rem] leading-[5.8rem] pt-[0.4rem] hover:border-[#D3FD50] hover:text-[#D3FD50]">Work</Link>
      <Link className="border-3 border-white rounded-full px-[2rem] leading-[5.8rem] pt-[0.4rem] hover:border-[#D3FD50] hover:text-[#D3FD50]">Agency</Link>
    </div>
  )
}

export default HomeBottomText
