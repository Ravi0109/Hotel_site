import { useState } from "react";
import { FiArrowUpRight, FiHeart, FiMapPin, FiStar, FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { formatPrice } from "../data/api";

function readWishlist() {
  try {
    return JSON.parse(localStorage.getItem("wishlist") || "[]");
  } catch {
    return [];
  }
}

export default function HotelCard({ hotel, onRemove }) {
  const [saved, setSaved] = useState(() =>
    readWishlist().some((item) => item.id === hotel.id),
  );

  function toggleSaved() {
    const current = readWishlist();
    const isSaved = current.some((item) => item.id === hotel.id);
    const next = isSaved
      ? current.filter((item) => item.id !== hotel.id)
      : [...current, hotel];
    localStorage.setItem("wishlist", JSON.stringify(next));
    setSaved(!isSaved);
    window.dispatchEvent(new Event("wishlist-updated"));
    if (isSaved) onRemove?.(hotel.id);
    toast.success(isSaved ? "Removed from saved stays" : "Saved for later");
  }

  return (
    <article className="group relative min-w-0 overflow-hidden rounded-xl border border-[#deded5] bg-[#fffefa] transition duration-200 hover:-translate-y-1 hover:shadow-[0_22px_45px_rgba(29,58,50,.1)]">
      <Link to={`/hotel/${hotel.id}`} className="relative block overflow-hidden" aria-label={`View ${hotel.name}`}>
        <img src={hotel.thumbnail} alt={hotel.name} className="h-[260px] w-full object-cover transition duration-500 group-hover:scale-[1.035] max-sm:h-[250px]" loading="lazy" />
        <span className="absolute bottom-3.5 left-3.5 rounded-full bg-[#fffefa]/90 px-2.5 py-1.5 text-[0.7rem] font-bold backdrop-blur-lg">{hotel.tag}</span>
      </Link>
      {!onRemove && (
        <button
          className={`absolute right-3.5 top-3.5 z-10 flex h-10 items-center justify-center gap-2 rounded-full px-3.5 text-[0.7rem] font-extrabold shadow-lg transition ${
            saved ? "bg-[#f2673a] text-white" : "bg-[#fffefa]/95 text-[#17201d] hover:bg-white"
          }`}
          onClick={toggleSaved}
          aria-label={saved ? `Remove ${hotel.name} from saved stays` : `Save ${hotel.name}`}
        >
          <FiHeart />
          <span>{saved ? "Wishlisted" : "Move to wishlist"}</span>
        </button>
      )}
      <div className="p-5">
        <div className="mb-3 flex justify-between gap-3 text-xs text-[#68726d]">
          <span className="flex min-w-0 items-center gap-1"><FiMapPin /> {hotel.location}</span>
          <span className="flex items-center gap-1"><FiStar className="fill-[#f2673a] text-[#f2673a]" /> {hotel.rating}</span>
        </div>
        <h3 className="mb-2 font-[Georgia] text-[1.65rem] font-normal tracking-[-0.035em]">{hotel.name}</h3>
        <p className="mb-5 min-h-12 text-sm leading-6 text-[#68726d]">{hotel.description?.length > 125 ? `${hotel.description.slice(0, 125)}…` : hotel.description}</p>
        <div className="flex items-end justify-between gap-3 border-t border-[#deded5] pt-4 text-xs text-[#68726d]">
          <span><strong className="block text-base text-[#17201d]">{formatPrice(hotel.price)}</strong> / night</span>
          <Link className="flex items-center gap-2 whitespace-nowrap font-bold text-[#d94c23]" to={`/hotel/${hotel.id}`} aria-label={`View ${hotel.name}`}>
            View stay <FiArrowUpRight />
          </Link>
        </div>
        {onRemove && (
          <button className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-lg border border-[#ead8d0] bg-[#fff8f4] px-3.5 py-2.5 text-xs font-extrabold text-[#a43f24] transition hover:border-[#d96a49] hover:bg-[#d95732] hover:text-white" onClick={toggleSaved}>
            <FiTrash2 /> Remove from wishlist
          </button>
        )}
      </div>
    </article>
  );
}
