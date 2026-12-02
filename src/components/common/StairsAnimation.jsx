import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useContext, useRef } from "react";
import { useLocation } from "react-router";
import {NavbarContext} from "../../context/NavContext";

const StairsAnimation = ({ children }) => {
  const stairParentRef = useRef(null);

  // ref for the app
  const pageRef = useRef(null);

  const location = useLocation().pathname;

  const [openNav, setOpenNav, skipStairs, setSkipStairs] = useContext(NavbarContext);

  useGSAP(
    function () {
      if (skipStairs) {
        setSkipStairs(false);
        return;
      }
      const tl = gsap.timeline();
      tl.to(stairParentRef.current, {
        display: "block",
      });
      tl.from(".page-stair", {
        height: 0,
        stagger: {
          amount: -0.2,
        },
      });
      tl.to(".page-stair", {
        y: "100%",
        stagger: {
          amount: -0.25,
        },
      });
      tl.to(stairParentRef.current, {
        display: "none",
      });
      tl.to(".page-stair", {
        y: "0%",
      });
      gsap.from(pageRef.current, {
        opacity: 0,
        delay: 1,
        scale: 1.2,
      });
    },
    { scope: stairParentRef, dependencies: [location] },
  );
  return (
    <div>
      <div
        ref={stairParentRef}
        className="w-full h-screen fixed top-0 left-0 z-[60] overflow-hidden hidden"
      >
        <div className="w-full h-full flex">
          <div className="page-stair w-1/5 h-full bg-black"></div>
          <div className="page-stair w-1/5 h-full bg-black"></div>
          <div className="page-stair w-1/5 h-full bg-black"></div>
          <div className="page-stair w-1/5 h-full bg-black"></div>
          <div className="page-stair w-1/5 h-full bg-black"></div>
        </div>
      </div>
      <div ref={pageRef}>{children}</div>
    </div>
  );
};

export default StairsAnimation;
