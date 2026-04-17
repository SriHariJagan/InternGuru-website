import { useState } from "react";
import OpportunityCard from "../../components/cards/OpportunityCard";
import { OPPORTUNITIES } from "../../constants/opportunitiesData";
import { createSlug } from "../../utils/createSlug";

// ✅ Filters (UI friendly)
const FILTERS = [
  "Big brands",
  "Work from home",
  "Part-time",
  "Engineering",
  "Design",
  "Data Science",
];

// ✅ Theme सिस्टम (scalable for roles later)
const SECTION_THEME = {
  job: {
    bg: "bg-gradient-to-b from-blue-50 to-white",
    accent: "text-blue-600",
    buttonActive: "bg-blue-600 text-white",
    buttonIdle: "bg-white text-gray-600 hover:bg-gray-100",
  },
  internship: {
    bg: "bg-gradient-to-b from-purple-50 to-white",
    accent: "text-purple-600",
    buttonActive: "bg-purple-600 text-white",
    buttonIdle: "bg-white text-gray-600 hover:bg-gray-100",
  },
};

const OpportunitiesSection = ({ type = "job" }) => {
  const [activeFilter, setActiveFilter] = useState("Big brands");

  const theme = SECTION_THEME[type];

  // ✅ Safe filtering (case + slug safe)
  const filteredData = OPPORTUNITIES.filter(
    (item) =>
      item.type.toLowerCase() === type.toLowerCase() &&
      createSlug(item.category) === createSlug(activeFilter)
  );

  return (
    <section className={`${theme.bg} py-16 transition-all duration-300`}>
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADER */}
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            What are you looking for today?
          </h2>

          <h3 className={`text-lg font-semibold mt-2 capitalize ${theme.accent}`}>
            {type} Opportunities
          </h3>
        </div>

        {/* FILTER TABS */}
        <div className="flex flex-wrap gap-3 mb-10">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;

            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`
                  px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                  shadow-sm border
                  ${
                    isActive
                      ? `${theme.buttonActive} shadow-md scale-105`
                      : `${theme.buttonIdle}`
                  }
                `}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* CARDS GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <div
                key={item.id}
                className="backdrop-blur-sm bg-white/80 rounded-2xl"
              >
                <OpportunityCard data={item} />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-10">
              <p className="text-gray-500 text-lg">
                No opportunities found 🚫
              </p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};

export default OpportunitiesSection;