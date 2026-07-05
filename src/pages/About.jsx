import {
  FaHotel,
  FaUsers,
  FaAward,
  FaGlobe,
} from "react-icons/fa";

export default function About() {
  return (
    <div className="bg-black text-white min-h-screen">

      {/* Hero */}
      <section className="py-20 text-center bg-gradient-to-r from-black via-gray-900 to-black">

        <h1 className="text-6xl font-bold text-yellow-400">
          About StayFinder
        </h1>

        <p className="max-w-3xl mx-auto mt-6 text-gray-300 text-lg">
          StayFinder is a luxury hotel booking platform that helps travelers
          discover premium hotels, resorts and unforgettable experiences
          around the world.
        </p>

      </section>

      {/* Mission */}
      <section className="max-w-7xl mx-auto py-20 px-6">

        <div className="grid md:grid-cols-2 gap-12">

          <div>

            <h2 className="text-4xl font-bold text-yellow-400 mb-6">
              Our Mission
            </h2>

            <p className="text-gray-300 leading-8">
              Our mission is to provide a seamless hotel booking experience
              with luxury, affordability and customer satisfaction.
            </p>

          </div>

          <div>

            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900"
              className="rounded-xl shadow-xl"
            />

          </div>

        </div>

      </section>

      {/* Stats */}

      <section className="bg-gray-900 py-20">

        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">

          <div>

            <FaHotel className="mx-auto text-5xl text-yellow-400"/>

            <h2 className="text-4xl mt-4 font-bold">
              500+
            </h2>

            <p className="text-gray-400">
              Luxury Hotels
            </p>

          </div>

          <div>

            <FaUsers className="mx-auto text-5xl text-yellow-400"/>

            <h2 className="text-4xl mt-4 font-bold">
              20K+
            </h2>

            <p className="text-gray-400">
              Happy Customers
            </p>

          </div>

          <div>

            <FaAward className="mx-auto text-5xl text-yellow-400"/>

            <h2 className="text-4xl mt-4 font-bold">
              50+
            </h2>

            <p className="text-gray-400">
              Awards
            </p>

          </div>

          <div>

            <FaGlobe className="mx-auto text-5xl text-yellow-400"/>

            <h2 className="text-4xl mt-4 font-bold">
              100+
            </h2>

            <p className="text-gray-400">
              Cities
            </p>

          </div>

        </div>

      </section>

    

      <section className="py-20">

        <h2 className="text-center text-5xl text-yellow-400 mb-12">
          Meet Our Team
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">

          {[
            {
              name: "Ravi kant",
              role: "Founder"
            },
            {
              name: "Ravi kant",
              role: "Manager"
            },
           
          ].map((member) => (

            <div
              key={member.name}
              className="bg-gray-900 rounded-xl p-8 text-center hover:scale-105 transition"
            >

              <img
                src={`https://ui-avatars.com/api/?name=${member.name}&background=000000&color=D4AF37&size=256`}
                className="w-36 h-36 rounded-full mx-auto"
              />

              <h3 className="text-2xl mt-6 font-bold">
                {member.name}
              </h3>

              <p className="text-yellow-400">
                {member.role}
              </p>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}