import { useEffect, useMemo, useState } from "react";
import { FiArrowLeft, FiCalendar, FiCheckCircle, FiMapPin } from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import { formatPrice, loadHotel } from "../data/api";

const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

export default function Reserve() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [complete, setComplete] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    checkIn: "",
    checkOut: "",
    guests: "2",
  });

  const nights = useMemo(() => {
    if (!form.checkIn || !form.checkOut) return 0;
    return Math.max(0, Math.ceil((new Date(form.checkOut) - new Date(form.checkIn)) / 86400000));
  }, [form.checkIn, form.checkOut]);

  useEffect(() => {
    loadHotel(id)
      .then(setHotel)
      .catch(() => setError("We couldn’t load this hotel from the API."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <main className="mx-auto grid min-h-[68vh] w-[min(1180px,calc(100%-48px))] place-items-center text-sm text-[#68726d]">Loading booking details…</main>;

  if (error || !hotel) {
    return (
      <main className="mx-auto flex min-h-[68vh] w-[min(1180px,calc(100%-48px))] flex-col items-center justify-center text-center">
        <h1 className="mb-3 font-[Georgia] text-6xl font-normal">Stay not found.</h1>
        <p className="mb-7 text-[#68726d]">{error}</p>
        <Link className="rounded-lg bg-[#1d3a32] px-5 py-3 text-sm font-bold text-white" to="/hotels">Browse stays</Link>
      </main>
    );
  }

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function confirm(event) {
    event.preventDefault();
    if (!nights) return;
    const booking = { id: crypto.randomUUID(), hotelId: hotel.id, ...form, nights };
    const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    localStorage.setItem("bookings", JSON.stringify([...bookings, booking]));
    setComplete(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (complete) {
    return (
      <main className="mx-auto flex min-h-[68vh] w-[min(1180px,calc(100%-48px))] flex-col items-center justify-center px-5 text-center">
        <FiCheckCircle className="mb-5 text-6xl text-[#f2673a]" />
        <span className="mb-4 text-xs font-extrabold uppercase tracking-[.14em] text-[#d94c23]">Request confirmed</span>
        <h1 className="mb-5 max-w-3xl font-[Georgia] text-[clamp(3rem,6vw,5.7rem)] font-normal leading-none tracking-[-.055em]">You’re going to {hotel.location}.</h1>
        <p className="mb-6 max-w-2xl leading-7 text-[#68726d]">
          A demo confirmation has been created for {form.name}. In a live product,
          booking details would be sent to {form.email}.
        </p>
        <div className="mb-7 flex w-full max-w-md items-center gap-4 rounded-lg border border-[#deded5] bg-[#fffefa] p-3 text-left">
          <img className="h-[68px] w-[88px] rounded-md object-cover" src={hotel.thumbnail} alt="" />
          <div className="grid gap-1"><strong>{hotel.name}</strong><span className="text-xs text-[#68726d]">{form.checkIn} → {form.checkOut} · {nights} nights</span></div>
        </div>
        <Link className="rounded-lg bg-[#1d3a32] px-5 py-3 text-sm font-bold text-white" to="/hotels">Explore another stay</Link>
      </main>
    );
  }

  return (
    <main className="min-h-[70vh] pb-28 pt-6">
      <div className="mx-auto flex w-[min(1180px,calc(100%-48px))] items-center py-4 text-sm font-bold text-[#68726d] max-sm:w-[calc(100%-30px)]">
        <Link className="flex items-center gap-2" to={`/hotel/${hotel.id}`}><FiArrowLeft /> Back to {hotel.name}</Link>
      </div>
      <section className="mx-auto grid w-[min(1180px,calc(100%-48px))] items-start gap-12 pt-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-24 max-sm:w-[calc(100%-30px)]">
        <div>
          <span className="mb-5 block text-xs font-extrabold uppercase tracking-[.14em] text-[#d94c23]">Booking request</span>
          <h1 className="mb-6 font-[Georgia] text-[clamp(3.5rem,6vw,5.7rem)] font-normal leading-[.92] tracking-[-.055em]">Plan your stay.</h1>
          <p className="leading-7 text-[#68726d]">This frontend demo stores your booking only in this browser. No payment is taken.</p>
          <div className="mt-9 flex items-center gap-4 border-t border-[#deded5] pt-6">
            <img className="h-20 w-28 rounded-lg object-cover" src={hotel.thumbnail} alt={hotel.name} />
            <div className="grid gap-1">
              <strong className="font-[Georgia] text-lg">{hotel.name}</strong>
              <span className="flex items-center gap-1 text-xs text-[#68726d]"><FiMapPin /> {hotel.location}</span>
              <span className="text-xs text-[#68726d]">{formatPrice(hotel.price)} / night</span>
            </div>
          </div>
        </div>
        <form className="grid gap-5 rounded-xl border border-[#deded5] bg-[#fffefa] p-6 shadow-[0_20px_55px_rgba(29,58,50,.07)] sm:p-10 [&_label]:grid [&_label]:gap-2 [&_label]:text-xs [&_label]:font-bold [&_label]:text-[#4d5752] [&_input]:w-full [&_input]:rounded-md [&_input]:border [&_input]:border-[#d8d8cf] [&_input]:bg-[#fbfaf6] [&_input]:px-3.5 [&_input]:py-3 [&_input]:text-sm [&_input]:font-normal [&_input]:outline-none focus:[&_input]:border-[#f2673a] [&_select]:w-full [&_select]:rounded-md [&_select]:border [&_select]:border-[#d8d8cf] [&_select]:bg-[#fbfaf6] [&_select]:px-3.5 [&_select]:py-3 [&_select]:text-sm [&_select]:font-normal [&_select]:outline-none" onSubmit={confirm}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>Full name<input name="name" value={form.name} onChange={update} required /></label>
            <label>Email address<input type="email" name="email" value={form.email} onChange={update} required /></label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>Check in<input type="date" name="checkIn" min={tomorrow} value={form.checkIn} onChange={update} required /></label>
            <label>Check out<input type="date" name="checkOut" min={form.checkIn || tomorrow} value={form.checkOut} onChange={update} required /></label>
          </div>
          <label>Guests
            <select name="guests" value={form.guests} onChange={update}>
              {[1, 2, 3, 4, 5, 6].map((count) => <option key={count} value={count}>{count} {count === 1 ? "guest" : "guests"}</option>)}
            </select>
          </label>
          {form.checkIn && form.checkOut && !nights && <p className="-mt-2 text-xs text-red-700">Check-out must be after check-in.</p>}
          <div className="flex items-center justify-between border-t border-[#deded5] pb-1 pt-5">
            <span className="flex items-center gap-2 text-sm text-[#68726d]"><FiCalendar /> {nights || "—"} {nights === 1 ? "night" : "nights"}</span>
            <strong>{nights ? formatPrice(nights * hotel.price) : "Select dates"}</strong>
          </div>
          <button className="min-h-12 w-full rounded-lg bg-[#f2673a] px-5 py-3 text-sm font-bold text-white hover:bg-[#d94c23] disabled:cursor-not-allowed disabled:opacity-50" disabled={!nights}>Confirm booking request</button>
        </form>
      </section>
    </main>
  );
}
