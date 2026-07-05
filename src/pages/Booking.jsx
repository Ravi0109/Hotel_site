import { toast } from "react-toastify";
export default function Booking() {
  return (
    <div className="bg-black min-h-screen text-white flex justify-center items-center">

      <div className="bg-gray-900 p-10 rounded-xl w-[500px]">

        <h1 className="text-4xl text-yellow-400 text-center mb-8">
          Book Your Stay
        </h1>

        <form className="space-y-5"
        onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 rounded bg-gray-800 outline-none"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded bg-gray-800 outline-none"
          />

          <input
            type="date"
            className="w-full p-3 rounded bg-gray-800 outline-none"
          />

          <input
            type="date"
            className="w-full p-3 rounded bg-gray-800 outline-none"
          />

          <input
            type="number"
            placeholder="Guests"
            className="w-full p-3 rounded bg-gray-800 outline-none"
          />

          <button
            className="w-full bg-yellow-400 text-black py-3 rounded-lg font-semibold hover:bg-yellow-300"
          >
            Confirm Booking
          </button>
          

        </form>

      </div>

    </div>
  );
}
function handleSubmit(e){

e.preventDefault();

toast.success("Booking Confirmed 🎉");

}