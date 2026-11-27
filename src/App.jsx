import { Route, Routes } from "react-router"
import Home from "./pages/Home"
import Agence from "./pages/Agence"
import Work from "./pages/Work"

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/work" element={<Work/>} />
      <Route path="/agence" element={<Agence/>} />
    </Routes>
  )
}

export default App
