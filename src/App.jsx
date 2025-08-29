import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom"
import Home from "./home";
import Products from "./products";
import About from "./about";
import Contact from "./contact";
import Footer from "./Footer";
import Lithium from "./Lithium";
import Inverter from "./Inverter";
import Accessories from "./Accessories";
import Panels from "./Panels";


function App() {


  return (
    <>
      <Router>
        <div>
          <header className="bg-[rgba(0,145,54,0.5)] p-3 shadow-xl">
            <nav className=" mx-auto flex items-center justify-between px-4 py-2">
              <div className="flex items-center gap-2">
                <img src="/src/assets/msi-logo.png" alt="msi logo" className="w-[160px]" />
                <span className="text-white font-bold text-xl self-end">HiTech And Solar Solutions</span>
              </div>
              <ul className="flex gap-6 self-end">
                <li className="font-bold text-amber-200 cursor-pointer hover:text-white hover:shadow-xl transition">
                  <Link to="/">Home</Link></li>
                <li className="font-bold text-amber-200 cursor-pointer hover:text-white hover:shadow-xl transition"><Link to="/about">About</Link></li>
                <li className="font-bold text-amber-200 cursor-pointer hover:text-white hover:shadow-xl transition"><Link to="/product">Products</Link></li>
                <li className="font-bold text-amber-200 cursor-pointer hover:text-white hover:shadow-xl transition">
                  <Link to="/contact">Contact Us</Link>
                </li>
              </ul>
            </nav>
          </header>
          <main className="flex justify-center items-center p-5 h-[80vh] border border-amber-300">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/product" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/product/lithium" element={<Lithium />} />
            <Route path="/product/inverters" element={<Inverter />} />
            <Route path="/product/accessories" element={<Accessories />} />
            <Route path="/product/panels" element={<Panels />} />
          </Routes>
          </main>

          <Footer />
        </div>


      </Router>
    </>
  )

}

export default App
