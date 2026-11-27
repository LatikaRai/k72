import homeVideo from "../../assets/videos/69496b2d.mp4"; 

const HomeVideo = ({rounded = "none"}) => {
  return (
      <video autoPlay muted loop
      className={`w-full h-full object-cover ${
        rounded === "full" ? "rounded-full" : ""
      }`}
       src={homeVideo} />
  )
}

export default HomeVideo
