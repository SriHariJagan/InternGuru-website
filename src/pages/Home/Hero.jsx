import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Hero = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    if (search.trim()) {
      navigate(`/jobs?category=${search.toLowerCase().replace(/\s+/g, "-")}`);
    }
  };

  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-16">
      <div className="max-w-6xl mx-auto px-4 text-center">

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          Find Your Dream{" "}
          <span className="text-blue-600">Internship, Job, or Course</span>
        </h1>

        {/* Subheading */}
        <p className="mt-4 text-gray-600 text-lg">
          Explore thousands of opportunities to kickstart your career
        </p>

        {/* Search Box */}
        <div className="mt-8 flex justify-center">
          <div className="flex items-center bg-white shadow-md rounded-full px-4 py-2 w-full max-w-xl border border-gray-200">

            <Search className="text-gray-400 mr-2" size={18} />

            <input
              type="text"
              placeholder="Search for jobs, internships, courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 outline-none text-sm"
            />

            <button
              onClick={handleSearch}
              className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm hover:bg-blue-700 transition"
            >
              Search
            </button>
          </div>
        </div>

        {/* Category Buttons */}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {["Jobs", "Internships", "Courses"].map((item) => (
            <button
              key={item}
              onClick={() => navigate(`/${item.toLowerCase()}`)}
              className="px-4 py-2 border border-gray-300 rounded-full text-sm hover:bg-blue-50 hover:border-blue-500 transition"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Trending Tags */}
        <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm">
          <span className="text-gray-500">Trending:</span>

          {[
            "Frontend Developer",
            "Data Science",
            "UI/UX Design",
            "Marketing",
          ].map((tag, i) => (
            <button
              key={i}
              onClick={() =>
                navigate(`/jobs?category=${tag.toLowerCase().replace(/\s+/g, "-")}`)
              }
              className="text-blue-600 hover:underline"
            >
              {tag}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Hero;