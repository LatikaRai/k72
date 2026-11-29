import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { useRef } from "react"
import { useLocation } from "react-router"

const StairsAnimation = (props) => {
  const stairParentRef = useRef(null)

  // ref for the app
  const pageRef = useRef(null)

  const location = useLocation().pathname
  
  useGSAP(function(){
      const tl = gsap.timeline()

      // show the stairs
      tl.to(stairParentRef.current, {
        display: "block"
      })

      // stairs appear
      tl.from(".stair", {
        height: 0,
        stagger: {
          amount: -0.23
        }
      })
      tl.to(".stair", {
        y: "100%",
        stagger: {
          amount: -0.23
        }
      })

      // hides the stiars after the animation is completed
      tl.to(stairParentRef.current, {
        display: "none"
      })

      // resets the stairs for the next route animation
      tl.to(".stair", {
        y: "0%"
      })

      // load app late
      gsap.from(pageRef.current, {
        opacity: 0,
        delay: 1.2,
        scale: 1.3
      })
    },[location])
  return (
    <div>
      <div ref={stairParentRef} className="w-full h-screen fixed top-0 left-0 z-20">
      <div className="w-full h-full flex">
        <div className="stair w-1/6 h-full bg-black"></div>
        <div className="stair w-1/6 h-full bg-black"></div>
        <div className="stair w-1/6 h-full bg-black"></div>
        <div className="stair w-1/6 h-full bg-black"></div>
        <div className="stair w-1/6 h-full bg-black"></div>
        <div className="stair w-1/6 h-full bg-black"></div>
      </div>
    </div>
    <div ref={pageRef}>
      {props.children}
    </div>
    </div>
  )
}

export default StairsAnimation
