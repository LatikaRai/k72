import navImg1 from "../../assets/images/nav-img1.png";
import navImg2 from "../../assets/images/nav-img2.png";
import navImg3 from "../../assets/images/nav-img3.jpg";
import navImg4 from "../../assets/images/nav-img4.avif";
import navImg5 from "../../assets/images/nav-img5.avif";
import navImg6 from "../../assets/images/nav-img-6.avif";
import navImg7 from "../../assets/images/nav-img7.avif";
import navGif from "../../assets/images/nav-vid.gif";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useContext, useRef } from "react";
import {NavbarContext} from "../../context/NavContext";
import { useNavigate } from "react-router";

const FullScreenNav = () => {
  const fullNavRef = useRef(null);
  const navigate = useNavigate()

  const [openNav, setOpenNav, skipStairs, setSkipStairs] = useContext(NavbarContext);

  function gsapAnimation() {
    const tl = gsap.timeline();
    tl.to(".fullscreenNav", {
      display: "block",
    });

    tl.to(".stair", {
      height: "100%",
      stagger: {
        amount: -0.23,
      },
    });
    tl.to(".link", {
      opacity: 1,
      rotateX: 0,
      stagger: {
        amount: 0.23,
      },
    });
    tl.to(".navlink", {
      opacity: 1,
    });
    tl.to(".nav-bot", {
        opacity: 1,
    }, "<");
  }
  function gsapReverseAnimation() {
    const tl = gsap.timeline();
    
    tl.to(".link", {
      opacity: 0,
      rotateX: 90,
      stagger: {
          amount: 0.1,
      },
    });
    tl.to(".navlink", {
        opacity: 0,
    });
    tl.to(".nav-bot", {
        opacity: 0
  }, "<")
    tl.to(".stair", {
        height: 0,
        stagger: {
        amount: -0.24,
      },
    });
    tl.to(".fullscreenNav", {
      display: "none",
    });
    }
    useGSAP(function(){
        if(openNav){
            console.log(openNav)
            gsapAnimation()
        } else{
            gsapReverseAnimation()
        }
    },[openNav])

  return (
    <div className="fullscreenNav z-50 hidden absolute top-0 w-full h-screen text-white overflow-hidden">
      <div className="w-full h-screen fixed">
        <div className="w-full h-full flex">
          <div className="stair w-1/6 h-full bg-black"></div>
          <div className="stair w-1/6 h-full bg-black"></div>
          <div className="stair w-1/6 h-full bg-black"></div>
          <div className="stair w-1/6 h-full bg-black"></div>
          <div className="stair w-1/6 h-full bg-black"></div>
          <div className="stair w-1/6 h-full bg-black"></div>
        </div>
      </div>
      <div
        ref={fullNavRef}
        className="relative w-full h-full flex flex-col items-center justify-between"
      >
        <div className=" navlink w-full flex items-center justify-between p-[1.1rem]">
          <div className="w-[7.5vw]">
            <svg
              className="w-full object-cover"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 103 44"
            >
              <path
                fill="white"
                fillRule="evenodd"
                d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
              ></path>
            </svg>
          </div>
          <div onClick={()=>{
            setOpenNav(false)
          }} className="w-[5rem] h-[4rem] relative group">
            <div className="h-[7rem] w-0.5 absolute bg-white group-hover:bg-[#D3FD50] -rotate-45 origin-top"></div>
            <div className="h-[7rem] w-0.5 absolute bg-white group-hover:bg-[#D3FD50] right-0 rotate-45 origin-top"></div>
          </div>
        </div>
        <div className="w-full">
          <div onClick={()=>{
            setSkipStairs(true)
            setOpenNav(false)
            navigate('/work')
            // window.scrollTo(0,0)
          }} className="link origin-top w-full relative leading-[7.5vw] border-t border-[#ffffff7a]">
            <h1 className="text-[7.5vw] uppercase text-center font-semibold">
              Work
            </h1>
            <div className="moveLink absolute flex top-0 bg-[#D3FD50] text-black">
              <div className="moveX flex items-center gap-[2rem]">
                <h2 className="text-[7.5vw] uppercase text-center font-semibold whitespace-nowrap">
                  See everything
                </h2>
                <img
                  className="w-[15rem] h-[5.5rem] shrink-0 rounded-full object-cover"
                  src={navImg1}
                  alt=""
                />
                <h2 className="text-[7.5vw] uppercase text-center font-semibold whitespace-nowrap">
                  See everything
                </h2>
                <img
                  className="w-[13rem] h-[5.5rem] shrink-0 rounded-full object-cover mr-[2rem]"
                  src={navImg2}
                  alt=""
                />
              </div>
              <div className="moveX flex items-center gap-[2rem]">
                <h2 className="text-[7.5vw] uppercase text-center font-semibold whitespace-nowrap">
                  See everything
                </h2>
                <img
                  className="w-[15rem] h-[5.5rem] shrink-0 rounded-full object-cover"
                  src={navImg1}
                  alt=""
                />
                <h2 className="text-[7.5vw] uppercase text-center font-semibold whitespace-nowrap">
                  See everything
                </h2>
                <img
                  className="w-[13rem] h-[5.5rem] shrink-0 rounded-full object-cover mr-[2rem]"
                  src={navImg2}
                  alt=""
                />
              </div>
            </div>
          </div>
          <div onClick={()=>{
            setOpenNav(false)
            navigate('/about')
            // window.scrollTo(0,0)
          }} className="link origin-top w-full relative leading-[7.5vw] border-t border-[#ffffff7a]">
            <h1 className="text-[7.5vw] uppercase text-center font-semibold">
              Agency
            </h1>
            <div className="moveLink absolute flex top-0 bg-[#D3FD50] text-black">
              <div className="moveX flex items-center gap-[2rem]">
                <h2 className="text-[7.5vw] uppercase text-center font-semibold whitespace-nowrap">
                  Know us
                </h2>
                <img
                  className="w-[15rem] h-[5.5rem] shrink-0 rounded-full object-cover"
                  src={navImg4}
                  alt=""
                />
                <h2 className="text-[7.5vw] uppercase text-center font-semibold whitespace-nowrap">
                  Know us
                </h2>
                <img
                  className="w-[13rem] h-[5.5rem] shrink-0 rounded-full object-cover mr-[2rem]"
                  src={navImg5}
                  alt=""
                />
              </div>
              <div className="moveX flex items-center gap-[2rem]">
                <h2 className="text-[7.5vw] uppercase text-center font-semibold whitespace-nowrap">
                  Know us
                </h2>
                <img
                  className="w-[15rem] h-[5.5rem] shrink-0 rounded-full object-cover"
                  src={navImg4}
                  alt=""
                />
                <h2 className="text-[7.5vw] uppercase text-center font-semibold whitespace-nowrap">
                  Know us
                </h2>
                <img
                  className="w-[13rem] h-[5.5rem] shrink-0 rounded-full object-cover mr-[2rem]"
                  src={navImg5}
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="link origin-top w-full relative leading-[7.5vw] border-t border-[#ffffff7a]">
            <h1 className="text-[7.5vw] uppercase text-center font-semibold">
              Contact
            </h1>
            <div className="moveLink absolute flex top-0 bg-[#D3FD50] text-black">
              <div className="moveX flex items-center gap-[2rem]">
                <h2 className="text-[7.5vw] uppercase text-center font-semibold whitespace-nowrap">
                  Send us a fax
                </h2>
                <img
                  className="w-[15rem] h-[5.5rem] shrink-0 rounded-full object-cover"
                  src={navImg6}
                  alt=""
                />
                <h2 className="text-[7.5vw] uppercase text-center font-semibold whitespace-nowrap">
                  Send us a fax
                </h2>
                <img
                  className="w-[13rem] h-[5.5rem] shrink-0 rounded-full object-cover mr-[2rem]"
                  src={navImg7}
                  alt=""
                />
              </div>
              <div className="moveX flex items-center gap-[2rem]">
                <h2 className="text-[7.5vw] uppercase text-center font-semibold whitespace-nowrap">
                  Send us a fax
                </h2>
                <img
                  className="w-[15rem] h-[5.5rem] shrink-0 rounded-full object-cover"
                  src={navImg6}
                  alt=""
                />
                <h2 className="text-[7.5vw] uppercase text-center font-semibold whitespace-nowrap">
                  Send us a fax
                </h2>
                <img
                  className="w-[13rem] h-[5.5rem] shrink-0 rounded-full object-cover mr-[2rem]"
                  src={navImg7}
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="link origin-top w-full relative leading-[7.5vw] border-y border-[#ffffff7a]">
            <h1 className="text-[7.5vw] uppercase text-center font-semibold">
              Blog
            </h1>
            <div className="moveLink absolute flex top-0 bg-[#D3FD50] text-black">
              <div className="moveX flex items-center gap-[2rem]">
                <h2 className="text-[7.5vw] uppercase text-center font-semibold whitespace-nowrap">
                  Read articles
                </h2>
                <img
                  className="w-[15rem] h-[5.5rem] shrink-0 rounded-full object-cover"
                  src={navImg3}
                  alt=""
                />
                <h2 className="text-[7.5vw] uppercase text-center font-semibold whitespace-nowrap">
                  Read articles
                </h2>
                <img
                  className="w-[13rem] h-[5.5rem] shrink-0 rounded-full object-cover mr-[2rem]"
                  src={navGif}
                  alt=""
                />
              </div>
              <div className="moveX flex items-center gap-[2rem]">
                <h2 className="text-[7.5vw] uppercase text-center font-semibold whitespace-nowrap">
                  Read articles
                </h2>
                <img
                  className="w-[15rem] h-[5.5rem] shrink-0 rounded-full object-cover"
                  src={navImg3}
                  alt=""
                />
                <h2 className="text-[7.5vw] uppercase text-center font-semibold whitespace-nowrap">
                  Read articles
                </h2>
                <video
                  className="w-[13rem] h-[5.5rem] shrink-0 rounded-full object-cover mr-[2rem]"
                  src={navGif}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="nav-bot w-full h-[20vh] p-[1.1rem] flex items-end justify-between">
          <div className="flex items-center gap-6">
            <i className="ri-global-line text-white text-4xl"></i>
            <span className="text-[1.3vw] font-semibold">MONTREAL_</span>
          </div>
          <div className="flex items-center gap-3 font-semibold text-[0.8vw] uppercase">
            <h4 className="hover:text-[#D3FD50]">Privacy Policy</h4>
            <h4 className="hover:text-[#D3FD50]">Privacy Notice</h4>
            <h4 className="hover:text-[#D3FD50]">Ethics Report</h4>
            <h4 className="hover:text-[#D3FD50]">Consent Choices</h4>
          </div>
          <div className="flex items-center gap-2">
            <h4 className="text-[1.4vw] border-2 rounded-full px-3 uppercase hover:text-[#D3FD50] hover:border-[#D3FD50]">
              fb
            </h4>
            <h4 className="text-[1.4vw] border-2 rounded-full px-3 uppercase hover:text-[#D3FD50] hover:border-[#D3FD50]">
              ig
            </h4>
            <h4 className="text-[1.4vw] border-2 rounded-full px-3 uppercase hover:text-[#D3FD50] hover:border-[#D3FD50]">
              in
            </h4>
            <h4 className="text-[1.4vw] border-2 rounded-full px-3 uppercase hover:text-[#D3FD50] hover:border-[#D3FD50]">
              be
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FullScreenNav;
