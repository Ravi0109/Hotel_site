import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">

      <div className="max-w-7xl mx-auto py-12 px-8">

        <h2 className="text-3xl font-bold mb-3">
          StayFinder
        </h2>

        <p className="text-gray-400">
          Find the best hotels around the world.
        </p>

        <div className="flex gap-5 mt-5 text-2xl">

          <FaFacebook className="cursor-pointer hover:text-blue-500"/>

          <FaInstagram className="cursor-pointer hover:text-pink-500"/>

          <FaTwitter className="cursor-pointer hover:text-sky-400"/>

        </div>

      </div>

    </footer>
  );
}