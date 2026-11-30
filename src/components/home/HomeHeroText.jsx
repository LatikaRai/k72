import HomeVideo from "./HomeVideo";

const HomeHeroText = () => {
  return (
    <div className="uppercase text-[10vw] leading-[8.3vw] flex flex-col items-center justify-center">
      <div className="flex items-center justify-center tracking-tighter">The spark for</div>
      <div className="flex items-center justify-center tracking-tighter gap-[0.5rem] lg:gap-[2rem]">
        all
        <div className="h-[2rem] w-[19vw] lg:h-[7rem] lg:w-[15rem] rounded-xl overflow-hidden">
          <HomeVideo rounded="full" />
        </div>
        things
      </div>
      <div className="flex items-center justify-center tracking-tighter">creative</div>
    </div>
  );
};

export default HomeHeroText;
