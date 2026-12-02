import { useLocation } from "react-router";
import Nav1 from "./Nav1";
import Nav2 from "./Nav2";

const Navbar = () => {
  const path = useLocation().pathname
  const paths = ['/work', '/about']
  return (
    <>
    {paths.includes(path) ? <Nav2 /> : <Nav1 />}
    </>
  );
};

export default Navbar;
