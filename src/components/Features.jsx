import { FaBed, FaUtensils, FaWifi, FaSwimmingPool } from "react-icons/fa";

const features = [
  {
    icon: <FaBed size={40} />,
    title: "Luxury Rooms",
    desc: "Premium rooms with modern interiors.",
  },
  {
    icon: <FaUtensils size={40} />,
    title: "Fine Dining",
    desc: "Experience world-class cuisines.",
  },
  {
    icon: <FaWifi size={40} />,
    title: "Free WiFi",
    desc: "Unlimited high-speed internet.",
  },
  {
    icon: <FaSwimmingPool size={40} />,
    title: "Infinity Pool",
    desc: "Relax with breathtaking views.",
  },
];

export default function Features() {
  return (
    <section className="bg-black py-20">

      <h2 className="text-center text-4xl font-bold text-yellow-400 mb-14">
        Why Choose Us
      </h2>

      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 px-8">

        {features.map((item, index) => (
          <div
            key={index}
            className="bg-gray-900 p-8 rounded-xl text-center border border-yellow-500 hover:scale-105 transition"
          >
            <div className="text-yellow-400 flex justify-center mb-5">
              {item.icon}
            </div>

            <h3 className="text-white text-2xl font-semibold">
              {item.title}
            </h3>

            <p className="text-gray-400 mt-3">
              {item.desc}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}