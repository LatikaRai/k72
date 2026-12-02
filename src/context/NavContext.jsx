import { createContext, useState } from "react";

export const NavbarContext = createContext(null);  

const NavContext = ({ children }) => {
  const [openNav, setOpenNav] = useState(false);
  const [skipStairs, setSkipStairs] = useState(false);

  return (
    <NavbarContext.Provider
      value={[openNav, setOpenNav, skipStairs, setSkipStairs]}
    >
      {children}
    </NavbarContext.Provider>
  );
};

export default NavContext;