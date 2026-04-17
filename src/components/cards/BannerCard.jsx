import { Link } from "react-router-dom";

const BannerCard = ({ data }) => {
  return (
    <Link
      to={data.link}
      className={`min-w-[320px] md:min-w-[420px] h-[180px] rounded-2xl p-5 text-white flex flex-col justify-between ${data.bg}
      shadow-lg hover:shadow-2xl transition duration-300 border border-white/10`}
    >
      <div>
        {/* TAG */}
        <span className="text-xs bg-white/20 px-2 py-1 rounded-md">
          {data.tag}
        </span>

        <h3 className="text-lg font-bold mt-2">{data.title}</h3>

        <p className="text-sm mt-1 opacity-90">{data.subtitle}</p>

        <span className="inline-block mt-2 bg-yellow-400 text-black text-xs px-2 py-1 rounded">
          {data.highlight}
        </span>
      </div>

      <button className="self-start bg-white/90 text-black text-sm px-4 py-1.5 mt-1 rounded-md hover:bg-white transition">
        {data.button}
      </button>
    </Link>
  );
};

export default BannerCard;