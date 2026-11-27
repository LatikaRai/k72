import HomeVideo from "./HomeVideo";

const HomeHeroText = () => {
  return (
    <div className="uppercase text-[3rem] leading-[3rem] tracking-tighter lg:tracking-normal lg:text-[8.5rem] lg:leading-[8rem] flex flex-col items-center justify-center">
      <div className="flex items-center justify-center">The spark for</div>
      <div className="flex items-center justify-center gap-[0.5rem] lg:gap-[2rem]">
        all
        <div className="h-[2rem] w-[4rem] lg:h-[7rem] lg:w-[15rem] rounded-xl overflow-hidden">
          <HomeVideo rounded="full" />
        </div>
        things
      </div>
      <div className="flex items-center justify-center">creative</div>
    </div>
  );
};

export default HomeHeroText;
