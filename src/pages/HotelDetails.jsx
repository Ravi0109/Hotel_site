import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import StarRating from "../components/StarRating";
import Loader from "../components/Loader";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
export default function HotelDetails() {

    const { id } = useParams();

    const [hotel, setHotel] = useState(null);

    const [loading, setLoading] = useState(true);

    async function fetchHotel() {

        try {

            const res = await fetch(
                `https://demohotelsapi.pythonanywhere.com/hotels/${id}`
            );

            const data = await res.json();

            setHotel(data);

        }

        catch (err) {

            console.log(err);

        }

        finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        fetchHotel();

    }, [id]);

    function addWishlist() {

        let wishlist =
            JSON.parse(localStorage.getItem("wishlist")) || [];

        const exists =
            wishlist.find(item => item.id === hotel.id);

        if (exists) {

            toast.warning("Already Added ❤️");

            return;

        }

        wishlist.push(hotel);

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );

        toast.success("Added To Wishlist ❤️");

    }

    if (loading) {

        return <Loader />;

    }

    return (

        <div className="bg-black min-h-screen text-white">

            <img
                src={hotel.thumbnail}
                className="w-full h-[500px] object-cover"
                alt={hotel.name}
            />

            <div className="max-w-6xl mx-auto py-10 px-8">

                <h1 className="text-5xl font-bold text-yellow-400">

                    {hotel.name}

                </h1>

                <div className="mt-5">

                    <StarRating rating={hotel.rating} />

                </div>

                <p className="mt-6 text-xl">

                    📍 {hotel.location}

                </p>

                <h2 className="text-4xl text-yellow-400 mt-6">

                    ₹ {hotel.price}

                    <span className="text-xl text-white">

                        {" "} / Night

                    </span>

                </h2>

                <p className="text-gray-300 leading-8 mt-8">

                    {hotel.description}

                </p>

                <h2 className="text-3xl text-yellow-400 mt-12">

                    Amenities

                </h2>

                <div className="grid md:grid-cols-3 gap-5 mt-6">

                    <div className="bg-gray-900 p-5 rounded-lg">
                        🏊 Swimming Pool
                    </div>

                    <div className="bg-gray-900 p-5 rounded-lg">
                        📶 Free WiFi
                    </div>

                    <div className="bg-gray-900 p-5 rounded-lg">
                        🍽 Restaurant
                    </div>

                    <div className="bg-gray-900 p-5 rounded-lg">
                        🚗 Free Parking
                    </div>

                    <div className="bg-gray-900 p-5 rounded-lg">
                        🏋 Gym
                    </div>

                    <div className="bg-gray-900 p-5 rounded-lg">
                        ☕ Breakfast Included
                    </div>

                </div>

                <div className="flex gap-6 mt-12">

                    <button

                        onClick={addWishlist}

                        className="bg-yellow-400 text-black px-8 py-4 rounded-lg hover:bg-yellow-300"

                    >

                        ❤️ Add To Wishlist

                    </button>

                    <Link to={`/booking/${hotel.id}`}>

                        <button
                            className="bg-white text-black px-8 py-4 rounded-lg hover:bg-gray-300"
                        >

                            🛏 Book Now

                        </button>

                    </Link>

                </div>

            </div>

        </div>

    );

}