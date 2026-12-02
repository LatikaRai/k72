
const WorkCard = ({image1, image2}) => {
  return (
    <>
        <div className="relative w-1/2 h-full group rounded-none hover:rounded-[2.6rem] transition-all overflow-hidden">
          <img className="w-full h-full object-cover" src={image1} alt="" />
          <div className="absolute opacity-0 group-hover:opacity-100 transition-all w-full h-full top-0 left-0 bg-black/20 flex items-center justify-center">
            <h1 className="cursor-pointer text-white uppercase text-[3rem] border-3 rounded-full leading-[3rem] px-[1.4rem] font-semibold tracking-wider">View Project</h1>
          </div>
        </div>
        <div className="relative w-1/2 h-full group rounded-none hover:rounded-[2.6rem] transition-all overflow-hidden">
          <img className="w-full h-full object-cover" src={image2} alt="" />
          <div className="absolute opacity-0 group-hover:opacity-100 transition-all w-full h-full top-0 left-0 bg-black/10 flex items-center justify-center">
            <h1 className="cursor-pointer text-white uppercase text-[3rem] border-3 rounded-full leading-[3rem] px-[1.4rem] font-semibold tracking-wider">View Project</h1>
          </div>
        </div>
      </>
  )
}

export default WorkCard
