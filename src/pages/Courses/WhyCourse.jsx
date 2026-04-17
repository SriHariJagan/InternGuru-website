const WhyCourse = ({ data }) => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        <h2 className="text-2xl font-semibold mb-6">
          Why This Course?
        </h2>

        <ul className="grid md:grid-cols-3 gap-4">
          {data.map((item, i) => (
            <li
              key={i}
              className="p-4 border rounded-lg shadow-sm"
            >
              {item}
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
};

export default WhyCourse;