import { useEffect, useState } from "react";
import { FiArrowLeft, FiCheck, FiHeart, FiMapPin, FiStar } from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import HotelCard from "../components/HotelCard";
import { formatPrice, loadHotel, loadHotels } from "../data/api";

function readWishlist() {
  try {
    return JSON.parse(localStorage.getItem("wishlist") || "[]");
  } catch {
    return [];
  }
}

export default function Stay() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(() => readWishlist().some((item) => item.id === id));

  useEffect(() => {
    setLoading(true);
    setError("");
    Promise.all([loadHotel(id), loadHotels()])
      .then(([item, all]) => {
        setHotel(item);
        setRelated(all.filter((hotelItem) => hotelItem.id !== String(id)).slice(0, 3));
      })
      .catch(() => setError("We couldn’t load this hotel from the API."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <main className="mx-auto grid min-h-[68vh] w-[min(1180px,calc(100%-48px))] place-items-center text-sm text-[#68726d]">Loading hotel details…</main>;

  if (error || !hotel) {
    return (
      <main className="mx-auto flex min-h-[68vh] w-[min(1180px,calc(100%-48px))] flex-col items-center justify-center px-5 text-center">
        <span className="mb-4 text-xs font-extrabold uppercase tracking-[.12em] text-[#d94c23]">Hotel unavailable</span>
        <h1 className="mb-3 font-[Georgia] text-[clamp(2.2rem,5vw,4rem)] font-normal">We couldn’t find that stay.</h1>
        <p className="mb-7 text-[#68726d]">{error || "It may have checked out of the collection."}</p>
        <Link className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#1d3a32] px-5 py-3 text-sm font-bold text-white" to="/hotels"><FiArrowLeft /> Browse all stays</Link>
      </main>
    );
  }

  function toggleSaved() {
    const current = readWishlist();
    const exists = current.some((item) => item.id === hotel.id);
    const next = exists
      ? current.filter((item) => item.id !== hotel.id)
      : [...current, hotel];
    localStorage.setItem("wishlist", JSON.stringify(next));
    setSaved(!exists);
    window.dispatchEvent(new Event("wishlist-updated"));
    toast.success(exists ? "Removed from saved stays" : "Saved for later");
  }

  return (
    <main className="min-h-[70vh] pt-8">
      <div className="mx-auto flex w-[min(1180px,calc(100%-48px))] items-center justify-between py-4 text-sm font-bold text-[#68726d] max-sm:w-[calc(100%-30px)]">
        <Link className="flex items-center gap-2" to="/hotels"><FiArrowLeft /> Back to all stays</Link>
        <button onClick={toggleSaved} className={`flex items-center gap-2 border-0 bg-transparent ${saved ? "text-[#d94c23]" : ""}`}>
          <FiHeart /> {saved ? "Saved" : "Save stay"}
        </button>
      </div>
      <section className="mx-auto grid w-[min(1180px,calc(100%-48px))] overflow-hidden rounded-2xl border border-[#deded5] bg-[#fffefa] lg:grid-cols-[1.2fr_.8fr] max-sm:w-[calc(100%-30px)]">
        <div className="relative min-h-[380px] sm:min-h-[540px] lg:min-h-[650px]">
          <img className="h-full w-full object-cover" src={hotel.thumbnail} alt={hotel.name} />
          <span className="absolute left-5 top-5 rounded-full bg-[#fffefa] px-3 py-2 text-xs font-bold">{hotel.tag}</span>
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-12 lg:p-14">
          <div className="mb-5 flex flex-wrap gap-4 text-xs text-[#68726d]">
            <span className="flex items-center gap-1.5"><FiMapPin className="text-[#f2673a]" /> {hotel.location}</span>
            <span className="flex items-center gap-1.5"><FiStar className="text-[#f2673a]" /> {hotel.rating} guest rating</span>
          </div>
          <h1 className="mb-6 font-[Georgia] text-[clamp(3.2rem,5vw,5.4rem)] font-normal leading-[.95] tracking-[-.055em]">{hotel.name}</h1>
          <p className="mb-7 leading-7 text-[#68726d]">{hotel.description}</p>
          <div className="mb-9 grid grid-cols-2 gap-3">
            {hotel.amenities.map((item) => <span className="flex items-center gap-2 text-xs" key={item}><FiCheck className="text-[#f2673a]" /> {item}</span>)}
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-[#deded5] pt-6 max-sm:flex-col max-sm:items-stretch">
            <div><strong className="block text-xl">{formatPrice(hotel.price)}</strong><span className="text-xs text-[#68726d]">per night</span></div>
            <Link className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#f2673a] px-5 py-3 text-sm font-bold text-white hover:bg-[#d94c23]" to={`/booking/${hotel.id}`}>Check availability</Link>
          </div>
          <p className="mt-3 text-xs text-[#68726d]">Free cancellation within 24 hours · No payment today</p>
        </div>
      </section>
      <section className="mx-auto w-[min(1180px,calc(100%-48px))] py-28 max-sm:w-[calc(100%-30px)] max-sm:py-20">
        <div className="mb-10">
          <div>
            <span className="mb-3 block text-xs font-extrabold uppercase tracking-[.14em] text-[#d94c23]">Keep exploring</span>
            <h2 className="font-[Georgia] text-[clamp(2.3rem,4vw,4rem)] font-normal leading-none">You might also like</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => <HotelCard key={item.id} hotel={item} />)}
        </div>
      </section>
    </main>
  );
}
