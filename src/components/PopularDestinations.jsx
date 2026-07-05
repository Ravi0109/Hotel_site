const places = [
  {
    name: "Goa",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800"
  },
  {
    name: "Maldives",
    image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800"
  },
  {
    name: "Dubai",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800"
  },
  {
    name: "Manali",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800"
  }
];

export default function PopularDestinations() {
  return (
    <section className="bg-black py-20">

      <h2 className="text-4xl font-bold text-yellow-400 text-center mb-12">
        Popular Destinations
      </h2>

      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 px-8">

        {places.map((place) => (

          <div
            key={place.name}
            className="rounded-xl overflow-hidden relative group cursor-pointer"
          >

            <img
              src={place.image}
              className="h-72 w-full object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">

              <h3 className="text-white text-3xl font-bold">

                {place.name}

              </h3>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}