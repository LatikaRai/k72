import { createContext, useState } from "react"

export const NavbarContext = createContext()
const NavContext = ({children}) => {
    const [openNav, setOpenNav] = useState(false)
  return (
    <div>
      <NavbarContext.Provider value={[openNav,setOpenNav]}>
        {children}
      </NavbarContext.Provider>
    </div>
  )
}

export default NavContext
