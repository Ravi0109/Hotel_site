import { useState } from "react";
import { FiArrowRight, FiCheck, FiMail, FiMapPin, FiMessageCircle } from "react-icons/fi";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export function About() {
  return (
    <main className="min-h-[70vh]">
      <section className="mx-auto w-[min(1180px,calc(100%-48px))] pb-20 pt-28 text-center max-sm:w-[calc(100%-30px)]">
        <span className="mb-5 block text-xs font-extrabold uppercase tracking-[.14em] text-[#d94c23]">Our point of view</span>
        <h1 className="mx-auto mb-6 max-w-5xl font-[Georgia] text-[clamp(3.5rem,7vw,6.7rem)] font-normal leading-[.92] tracking-[-.055em]">Good trips begin with<br /><em className="font-normal text-[#d94c23]">a good place to wake up.</em></h1>
        <p className="mx-auto max-w-2xl leading-7 text-[#68726d]">
          StayFinder is a small, independent hotel guide built around one
          belief: finding somewhere special should feel inspiring, not exhausting.
        </p>
      </section>
      <section className="mx-auto w-[min(1180px,calc(100%-48px))] max-sm:w-[calc(100%-30px)]">
        <img
          src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=85"
          alt="Warm and considered hotel lounge"
          className="h-[570px] w-full rounded-2xl object-cover max-sm:h-[390px]"
        />
      </section>
      <section className="mx-auto grid w-[min(1180px,calc(100%-48px))] gap-12 py-28 lg:grid-cols-[.8fr_1.2fr] lg:gap-20 max-sm:w-[calc(100%-30px)] max-sm:py-20">
        <div>
          <span className="mb-4 block text-xs font-extrabold uppercase tracking-[.14em] text-[#d94c23]">Our standard</span>
          <h2 className="font-[Georgia] text-[clamp(2.3rem,4vw,4rem)] font-normal leading-none tracking-[-.045em]">Fewer places.<br />Stronger reasons.</h2>
        </div>
        <div className="grid">
          {[
            ["A sense of place", "Hotels should belong to their surroundings, not erase them."],
            ["People over polish", "Warm, attentive hospitality matters more than a marble lobby."],
            ["Details that endure", "We look for thoughtful design, comfort, and genuine character."],
          ].map(([title, copy]) => (
            <article className="grid grid-cols-[25px_1fr] gap-4 border-t border-[#deded5] py-6" key={title}>
              <FiCheck className="mt-1 text-[#f2673a]" />
              <div><h3 className="mb-2 font-[Georgia] text-xl font-normal">{title}</h3><p className="text-sm leading-6 text-[#68726d]">{copy}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-[#1d3a32] py-24 text-center text-white">
        <div className="mx-auto w-[min(1180px,calc(100%-48px))] max-sm:w-[calc(100%-30px)]">
          <span className="mb-5 block text-xs font-extrabold uppercase tracking-[.14em] text-[#ffd8c7]">Start somewhere lovely</span>
          <h2 className="mb-9 font-[Georgia] text-[clamp(3rem,6vw,5.5rem)] font-normal leading-none tracking-[-.045em]">Your next favorite place<br />might be one click away.</h2>
          <Link className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#fffefa] px-5 py-3 text-sm font-bold text-[#1d3a32]" to="/hotels">Browse the collection <FiArrowRight /></Link>
        </div>
      </section>
    </main>
  );
}

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", topic: "Trip planning", message: "" });

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submit(event) {
    event.preventDefault();
    toast.success("Message received — thank you!");
    setForm({ name: "", email: "", topic: "Trip planning", message: "" });
  }

  return (
    <main className="min-h-[70vh]">
      <section className="mx-auto grid w-[min(1180px,calc(100%-48px))] items-center gap-12 py-28 lg:grid-cols-[.8fr_1.2fr] lg:gap-24 max-sm:w-[calc(100%-30px)] max-sm:py-20">
        <div>
          <span className="mb-5 block text-xs font-extrabold uppercase tracking-[.14em] text-[#d94c23]">Say hello</span>
          <h1 className="mb-6 font-[Georgia] text-[clamp(3.5rem,6vw,5.7rem)] font-normal leading-[.92] tracking-[-.055em]">We’re here to help.</h1>
          <p className="leading-7 text-[#68726d]">Questions, suggestions, or a wonderful hotel we should know about? Send us a note.</p>
          <div className="mt-10 grid gap-5">
            <a className="flex items-center gap-3.5" href="mailto:hello@stayfinder.example"><FiMail className="text-xl text-[#f2673a]" /><span className="grid text-xs text-[#68726d]">Email us<strong className="text-sm text-[#17201d]">hello@stayfinder.example</strong></span></a>
            <div className="flex items-center gap-3.5"><FiMapPin className="text-xl text-[#f2673a]" /><span className="grid text-xs text-[#68726d]">Based in<strong className="text-sm text-[#17201d]">New Delhi, India</strong></span></div>
            <div className="flex items-center gap-3.5"><FiMessageCircle className="text-xl text-[#f2673a]" /><span className="grid text-xs text-[#68726d]">Typical reply<strong className="text-sm text-[#17201d]">Within one working day</strong></span></div>
          </div>
        </div>
        <form className="grid gap-5 rounded-xl border border-[#deded5] bg-[#fffefa] p-6 shadow-[0_20px_55px_rgba(29,58,50,.07)] sm:p-10 [&_label]:grid [&_label]:gap-2 [&_label]:text-xs [&_label]:font-bold [&_label]:text-[#4d5752] [&_input]:rounded-md [&_input]:border [&_input]:border-[#d8d8cf] [&_input]:bg-[#fbfaf6] [&_input]:px-3.5 [&_input]:py-3 [&_input]:text-sm [&_input]:font-normal [&_input]:outline-none [&_select]:rounded-md [&_select]:border [&_select]:border-[#d8d8cf] [&_select]:bg-[#fbfaf6] [&_select]:px-3.5 [&_select]:py-3 [&_select]:text-sm [&_select]:font-normal [&_textarea]:resize-y [&_textarea]:rounded-md [&_textarea]:border [&_textarea]:border-[#d8d8cf] [&_textarea]:bg-[#fbfaf6] [&_textarea]:px-3.5 [&_textarea]:py-3 [&_textarea]:text-sm [&_textarea]:font-normal [&_textarea]:outline-none" onSubmit={submit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>Your name<input name="name" value={form.name} onChange={update} required /></label>
            <label>Email address<input type="email" name="email" value={form.email} onChange={update} required /></label>
          </div>
          <label>What can we help with?
            <select name="topic" value={form.topic} onChange={update}>
              <option>Trip planning</option>
              <option>Suggest a hotel</option>
              <option>Booking question</option>
              <option>Something else</option>
            </select>
          </label>
          <label>Your message<textarea name="message" rows="6" value={form.message} onChange={update} required /></label>
          <button className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#f2673a] px-5 py-3 text-sm font-bold text-white hover:bg-[#d94c23]">Send message <FiArrowRight /></button>
        </form>
      </section>
    </main>
  );
}
