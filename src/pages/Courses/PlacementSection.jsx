const PlacementSection = ({ data }) => {
  return (
    <section className="py-14 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4">

        <h2 className="text-3xl font-semibold mb-8 text-center">
          Placement Assistance
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {data.map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition"
            >
              <h4 className="font-semibold text-lg mb-2">
                {item}
              </h4>
              <p className="text-gray-500 text-sm">
                We provide hands-on support to help you land your dream job.
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PlacementSection;