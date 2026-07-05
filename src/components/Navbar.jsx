import { useEffect, useState } from "react";
import { FiHeart, FiMenu, FiX } from "react-icons/fi";
import { Link, NavLink, useLocation } from "react-router-dom";

const links = [
  ["/", "Discover"],
  ["/hotels", "Stays"],
  ["/about", "Our story"],
  ["/contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  const location = useLocation();

  const updateCount = () => {
    try {
      setCount(JSON.parse(localStorage.getItem("wishlist") || "[]").length);
    } catch {
      setCount(0);
    }
  };

  useEffect(() => {
    updateCount();
    window.addEventListener("wishlist-updated", updateCount);
    window.addEventListener("storage", updateCount);
    return () => {
      window.removeEventListener("wishlist-updated", updateCount);
      window.removeEventListener("storage", updateCount);
    };
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#17201d]/10 bg-[#f7f5ef]/95 backdrop-blur-xl">
      <nav className="mx-auto flex min-h-[74px] w-[min(1180px,calc(100%-48px))] items-center justify-between max-sm:w-[calc(100%-30px)]" aria-label="Primary navigation">
        <Link to="/" className="inline-flex items-center gap-2.5 font-[Georgia] text-[1.34rem] font-bold tracking-[-0.03em]" aria-label="StayFinder home">
          <span className="grid size-8 place-items-center rounded-full bg-[#f2673a] font-[Georgia] text-[1.05rem] italic text-white">S</span>
          <span>stayfinder</span>
        </Link>
        <button
          className="border-0 bg-transparent p-2 text-2xl lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
        <div className={`${open ? "grid" : "hidden"} absolute inset-x-0 top-[74px] border-b border-[#deded5] bg-[#f7f5ef] px-6 pb-6 pt-4 text-sm font-semibold text-[#47504c] lg:static lg:flex lg:items-center lg:gap-8 lg:border-0 lg:bg-transparent lg:p-0`}>
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `border-b-2 px-0 py-3 transition-colors lg:py-2 ${isActive ? "border-[#f2673a] text-[#17201d]" : "border-transparent hover:text-[#17201d]"}`
              }
            >
              {label}
            </NavLink>
          ))}
          <NavLink
            to="/wishlist"
            className={({ isActive }) =>
              `mt-2 flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 transition-colors lg:mt-0 ${
                isActive
                  ? "border-[#f2673a] bg-[#f2673a] text-white"
                  : "border-[#deded5] bg-[#fffefa] text-[#17201d] hover:border-[#f2673a]"
              }`
            }
            aria-label={`Wishlist, ${count} items`}
          >
            <FiHeart /> Wishlist
            {count > 0 && <span className="grid size-5 place-items-center rounded-full bg-[#17201d] text-[0.68rem] text-white">{count}</span>}
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
