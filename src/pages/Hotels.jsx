import { useEffect, useMemo, useState } from "react";

import HotelCard from "../components/HotelCard";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import Loader from "../components/Loader";

export default function Hotels() {

  const PAGE_SIZE = 33;

  const [hotels, setHotels] = useState([]);

  const [current, setCurrent] = useState(0);

  const [totalCount, setTotalCount] = useState(0);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [sort, setSort] = useState("");

  const url = `https://demohotelsapi.pythonanywhere.com/hotels?limit=${PAGE_SIZE}&skip=${current * PAGE_SIZE}`;

  async function fetchHotels() {

    try {

      setLoading(true);

      const res = await fetch(url);

      const data = await res.json();

      setHotels(data.data);

      setTotalCount(data.count);

    }

    catch (err) {

      console.log(err);

    }

    finally {

      setLoading(false);

    }

  }

  useEffect(() => {

    fetchHotels();

  }, [current]);
  const filteredHotels = useMemo(() => {

    let temp = [...hotels];

    if (search) {

      temp = temp.filter((hotel) =>
        hotel.name.toLowerCase().includes(search.toLowerCase())
      );

    }

    if (sort === "low") {

      temp.sort((a, b) => a.price - b.price);

    }

    if (sort === "high") {

      temp.sort((a, b) => b.price - a.price);

    }

    if (sort === "rating") {

      temp.sort((a, b) => b.rating - a.rating);

    }

    return temp;

  }, [hotels, search, sort]);
  if (loading) {

    return <Loader />;

  }

  return (

    <div className="bg-black min-h-screen">

      <section className="py-20 text-center">

        <h1 className="text-5xl font-bold text-yellow-400">

          Luxury Hotels

        </h1>

        <p className="text-gray-400 mt-5">

          Discover Premium Hotels Around The World

        </p>

      </section>

      <div className="max-w-7xl mx-auto px-6">

        <SearchBar

          search={search}

          setSearch={setSearch}

        />

        <FilterBar

          sort={sort}

          setSort={setSort}

        />
        <div className="grid md:grid-cols-3 gap-8 mt-10">

          {

            filteredHotels.map((hotel) => (

              <HotelCard

                key={hotel.id}

                hotel={hotel}

              />

            ))

          }

        </div>

        <Pagination

          current={current}

          totalPages={Math.ceil(totalCount / PAGE_SIZE)}

          onPageChange={setCurrent}

        />
        <p className="text-center text-gray-400 mt-8">

          Showing

          {

            current * PAGE_SIZE + 1

          }

          -

          {

            Math.min(

              (current + 1) * PAGE_SIZE,

              totalCount

            )

          }

          of

          {

            totalCount

          }

          Hotels

        </p>

      </div>

    </div>

  );

}
