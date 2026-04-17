const categories = [
  "all",
  "development",
  "design",
  "marketing",
  "data-science",
  "business",
];

const WorkFilters = ({
  selectedCategory,
  setSelectedCategory,
  price,
  setPrice,
  setSearch,
}) => {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border space-y-6">

      {/* CATEGORY */}
      <div>
        <h4 className="font-semibold mb-3">Category</h4>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 text-sm rounded-full border transition capitalize
                ${
                  selectedCategory === cat
                    ? "bg-blue-600 text-white shadow-md scale-105"
                    : "bg-gray-50 hover:bg-gray-100 text-gray-700"
                }`}
            >
              {cat === "all" ? "All" : cat.replace("-", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* STIPEND */}
      <div>
        <h4 className="font-semibold mb-3">Stipend</h4>
        <input
          type="range"
          min="0"
          max="50000"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          className="w-full"
        />
        <p className="text-sm text-gray-500 mt-2">
          Up to ₹{price}
        </p>
      </div>

      {/* RESET BUTTON */}
      <button
        onClick={() => {
          setSelectedCategory("all");
          setPrice(50000);
          setSearch("");
        }}
        className="w-full text-sm text-blue-600 hover:underline"
      >
        Reset Filters
      </button>

    </div>
  );
};

export default WorkFilters;