import { MapPin, Briefcase } from "lucide-react";

const OpportunityCard = ({ data }) => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-xl transition duration-300 border border-gray-100">

      {/* Badge */}
      <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-md">
        Actively hiring
      </span>

      {/* Title */}
      <h3 className="font-semibold text-gray-900 mt-3">
        {data.title}
      </h3>

      {/* Company */}
      <p className="text-sm text-gray-500 mt-1">
        {data.company}
      </p>

      <hr className="my-3" />

      {/* Info */}
      <div className="text-sm text-gray-600 space-y-2">
        <p className="flex items-center gap-2">
          <MapPin size={14} /> {data.location}
        </p>

        <p className="flex items-center gap-2">
          <Briefcase size={14} /> {data.salary}
        </p>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center mt-4">
        <span className="text-xs bg-gray-100 px-2 py-1 rounded">
          {data.type}
        </span>

        <button className="text-blue-600 text-sm font-medium hover:underline">
          View details →
        </button>
      </div>
    </div>
  );
};

export default OpportunityCard;