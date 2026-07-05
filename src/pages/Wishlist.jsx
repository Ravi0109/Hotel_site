import { useState } from "react";
import HotelCard from "../components/HotelCard";

export default function Wishlist() {

  const [wishlist, setWishlist] = useState(
    JSON.parse(localStorage.getItem("wishlist")) || []
  );

  function removeHotel(id) {

    const updated = wishlist.filter((hotel) => hotel.id !== id);

    setWishlist(updated);

    localStorage.setItem("wishlist", JSON.stringify(updated));

  }

  if (wishlist.length === 0) {

    return (

      <div className="bg-black min-h-screen flex flex-col justify-center items-center">

        <h1 className="text-5xl text-yellow-400">

          ❤️ Wishlist Empty

        </h1>

        <p className="text-gray-400 mt-5">

          Add your favourite hotels.

        </p>

      </div>

    );

  }

  return (

    <div className="bg-black min-h-screen">

      <h1 className="text-center text-5xl text-yellow-400 py-10">

        My Wishlist

      </h1>

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 px-8">

        {wishlist.map((hotel) => (

          <div key={hotel.id} className="relative">

            <HotelCard hotel={hotel} />

            <button

              onClick={() => removeHotel(hotel.id)}

              className="absolute top-3 right-3 bg-red-600 text-white px-4 py-2 rounded"

            >

              Remove

            </button>

          </div>

        ))}

      </div>

    </div>

  );

}