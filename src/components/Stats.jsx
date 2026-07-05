export default function Stats() {

  const stats = [
    { number: "500+", title: "Luxury Hotels" },
    { number: "20K+", title: "Happy Guests" },
    { number: "100+", title: "Cities" },
    { number: "24/7", title: "Support" },
  ];

  return (
    <section className="bg-gray-950 py-20">

      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 text-center">

        {stats.map((item) => (

          <div key={item.title}>

            <h2 className="text-5xl font-bold text-yellow-400">
              {item.number}
            </h2>

            <p className="text-gray-300 mt-3 text-lg">
              {item.title}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}