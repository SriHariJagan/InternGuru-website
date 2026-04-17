import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BANNERS } from "../../constants/bannerData";
import BannerCard from "../../components/cards/BannerCard";

const TrendingSection = () => {
  const scrollRef = useRef();

  const scroll = (direction) => {
    const scrollAmount = 420;

    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative py-16 bg-gradient-to-b from-gray-50 to-white">

      {/* GLASS BACKGROUND PANEL */}
      <div className="absolute inset-0 backdrop-blur-[2px]" />

      <div className="relative max-w-7xl mx-auto px-4">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 flex items-center gap-2">
            Trending now
            <span className="text-blue-600">📈</span>
          </h2>
        </div>

        {/* GLASS CONTAINER */}
        <div className="relative rounded-3xl bg-white/40 backdrop-blur-xl border border-white/30 shadow-[0_20px_60px_rgba(0,0,0,0.08)] p-4">

          {/* EDGE FADE */}
          <div className="hidden md:block absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-white/80 to-transparent z-10 pointer-events-none rounded-l-3xl" />
          <div className="hidden md:block absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-white/80 to-transparent z-10 pointer-events-none rounded-r-3xl" />

          {/* LEFT BUTTON */}
          <button
            onClick={() => scroll("left")}
            className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 
            backdrop-blur-xl bg-white/60 hover:bg-white/80 
            border border-white/40 shadow-xl rounded-full p-2 transition-all duration-200"
          >
            <ChevronLeft size={18} />
          </button>

          {/* SCROLL CONTAINER */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory px-2 py-2"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {BANNERS.map((item, index) => (
              <div key={index} className="snap-start">
                <div className="transform hover:scale-[1.02] transition duration-300">
                  <BannerCard data={item} />
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT BUTTON */}
          <button
            onClick={() => scroll("right")}
            className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 
            backdrop-blur-xl bg-white/60 hover:bg-white/80 
            border border-white/40 shadow-xl rounded-full p-2 transition-all duration-200"
          >
            <ChevronRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
};

export default TrendingSection;