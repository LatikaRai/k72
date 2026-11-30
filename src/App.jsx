import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import Work from "./pages/Work";
import Agency from "./pages/Agency";
import StairsAnimation from "./components/common/StairsAnimation";
import Navbar from "./components/common/Navbar";

const App = () => {
  return (
    <StairsAnimation>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/about" element={<Agency />} />
      </Routes>
    </StairsAnimation>
  );
};

export default App;
