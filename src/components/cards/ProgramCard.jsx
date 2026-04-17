import { Check } from "lucide-react";

const ProgramCard = ({ data }) => {
  return (
    <div
      className={`
        relative rounded-2xl p-6 transition-all duration-300
        ${
          data.highlight
            ? "bg-blue-900 text-white shadow-2xl scale-105 border border-orange-400"
            : "bg-white shadow-md border border-gray-200 hover:shadow-xl"
        }
      `}
    >
      {/* MOST POPULAR BADGE */}
      {data.highlight && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="bg-orange-500 text-white text-xs px-4 py-1 rounded-full shadow-md">
            ⭐ {data.badge}
          </span>
        </div>
      )}

      {/* TAG */}
      <span className="text-xs bg-gray-100 px-3 py-1 rounded-full inline-block mb-3 text-gray-600">
        {data.tag}
      </span>

      {/* DURATION */}
      <p className="text-sm mb-2 opacity-80">{data.duration}</p>

      {/* TITLE */}
      <h3 className="text-xl font-bold mb-3 leading-snug">
        {data.title}
      </h3>

      {/* DESCRIPTION */}
      <p className="text-sm mb-4 opacity-80">
        {data.description}
      </p>

      {/* FEATURES */}
      <ul className="space-y-2 mb-6">
        {data.features.map((item, i) => (
          <li key={i} className="flex items-center gap-2 text-sm">
            <Check size={16} className="text-orange-500" />
            {item}
          </li>
        ))}
      </ul>

      {/* BUTTON */}
      <button
        className={`
          w-full py-3 rounded-xl font-medium transition
          ${
            data.highlight
              ? "bg-orange-500 hover:bg-orange-600 text-white"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }
        `}
      >
        Enroll Now →
      </button>
    </div>
  );
};

export default ProgramCard;