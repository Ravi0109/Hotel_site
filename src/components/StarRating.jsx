import { IoStarSharp } from "react-icons/io5";

export default function StarRating({ rating }) {

    let stars = [];

    for (let i = 1; i <= Math.ceil(rating); i++) {

        stars.push(

            <IoStarSharp
                key={i}
                className="text-yellow-400 text-xl"
            />

        );

    }

    return (

        <div className="flex gap-1">

            {stars}

        </div>

    );

}