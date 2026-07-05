import { useEffect, useMemo, useState } from "react";
import { FiSearch, FiSliders } from "react-icons/fi";
import { useSearchParams } from "react-router-dom";
import HotelCard from "../components/HotelCard";
import { loadHotels } from "../data/api";

const PAGE_SIZE = 18;

export default function Catalog() {
  const [params] = useSearchParams();
  const [search, setSearch] = useState(params.get("q") || "");
  const [region, setRegion] = useState("all");
  const [sort, setSort] = useState("recommended");
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const regions = [...new Set(hotels.map((hotel) => hotel.location))].sort();

  useEffect(() => {
    loadHotels()
      .then(setHotels)
      .catch(() => setError("The hotel API is unavailable right now."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => setPage(1), [search, region, sort]);

  const results = useMemo(() => {
    let matches = [...hotels];
    const query = search.trim().toLowerCase();
    if (query) {
      matches = matches.filter((hotel) =>
        [hotel.name, hotel.location, hotel.country, hotel.tag]
          .join(" ")
          .toLowerCase()
          .includes(query),
      );
    }
    if (region !== "all") matches = matches.filter((hotel) => hotel.location === region);
    if (sort === "low") matches.sort((a, b) => a.price - b.price);
    if (sort === "high") matches.sort((a, b) => b.price - a.price);
    if (sort === "rating") matches.sort((a, b) => b.rating - a.rating);
    return matches;
  }, [hotels, search, region, sort]);
  const totalPages = Math.ceil(results.length / PAGE_SIZE);
  const visibleHotels = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function resetFilters() {
    setSearch("");
    setRegion("all");
    setSort("recommended");
  }

  return (
    <main className="min-h-[70vh]">
      <section className="mx-auto w-[min(1180px,calc(100%-48px))] pb-14 pt-24 max-sm:w-[calc(100%-30px)] max-sm:pb-10 max-sm:pt-20">
        <span className="mb-4 block text-xs font-extrabold uppercase tracking-[.14em] text-[#d94c23]">The full collection</span>
        <h1 className="mb-4 font-[Georgia] text-[clamp(3.2rem,6vw,5.8rem)] font-normal leading-[.92] tracking-[-.055em]">Find your kind of place.</h1>
        <p className="text-[#68726d]">Every hotel from the live collection, ready to search and compare.</p>
      </section>
      <section className="mx-auto w-[min(1180px,calc(100%-48px))] pb-28 max-sm:w-[calc(100%-30px)]">
        <div className="mb-5 grid overflow-hidden rounded-lg border border-[#deded5] bg-[#fffefa] md:grid-cols-[minmax(280px,1fr)_210px_210px]">
          <label className="flex min-w-0 items-center gap-2.5 border-b border-[#deded5] px-4 md:border-b-0 md:border-r">
            <FiSearch className="shrink-0 text-[#f2673a]" />
            <span className="sr-only">Search stays</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by hotel, city, or mood"
              className="w-full min-w-0 border-0 bg-transparent py-4 text-sm outline-none"
            />
          </label>
          <label className="flex min-w-0 items-center gap-2.5 border-b border-[#deded5] px-4 md:border-b-0 md:border-r">
            <FiSliders className="shrink-0 text-[#f2673a]" />
              <span className="sr-only">Filter by location</span>
            <select className="w-full min-w-0 border-0 bg-transparent py-4 text-sm outline-none" value={region} onChange={(event) => setRegion(event.target.value)}>
              <option value="all">All locations</option>
              {regions.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="flex min-w-0 items-center px-4">
            <span className="sr-only">Sort stays</span>
            <select className="w-full min-w-0 border-0 bg-transparent py-4 text-sm outline-none" value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="recommended">Recommended</option>
              <option value="rating">Guest rating</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
        </div>
        <div className="mb-6 flex items-center justify-between px-0.5 text-xs text-[#68726d]">
          <span>{results.length} {results.length === 1 ? "stay" : "stays"}</span>
          {(search || region !== "all" || sort !== "recommended") && (
            <button className="border-0 border-b border-current bg-transparent font-bold" onClick={resetFilters}>Clear filters</button>
          )}
        </div>
        {loading ? (
          <div className="grid min-h-64 place-items-center text-sm text-[#68726d]">Loading all hotels from the API…</div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center px-5 py-24 text-center">
            <span className="mb-4 text-xs font-extrabold uppercase tracking-[.12em] text-[#d94c23]">Connection problem</span>
            <h2 className="mb-3 font-[Georgia] text-[clamp(2.2rem,5vw,4rem)] font-normal tracking-[-.04em]">We couldn’t reach the hotel API.</h2>
            <p className="mb-7 text-[#68726d]">{error}</p>
            <button className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#1d3a32] px-5 py-3 text-sm font-bold text-white" onClick={() => window.location.reload()}>Try again</button>
          </div>
        ) : results.length ? (
          <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleHotels.map((hotel) => <HotelCard key={hotel.id} hotel={hotel} />)}
          </div>
          <div className="mt-12 flex items-center justify-center gap-5">
            <button className="rounded-md border border-[#deded5] bg-[#fffefa] px-4 py-2.5 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-40" disabled={page === 1} onClick={() => setPage((value) => value - 1)}>Previous</button>
            <span className="text-xs text-[#68726d]">Page {page} of {totalPages}</span>
            <button className="rounded-md border border-[#deded5] bg-[#fffefa] px-4 py-2.5 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-40" disabled={page === totalPages} onClick={() => setPage((value) => value + 1)}>Next</button>
          </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center px-5 py-24 text-center">
            <span className="mb-4 text-xs font-extrabold uppercase tracking-[.12em] text-[#d94c23]">No matches</span>
            <h2 className="mb-3 font-[Georgia] text-[clamp(2.2rem,5vw,4rem)] font-normal tracking-[-.04em]">That place is hiding from us.</h2>
            <p className="mb-7 text-[#68726d]">Try another city, country, or a broader search.</p>
            <button className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#1d3a32] px-5 py-3 text-sm font-bold text-white" onClick={resetFilters}>Show all stays</button>
          </div>
        )}
      </section>
    </main>
  );
}
