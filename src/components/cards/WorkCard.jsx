import { MapPin, Briefcase } from "lucide-react";

const WorkCard = ({ data }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border hover:shadow-lg transition overflow-hidden">

      {/* IMAGE */}
      <div className="h-40 bg-gray-200 relative">
        <img
          src={data.image}
          alt={data.title}
          className="w-full h-full object-cover"
        />

        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
          {data.category}
        </span>
      </div>

      {/* CONTENT */}
      <div className="p-4 space-y-2">
        <h3 className="font-semibold text-gray-900">
          {data.title}
        </h3>

        <p className="text-sm text-gray-500">
          {data.company}
        </p>

        <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
          <span className="flex items-center gap-1">
            <MapPin size={14} /> {data.location}
          </span>
          <span className="flex items-center gap-1">
            <Briefcase size={14} /> ₹{data.stipend}/month
          </span>
        </div>

        <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Apply Now
        </button>
      </div>
    </div>
  );
};

export default WorkCard;