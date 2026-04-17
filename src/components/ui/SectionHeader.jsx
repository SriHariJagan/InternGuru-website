const SectionHeader = ({
  title,
  subtitle,
  align = "center",
}) => {
  return (
    <div
      className={`w-full mb-12 ${
        align === "center" ? "text-center" : "text-left"
      }`}
    >
      {/* Subtitle */}
      <p className="text-sm font-medium text-blue-600 tracking-wide uppercase mb-2">
        {subtitle}
      </p>

      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
        {title}
      </h2>

      {/* Decorative Line */}
      <div
        className={`mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 ${
          align === "center" ? "mx-auto" : ""
        }`}
      />

      {/* Glow Effect */}
      <div className="mt-2 flex justify-center">
        <div className="h-2 w-24 bg-blue-200/40 blur-md rounded-full"></div>
      </div>
    </div>
  );
};

export default SectionHeader;