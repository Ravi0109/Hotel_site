import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-[#14251f] pb-6 pt-16 text-white">
      <div className="mx-auto grid w-[min(1180px,calc(100%-48px))] grid-cols-1 gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_1fr] lg:gap-12 max-sm:w-[calc(100%-30px)]">
        <div>
          <Link to="/" className="inline-flex items-center gap-2.5 font-[Georgia] text-[1.34rem] font-bold tracking-[-0.03em]">
            <span className="grid size-8 place-items-center rounded-full bg-[#f2673a] font-[Georgia] text-[1.05rem] italic">S</span>
            <span>stayfinder</span>
          </Link>
          <p className="mt-4 text-sm text-white/55">Distinctive stays, thoughtfully selected.</p>
        </div>
        <div className="grid gap-3 text-sm text-white/75">
          <Link className="hover:text-white" to="/hotels">Browse stays</Link>
          <Link className="hover:text-white" to="/about">Our story</Link>
          <Link className="hover:text-white" to="/contact">Get in touch</Link>
        </div>
        <a className="flex gap-2 font-[Georgia] text-base sm:col-span-2 lg:col-span-1 lg:justify-end" href="mailto:kantravi54032@gmail.com">
          kantravi54032@gmail.com <FiArrowUpRight />
        </a>
      </div>
      <div className="mx-auto w-[min(1180px,calc(100%-48px))] border-t border-white/10 pt-5 text-xs text-white/45 max-sm:w-[calc(100%-30px)]">
        <span>© {new Date().getFullYear()} StayFinder</span>
      </div>
    </footer>
  );
}
