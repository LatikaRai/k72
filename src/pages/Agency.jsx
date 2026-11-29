import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";
import person1 from "../assets/images/person1.jpg";
import person2 from "../assets/images/person2.jpg";
import person3 from "../assets/images/person3.jpg";
import person4 from "../assets/images/person4.jpg";
import person5 from "../assets/images/person5.jpg";
import person6 from "../assets/images/person6.jpg";
import person7 from "../assets/images/person7.jpg";
import person8 from "../assets/images/person8.jpg";

const Agency = () => {
  gsap.registerPlugin(ScrollTrigger);

  const imgDivRef = useRef(null);
  const imgRef = useRef(null);

  const imageArray = [
    person1,
    person2,
    person3,
    person4,
    person5,
    person6,
    person7,
    person8,
  ];

  useGSAP(function () {
    gsap.to(imgDivRef.current, {
      scrollTrigger: {
        trigger: imgDivRef.current,
        // markers: true, 
        start: "top 20%",
        end: "top -90%",
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: "transform",
        scrub: 1, 
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (elem) => {
          let imageIndex;
          if (elem.progress < 1) {
            imageIndex = Math.floor(elem.progress * imageArray.length);
          } else {
            imageIndex = imageArray.length - 1;
          }
          imgRef.current.src = imageArray[imageIndex];
        },
      },
    });
  });
  
  return (
    <div className="bg-white text-black">
      <div className="page1 py-[4.6rem] w-full min-h-screen relative">
        <div
          ref={imgDivRef}
          className="absolute w-[14vw] h-[20vw] top-[25%] left-[29vw] rounded-2xl overflow-hidden"
        >
          <img
            ref={imgRef}
            className="w-full h-full object-cover"
            src={imageArray[0]}
            alt=""
          />
        </div>
        <div className="relative">
          <h1 className="text-[19vw] tracking-wider leading-[17vw] text-center mt-[40vh] font-semibold">
            SEVEN7Y TWO
          </h1>
          <div className="pl-[40%]">
            <p className="text-5xl leading-[3.4rem] font-semibold">
              &emsp; &emsp; &emsp; We're inquisitive and open-minded, and we
              make sure creativity crowds out ego from every corner. A brand is
              a living thing, with values, a personality and a story. If we
              ignore that, we can achieve short-term success, but not influence
              that goes the distance. We bring that perspective to every brand
              story we help tell.
            </p>
          </div>
        </div>
      </div>
      <div className="page2 h-screen"></div>
    </div>
  );
};

export default Agency;
