import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      className="h-screen bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600&auto=format&fit=crop')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-6">

        <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">
          Luxury
          <span className="text-yellow-400"> Redefined</span>
        </h1>

        <p className="text-gray-300 mt-6 text-xl max-w-3xl">
          Discover the world's most luxurious hotels, resorts and premium stays.
        </p>

        <Link to="/hotels">
          <button className="mt-10 bg-yellow-400 text-black px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-300 transition">
            Explore Hotels
          </button>
        </Link>

      </div>
    </section>
  );
}