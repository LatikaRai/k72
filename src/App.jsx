import { Route, Routes } from "react-router"
import Home from "./pages/Home"
import Work from "./pages/Work"
import Agency from "./pages/Agency"

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/work" element={<Work/>} />
      <Route path="/about" element={<Agency/>} />
    </Routes>
  )
}

export default App
