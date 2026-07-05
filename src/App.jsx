import { useEffect } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Stay from "./pages/Stay";
import Saved from "./pages/Saved";
import Reserve from "./pages/Reserve";
import { About, Contact } from "./pages/Info";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

function NotFound() {
  return (
    <main className="mx-auto flex min-h-[68vh] w-[min(1180px,calc(100%-48px))] flex-col items-center justify-center px-5 text-center">
      <span className="mb-4 text-xs font-extrabold uppercase tracking-[.12em] text-[#d94c23]">404</span>
      <h1 className="mb-3 font-[Georgia] text-[clamp(2.2rem,5vw,4rem)] font-normal">This route took the scenic way.</h1>
      <p className="mb-7 text-[#68726d]">The page you were looking for isn’t here.</p>
      <Link className="rounded-lg bg-[#1d3a32] px-5 py-3 text-sm font-bold text-white" to="/">Back home</Link>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hotels" element={<Catalog />} />
        <Route path="/wishlist" element={<Saved />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/booking/:id" element={<Reserve />} />
        <Route path="/about" element={<About />} />
        <Route path="/hotel/:id" element={<Stay />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
