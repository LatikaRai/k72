import { useContext, useRef } from "react";
import { NavbarContext } from "../../context/NavContext";
import { useNavigate } from "react-router";

const Nav2 = () => {
  const navGreenRef1 = useRef(null);
  const navGreenRef2 = useRef(null);
  const navGreenRef3 = useRef(null);

  const navigate = useNavigate();

  const [openNav, setOpenNav] = useContext(NavbarContext);
  return (
    <div className="fixed top-0 z-5 w-full flex items-start justify-between">
      <div
        onClick={() => {
          navigate("/");
          window.scrollTo(0, 0);
        }}
        className="p-[0.9rem] w-[9vw]"
      >
        <svg
          className="w-full object-cover"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 103 44"
        >
          <path
            fill="black"
            fillRule="evenodd"
            d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
          ></path>
        </svg>
      </div>
      <div
      className="w-[65%] flex ">
        <div
        onClick={() => {
          navigate('/work')
          window.scrollTo(0,0)
        }}
        onMouseEnter={() => {
          navGreenRef1.current.style.height = "100%";
        }}
        onMouseLeave={() => {
          navGreenRef1.current.style.height = "0%";
        }}
         className="relative group w-[32%] h-[3.7rem] bg-black py-1 px-2">
                <h2 className="relative z-5 text-[1.2vw] h-full group-hover:text-black text-white uppercase font-semibold flex items-end">Work (10)</h2>
            
            <div
          ref={navGreenRef1}
          className="w-full h-0 bg-[#D3FD50] transition-all absolute top-0 right-0 z-4"
        ></div>
        </div>

        <div
         onClick={() => {
          navigate('/about')
          window.scrollTo(0,0)
        }}
        onMouseEnter={() => {
          navGreenRef2.current.style.height = "100%";
        }}
        onMouseLeave={() => {
          navGreenRef2.current.style.height = "0%";
        }}
         className="relative group w-[43%] h-[5.7rem] bg-black py-1 px-2">
            <h2 className="relative z-5 text-[1.2vw] h-full group-hover:text-black text-white uppercase font-semibold flex items-end">Agency</h2>
            <div
          ref={navGreenRef2}
          className="w-full h-0 bg-[#D3FD50] transition-all absolute top-0 right-0 z-4"
        ></div>
        </div>
        <div
        onClick={() => {
          setOpenNav(true);
        }}
        onMouseEnter={() => {
          navGreenRef3.current.style.height = "100%";
        }}
        onMouseLeave={() => {
          navGreenRef3.current.style.height = "0%";
        }}
        className="group w-[25%] h-[7.7rem] relative bg-black"
      >
        <div className="w-full h-full py-1 px-2 flex flex-col items-start justify-between">
            <div className="w-full flex flex-col items-end justify-center">
          <div className="w-[24%] h-0.5 z-5 mt-5 bg-white group-hover:bg-black"></div>
          <div className="w-[15%] h-0.5 z-5 mt-1 bg-white group-hover:bg-black"></div>
            </div>
            <div className="text-[1.2vw] z-5 group-hover:text-black text-white uppercase font-semibold">Menu</div>
        </div>
        <div
          ref={navGreenRef3}
          className="w-full h-0 bg-[#D3FD50] transition-all absolute top-0 right-0 z-4"
        ></div>
      </div>
      </div>
    </div>
  );
};

export default Nav2;
