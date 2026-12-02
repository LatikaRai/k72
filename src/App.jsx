import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import Work from "./pages/Work";
import Agency from "./pages/Agency";
import Navbar from "./components/common/Navbar";
import FullScreenNav from "./components/common/FullScreenNav";

const App = () => {
  return (
    <div>
       <Navbar />
        <FullScreenNav/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/about" element={<Agency />} />
      </Routes> 
    </div>
  );
};

export default App;
