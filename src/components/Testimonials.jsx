const reviews = [
  {
    name: "Rahul Sharma",
    review: "Amazing experience. Premium rooms and excellent service."
  },
  {
    name: "Priya Verma",
    review: "The best hotel booking website I have ever used."
  },
  {
    name: "John Smith",
    review: "Luxury at an affordable price. Highly recommended!"
  }
];

export default function Testimonials() {
  return (
    <section className="bg-black py-20">

      <h2 className="text-4xl font-bold text-yellow-400 text-center mb-12">
        What Our Guests Say
      </h2>

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 px-8">

        {reviews.map((review) => (

          <div
            key={review.name}
            className="bg-gray-900 p-8 rounded-xl border border-yellow-500"
          >

            <p className="text-gray-300 italic">
              "{review.review}"
            </p>

            <h3 className="text-yellow-400 mt-6 font-bold">
              {review.name}
            </h3>

          </div>

        ))}

      </div>

    </section>
  );
}