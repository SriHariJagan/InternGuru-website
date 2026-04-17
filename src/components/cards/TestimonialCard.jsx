import { Star } from "lucide-react";

const TestimonialCard = ({ data }) => {
  return (
    <div className="relative p-6 rounded-2xl bg-white/70 backdrop-blur-md shadow-md border border-gray-200 hover:shadow-xl transition-all duration-300">

      {/* Stars */}
      <div className="flex gap-1 mb-3 text-yellow-400">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={16} fill="currentColor" />
        ))}
      </div>

      {/* Review */}
      <p className="text-gray-700 text-sm leading-relaxed mb-6">
        “{data.review}”
      </p>

      {/* User */}
      <div className="flex items-center gap-3">
        <img
          src={data.image}
          alt={data.name}
          className="w-10 h-10 rounded-full object-cover"
        />

        <div>
          <h4 className="text-sm font-semibold text-gray-900">
            {data.name}
          </h4>
          <p className="text-xs text-gray-500">
            {data.role}
          </p>
        </div>
      </div>

      {/* Glow Effect */}
      <div className="absolute -z-10 inset-0 rounded-2xl bg-gradient-to-r from-blue-200/20 to-purple-200/20 blur-xl"></div>
    </div>
  );
};

export default TestimonialCard;