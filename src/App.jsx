import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar/Navbar";
import Home from "./components/home/Home";
import About from "./components/about/About";
import Gallery from "./components/gallery/Gallery";
import Craftsmanship from "./components/craftsmanship/Craftsmanship";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/craftsmanship" element={<Craftsmanship />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;