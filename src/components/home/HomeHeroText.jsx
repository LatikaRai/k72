import HomeVideo from "./HomeVideo";

const HomeHeroText = () => {
  return (
    <div className="uppercase text-[8.5rem] leading-[8rem] flex flex-col items-center justify-center">
      <div className="flex items-center justify-center">The spark for</div>
      <div className="flex items-center justify-center gap-[2rem]">
        all
        <div className="h-[7rem] w-[15rem] rounded-xl overflow-hidden">
          <HomeVideo rounded="full" />
        </div>
        things
      </div>
      <div className="flex items-center justify-center">creative</div>
    </div>
  );
};

export default HomeHeroText;
