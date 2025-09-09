import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom"
import Home from "./pages/Home";
import Products from "./pages/products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Footer from "./Footer";
import Lithium from "./pages/Lithium";
import Inverter from "./pages/Inverter";
import Accessories from "./pages/Accessories";
import Panels from "./pages/Panels";
import TextFlagCursor from "./TextFlagCursor";
//import indexc from "./indexcrsr" 






function App() {

  const navItemStyle = "font-bold text-xl text-green-900 cursor-pointer hover:scale-110 hover:-translate-y-1 hover:text-white  hover:shadow-[0_0_15px_#ff0,0_0_15px_#ff0,0_0_15px_#ff0] transition"

  return (
    <>
      <Router>
        <div>
          <TextFlagCursor
            text='Hello MSI'
            color="#000000"
            font='monospace'
            textSize={12}
          />
          <header className="bg-gradient-to-bl 
from-[#e879f9]/70
via-[#4ade80]/70
to-[#be123c]/70 p-3 shadow-xl bg-opacity-50 sticky top-0">
            <nav className=" mx-auto flex items-center justify-between px-4 py-2 ">
              <div className="flex items-center gap-2">
                <img src="/src/assets/msi-logo.png" alt="msi logo" className="w-[160px]" />
                <span className="text-white font-bold text-xl self-end">HiTech And Solar Solutions</span>
              </div>
              <ul className="flex gap-6 self-end">
                <li className={navItemStyle}>
                  <Link to="/">Home</Link></li>
                <li className={navItemStyle}><Link to="/about">About</Link></li>
                <li className={navItemStyle}><Link to="/product">Products</Link></li>
                <li className={navItemStyle}>
                  <Link to="/contact">Contact Us</Link>
                </li>
              </ul>
            </nav>
          </header>
          <main className="flex justify-center items-center p-5">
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
