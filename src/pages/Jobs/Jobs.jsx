import { useState } from "react";
import WorkFilter from "../../components/filters/WorkFilters";
import WorkCard from "../../components/cards/WorkCard";
import { WORK_DATA } from "../../constants/workData";

const Job = ({ type = "jobs" }) => {
  const data = WORK_DATA[type];

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [price, setPrice] = useState(type === "jobs" ? 1000000 : 50000);
  const [showFilters, setShowFilters] = useState(false);

  const filteredData = data.filter((item) => {
    const isSearchMatch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const isCategoryMatch =
      selectedCategory === "all" || item.category === selectedCategory;

    const isPriceMatch =
      type === "jobs"
        ? item.salary <= price
        : item.stipend <= price;

    return isSearchMatch && isCategoryMatch && isPriceMatch;
  });

  return (
    <div className="bg-[#f6f8fb] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADER */}
        <div className="text-center mb-10">
          <p className="text-sm tracking-widest text-gray-500 uppercase">
            InternGuru {type}
          </p>

          <h1 className="text-4xl font-bold text-gray-900">
            {type === "jobs"
              ? "Find Your Dream Job"
              : "Find Your Perfect Internship"}
          </h1>

          <p className="text-gray-500 mt-2">
            Explore opportunities tailored for you
          </p>
        </div>

        {/* MOBILE FILTER BUTTON */}
        <div className="flex justify-between mb-4 lg:hidden">
          <button
            onClick={() => setShowFilters(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Filters
          </button>

          <p className="text-gray-500 text-sm">
            {filteredData.length} results
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">

          {/* FILTERS */}
          <div className="hidden lg:block w-72">
            <div className="sticky top-20">
              <WorkFilter
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                price={price}
                setPrice={setPrice}
                type={type}
              />
            </div>
          </div>

          {/* CONTENT */}
          <div className="flex-1">

            <div className="flex flex-col lg:flex-row justify-between mb-6 gap-4">
              <input
                type="text"
                placeholder={`Search ${type}...`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border rounded-lg px-4 py-2 w-full lg:w-64 focus:ring-2 focus:ring-blue-500"
              />

              <p className="text-gray-500 text-sm hidden lg:block">
                {filteredData.length} results
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredData.length > 0 ? (
                filteredData.map((item) => (
                  <WorkCard key={item.id} data={item} type={type} />
                ))
              ) : (
                <p className="col-span-full text-center text-gray-500">
                  No results found
                </p>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* MOBILE FILTER DRAWER */}
      {showFilters && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setShowFilters(false)}
          />
          <div className="relative bg-white w-80 h-full p-5 shadow-xl">
            <button
              onClick={() => setShowFilters(false)}
              className="mb-4 text-gray-600"
            >
              Close ✕
            </button>

            <WorkFilter
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              price={price}
              setPrice={setPrice}
              type={type}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Job;