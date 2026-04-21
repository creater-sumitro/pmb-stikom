import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home.jsx";
import About from "./pages/About.jsx";
import Kuliah from "./pages/Kuliah.jsx";
import Navbar from "./component/navbar";
import Profile from "./pages/profile.jsx";

function App(){
  return(
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/kuliah" element={<Kuliah />} />
        <Route path="/profile" element={<Profile/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
