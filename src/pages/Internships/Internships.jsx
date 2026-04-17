import { useState } from "react";
import InternshipFilters from "../../components/filters/WorkFilters";
import InternshipCard from "../../components/cards/WorkCard";
import { INTERNSHIPS } from "../../constants/internshipsData";

const Internships = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [price, setPrice] = useState(50000);
  const [showFilters, setShowFilters] = useState(false);

  // ✅ FILTER LOGIC
  const filteredData = INTERNSHIPS.filter((item) => {
    const isSearchMatch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const isCategoryMatch =
      selectedCategory === "all" || item.category === selectedCategory;

    const isPriceMatch = item.stipend <= price;

    return isSearchMatch && isCategoryMatch && isPriceMatch;
  });

  return (
    <div className="bg-[#f6f8fb] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADER */}
        <div className="text-center mb-10">
          <p className="text-sm tracking-widest text-gray-500 uppercase">
            InternGuru Internships
          </p>
          <h1 className="text-4xl font-bold text-gray-900">
            Find Your Perfect Internship
          </h1>
          <p className="text-gray-500 mt-2">
            Discover opportunities tailored for students & freshers
          </p>
        </div>

        {/* MOBILE FILTER BUTTON */}
        <div className="flex items-center justify-between mb-4 lg:hidden">
          <button
            onClick={() => setShowFilters(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm shadow"
          >
            Filters
          </button>

          <p className="text-gray-500 text-sm">
            {filteredData.length} found
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">

          {/* LEFT FILTER (DESKTOP) */}
          <div className="hidden lg:block w-72">
            <div className="sticky top-20">
              <InternshipFilters
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                price={price}
                setPrice={setPrice}
                setSearch={setSearch}
              />
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex-1">

            {/* SEARCH + COUNT */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
              <input
                type="text"
                placeholder="Search internships..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border rounded-lg px-4 py-2 w-full lg:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <p className="text-gray-500 text-sm hidden lg:block">
                {filteredData.length} internships found
              </p>
            </div>

            {/* GRID */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredData.length > 0 ? (
                filteredData.map((item) => (
                  <InternshipCard key={item.id} data={item} />
                ))
              ) : (
                <p className="col-span-full text-center text-gray-500">
                  No internships found
                </p>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* ================= MOBILE FILTER DRAWER ================= */}
      {showFilters && (
        <div className="fixed inset-0 z-50 flex">

          {/* OVERLAY */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setShowFilters(false)}
          />

          {/* DRAWER */}
          <div className="relative bg-white w-80 h-full p-5 shadow-xl animate-slideIn">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-lg">Filters</h3>
              <button onClick={() => setShowFilters(false)}>✕</button>
            </div>

            <InternshipFilters
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              price={price}
              setPrice={setPrice}
              setSearch={setSearch}
            />

          </div>
        </div>
      )}
    </div>
  );
};

export default Internships;