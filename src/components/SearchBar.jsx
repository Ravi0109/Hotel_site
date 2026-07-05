import { FaSearch } from "react-icons/fa";

export default function SearchBar({

    search,

    setSearch

}) {

    return (

        <div className="max-w-xl mx-auto">

            <div className="flex items-center bg-gray-900 border border-yellow-500 rounded-lg">

                <FaSearch className="text-yellow-400 ml-5"/>

                <input

                    value={search}

                    onChange={(e)=>setSearch(e.target.value)}

                    placeholder="Search Hotels..."

                    className="w-full bg-transparent text-white px-5 py-4 outline-none"

                />

            </div>

        </div>

    );

}