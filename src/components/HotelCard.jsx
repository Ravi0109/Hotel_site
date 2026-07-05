import StarRating from "./StarRating";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";


export default function HotelCard({ hotel }) {
    console.log("HOTEL CARD RENDER");
    function addWishlist() {

        let wishlist =
            JSON.parse(localStorage.getItem("wishlist")) || [];

        const exists = wishlist.find(
            (item) => item.id === hotel.id
        );

        if (exists) {
            toast.warning("Already in Wishlist ❤️");
            return;
        }

        wishlist.push(hotel);

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );

        toast.success("Added To Wishlist ❤️");
    }

    return (
        <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-gray-800 hover:border-yellow-400 hover:shadow-yellow-500/20 transition duration-300">

            {/* Hotel Image */}
            <img
                src={hotel.thumbnail}
                alt={hotel.name}
                className="w-full h-60 object-cover"
            />

            {/* Content */}
            <div className="p-5">

                {/* Hotel Name */}
                <h2 className="text-2xl font-bold text-white">
                    {hotel.name}
                </h2>

                {/* Description */}
                <p className="text-gray-400 mt-3">
                    {hotel.description
                        ? hotel.description.slice(0, 100) + "..."
                        : "No description available"}
                </p>

                {/* Location */}
                <p className="text-gray-500 mt-3">
                    📍 {hotel.location}
                </p>

                {/* Rating + Price */}
                <div className="flex justify-between items-center mt-5">

                    <StarRating rating={hotel.rating} />

                    <span className="text-yellow-400 text-xl font-bold">
                        ₹ {hotel.price}
                    </span>

                </div>

                {/* Wishlist Button */}
                <button
                    onClick={addWishlist}
                    className="w-full mt-6 bg-yellow-400 text-black py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
                >
                    ❤️ Move To Wishlist
                </button>


                {/* View Details Button */}
                <Link to={`/hotel/${hotel.id}`}>
                    <button
                        className="w-full mt-3 border border-yellow-400 text-yellow-400 py-3 rounded-lg hover:bg-yellow-400 hover:text-black transition"
                    >
                        View Details
                    </button>
                </Link>

            </div>
        </div>
    );
}