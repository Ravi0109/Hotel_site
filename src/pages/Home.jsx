import { useEffect, useState } from "react";
import { FiArrowRight, FiCheck, FiMapPin, FiSearch, FiShield } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import HotelCard from "../components/HotelCard";
import { loadHotels } from "../data/api";

export default function Home() {
  const [query, setQuery] = useState("");
  const [featured, setFeatured] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadHotels().then((items) => setFeatured(items.slice(0, 3))).catch(() => {});
  }, []);

  function findStay(event) {
    event.preventDefault();
    navigate(`/hotels${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`);
  }

  return (
    <main>
      <section className="relative min-h-[calc(100vh-74px)] overflow-hidden bg-[#17201d] text-white">
        <img
          src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1800&q=90"
          alt="Pool overlooking a tropical landscape"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,25,20,.82),rgba(12,25,20,.46)_52%,rgba(12,25,20,.1)),linear-gradient(0deg,rgba(12,25,20,.45),transparent_45%)]" />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-74px)] w-[min(1180px,calc(100%-48px))] flex-col items-start justify-center py-20 max-sm:min-h-[700px] max-sm:w-[calc(100%-30px)]">
          <span className="mb-5 text-xs font-extrabold uppercase tracking-[.14em] text-[#ffd8c7]">Independent stays · Honest recommendations</span>
          <h1 className="mb-6 max-w-4xl font-[Georgia] text-[clamp(3.4rem,7.2vw,6.8rem)] font-normal leading-[.92] tracking-[-.055em] max-sm:text-[clamp(3.1rem,15vw,4.7rem)]">Go somewhere<br /><em className="font-normal text-[#f9c4a8]">worth remembering.</em></h1>
          <p className="mb-8 max-w-xl text-lg text-white/80">Characterful hotels for people who care where they wake up.</p>
          <form className="flex w-full max-w-[670px] items-center gap-3 rounded-xl bg-[#fffefa] p-2 pl-5 text-[#17201d] shadow-2xl max-sm:grid max-sm:grid-cols-[auto_1fr] max-sm:p-3.5" onSubmit={findStay}>
            <FiMapPin className="shrink-0 text-xl text-[#f2673a]" />
            <label className="sr-only" htmlFor="hero-search">Where do you want to go?</label>
            <input
              className="min-w-0 flex-1 border-0 bg-transparent px-1 py-3 outline-none"
              id="hero-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try Goa, Kyoto, or mountains"
            />
            <button className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#f2673a] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#d94c23] max-sm:col-span-2 max-sm:w-full" type="submit">
              <FiSearch /> Find a stay
            </button>
          </form>
        </div>
        <div className="absolute bottom-8 right-10 z-10 text-xs uppercase tracking-widest text-white/70 [writing-mode:vertical-rl] max-sm:hidden">499 stays ready to explore</div>
      </section>

      <section className="mx-auto w-[min(1180px,calc(100%-48px))] py-28 max-sm:w-[calc(100%-30px)] max-sm:py-20">
        <div className="mb-10 flex items-end justify-between gap-8 max-sm:flex-col max-sm:items-start">
          <div>
            <span className="mb-3 block text-xs font-extrabold uppercase tracking-[.14em] text-[#d94c23]">This week’s edit</span>
            <h2 className="font-[Georgia] text-[clamp(2.3rem,4vw,4rem)] font-normal leading-none tracking-[-.045em]">Stays we’d book ourselves</h2>
          </div>
          <Link to="/hotels" className="flex items-center gap-2 border-b border-[#17201d] pb-1 text-sm font-bold">See every stay <FiArrowRight /></Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.length
            ? featured.map((hotel) => <HotelCard key={hotel.id} hotel={hotel} />)
            : <div className="col-span-full grid min-h-64 place-items-center text-sm text-[#68726d]">Loading featured stays…</div>}
        </div>
      </section>

      <section className="bg-[#1d3a32] py-28 text-white max-sm:py-20">
        <div className="mx-auto grid w-[min(1180px,calc(100%-48px))] grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-24 max-sm:w-[calc(100%-30px)]">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1000&q=85"
              alt="Thoughtfully designed hotel interior"
              loading="lazy"
              className="h-[610px] w-full rounded-t-[180px] rounded-b-xl object-cover max-sm:h-[430px] max-sm:rounded-t-[110px]"
            />
            <span className="absolute bottom-14 -right-6 rounded bg-[#f3d49b] px-4 py-3 font-[Georgia] italic text-[#17201d] max-sm:bottom-5 max-sm:right-3">Udaipur, India</span>
          </div>
          <div>
            <span className="mb-5 block text-xs font-extrabold uppercase tracking-[.14em] text-[#f3d49b]">Less searching. Better staying.</span>
            <h2 className="font-[Georgia] text-[clamp(2.3rem,4vw,4rem)] font-normal leading-none tracking-[-.045em]">A small list is the point.</h2>
            <p className="my-7 max-w-lg leading-7 text-white/70">
              We favor places with a clear sense of place, warm hospitality,
              and details that feel considered—not simply expensive.
            </p>
            <ul className="mb-9 grid list-none gap-3.5 p-0 text-sm">
              <li className="flex items-center gap-3"><FiCheck className="text-[#f3d49b]" /> Handpicked independent stays</li>
              <li className="flex items-center gap-3"><FiCheck className="text-[#f3d49b]" /> Clear prices with no surprise fees</li>
              <li className="flex items-center gap-3"><FiShield className="text-[#f3d49b]" /> Your shortlist stays on your device</li>
            </ul>
            <Link to="/about" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-bold transition hover:-translate-y-0.5">How we choose <FiArrowRight /></Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-[min(1180px,calc(100%-48px))] py-28 max-sm:w-[calc(100%-30px)] max-sm:py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <span className="mb-3 block text-xs font-extrabold uppercase tracking-[.14em] text-[#d94c23]">Made simple</span>
            <h2 className="font-[Georgia] text-[clamp(2.3rem,4vw,4rem)] font-normal leading-none tracking-[-.045em]">From curious to checked in</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 border-t border-[#deded5] sm:grid-cols-3">
          {[
            ["01", "Explore", "Browse a focused collection by place, price, or mood."],
            ["02", "Save", "Keep the stays you love in a private browser shortlist."],
            ["03", "Plan", "Choose your dates and create a booking confirmation."],
          ].map(([number, title, copy]) => (
            <article className="border-b border-[#deded5] py-7 sm:border-b-0 sm:border-l sm:px-9 sm:py-8 first:sm:border-l-0 first:sm:pl-0" key={number}>
              <span className="mb-4 block font-[Georgia] text-sm italic text-[#f2673a] sm:mb-8">{number}</span>
              <h3 className="mb-3 font-[Georgia] text-2xl font-normal">{title}</h3>
              <p className="max-w-xs text-sm leading-6 text-[#68726d]">{copy}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
