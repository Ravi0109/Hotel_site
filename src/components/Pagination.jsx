export default function Pagination({
  current,
  totalPages,
  onPageChange,
}) {
  const pages = [];

  if (totalPages <= 7) {
    for (let i = 0; i < totalPages; i++) {
      pages.push(i);
    }
  } else {
    pages.push(0);

    if (current > 2) {
      pages.push("...");
    }

    for (
      let i = Math.max(1, current - 1);
      i <= Math.min(totalPages - 2, current + 1);
      i++
    ) {
      pages.push(i);
    }

    if (current < totalPages - 3) {
      pages.push("...");
    }

    pages.push(totalPages - 1);
  }

  return (
    <div className="flex justify-center items-center gap-3 mt-12 mb-10 flex-wrap">

      <button
        disabled={current === 0}
        onClick={() => onPageChange(current - 1)}
        className="px-5 py-2 rounded-lg bg-yellow-500 text-black disabled:bg-gray-700 disabled:text-gray-400"
      >
        ◀ Prev
      </button>

      {pages.map((page, index) =>
        page === "..." ? (
          <span
            key={index}
            className="text-white text-xl"
          >
            ...
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`px-5 py-2 rounded-lg transition

            ${
              current === page
                ? "bg-yellow-500 text-black"
                : "bg-gray-900 text-white hover:bg-yellow-500 hover:text-black"
            }
            `}
          >
            {page + 1}
          </button>
        )
      )}

      <button
        disabled={current === totalPages - 1}
        onClick={() => onPageChange(current + 1)}
        className="px-5 py-2 rounded-lg bg-yellow-500 text-black disabled:bg-gray-700 disabled:text-gray-400"
      >
        Next ▶
      </button>

    </div>
  );
}