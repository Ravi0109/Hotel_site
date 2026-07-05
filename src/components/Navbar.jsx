import { NavLink } from "react-router-dom";
import { FaHeart, FaHotel } from "react-icons/fa";

export default function Navbar() {
  const count =
    JSON.parse(localStorage.getItem("wishlist"))?.length || 0;

  const active = ({ isActive }) =>
    isActive
      ? "text-yellow-400 border-b-2 border-yellow-400 pb-1"
      : "text-white hover:text-yellow-400 transition";

  return (
    <nav className="bg-black shadow-lg sticky top-0 z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <FaHotel className="text-yellow-400 text-3xl" />
          <h1 className="text-3xl font-bold text-yellow-400 tracking-wider">
            StayFinder
          </h1>
        </div>

        {/* Menu */}
        <div className="flex gap-8 text-lg font-medium">

          <NavLink to="/" className={active}>
            Home
          </NavLink>

          <NavLink to="/hotels" className={active}>
            Hotels
          </NavLink>

          <NavLink to="/wishlist" className={active}>
            <span className="flex items-center gap-2">
              <FaHeart />
              Wishlist
              <span className="bg-yellow-400 text-black px-2 rounded-full text-sm">
                {count}
              </span>
            </span>
          </NavLink>

          <NavLink to="/contact" className={active}>
            Contact
          </NavLink>

          <NavLink to="/about" className={active}>
            About
          </NavLink>

        </div>

      </div>
    </nav>
  );
}