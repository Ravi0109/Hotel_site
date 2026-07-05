import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HotelDetails from "./pages/HotelDetails";
import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import Wishlist from "./pages/Wishlist";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Booking from "./pages/Booking";
function App() {

  return (

    <BrowserRouter>

      <Navbar/>

      <Routes>

        <Route path="/" element={<Home/>}/>

        <Route path="/hotels" element={<Hotels/>}/>

        <Route path="/wishlist" element={<Wishlist/>}/>

        <Route path="/contact" element={<Contact/>}/>
        <Route path="/booking/:id" element={<Booking />} />

        <Route path="/about" element={<About/>}/>
        <Route path="/hotel/:id" element={<HotelDetails />} />

      </Routes>

      <Footer/>

    </BrowserRouter>

  )

}

export default App;