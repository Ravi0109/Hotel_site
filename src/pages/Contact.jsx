import { useState } from "react";
import { toast } from "react-toastify";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    toast.success("Message Sent Successfully!");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  }

  return (
    <div className="min-h-screen bg-black text-white py-20">

      <h1 className="text-5xl font-bold text-center text-yellow-400 mb-10">
        Contact Us
      </h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto bg-gray-900 p-8 rounded-xl"
      >

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          className="w-full mb-5 p-3 rounded bg-gray-800 outline-none"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          className="w-full mb-5 p-3 rounded bg-gray-800 outline-none"
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          className="w-full mb-5 p-3 rounded bg-gray-800 outline-none"
          required
        />

        <button
          className="w-full bg-yellow-400 text-black py-3 rounded-lg font-semibold hover:bg-yellow-300"
        >
          Send Message
        </button>

      </form>

    </div>
  );
}