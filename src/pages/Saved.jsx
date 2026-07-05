import { useState } from "react";
import { FiArrowRight, FiHeart } from "react-icons/fi";
import { Link } from "react-router-dom";
import HotelCard from "../components/HotelCard";

function getSaved() {
  try {
    return JSON.parse(localStorage.getItem("wishlist") || "[]");
  } catch {
    return [];
  }
}

export default function Saved() {
  const [items, setItems] = useState(getSaved);

  if (!items.length) {
    return (
      <main className="mx-auto flex min-h-[68vh] w-[min(1180px,calc(100%-48px))] flex-col items-center justify-center px-5 text-center">
        <FiHeart className="mb-6 text-5xl text-[#f2673a]" />
        <span className="mb-4 text-xs font-extrabold uppercase tracking-[.12em] text-[#d94c23]">Your wishlist is empty</span>
        <h1 className="mb-3 font-[Georgia] text-[clamp(2.2rem,5vw,4rem)] font-normal tracking-[-.04em]">Save the ones that feel right.</h1>
        <p className="mb-7 text-[#68726d]">Tap the heart on any stay and it will appear here.</p>
        <Link className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#1d3a32] px-5 py-3 text-sm font-bold text-white" to="/hotels">Explore stays <FiArrowRight /></Link>
      </main>
    );
  }

  return (
    <main className="min-h-[70vh]">
      <section className="mx-auto w-[min(1180px,calc(100%-48px))] pb-14 pt-24 max-sm:w-[calc(100%-30px)]">
        <span className="mb-4 block text-xs font-extrabold uppercase tracking-[.14em] text-[#d94c23]">Your collection</span>
        <h1 className="mb-4 font-[Georgia] text-[clamp(3.2rem,6vw,5.8rem)] font-normal leading-[.92] tracking-[-.055em]">My wishlist.</h1>
        <p className="text-[#68726d]">{items.length} {items.length === 1 ? "place" : "places"} worth another look.</p>
      </section>
      <section className="mx-auto w-[min(1180px,calc(100%-48px))] pb-28 max-sm:w-[calc(100%-30px)]">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
              onRemove={(id) => setItems((current) => current.filter((item) => item.id !== id))}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
