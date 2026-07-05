export default function FilterBar({

    sort,

    setSort

}) {

    return (

        <div className="flex justify-end mt-8">

            <select

                value={sort}

                onChange={(e)=>setSort(e.target.value)}

                className="bg-gray-900 border border-yellow-500 text-white px-5 py-3 rounded-lg"

            >

                <option value="">

                    Sort By

                </option>

                <option value="low">

                    Price Low → High

                </option>

                <option value="high">

                    Price High → Low

                </option>

                <option value="rating">

                    Rating

                </option>

            </select>

        </div>

    );

}