const TrainingProcess = ({ data }) => {
  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        <h2 className="text-3xl font-semibold mb-10 text-center">
          How Our Training Works
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {data.map((step, i) => (
            <div
              key={i}
              className="p-6 border rounded-xl text-center hover:shadow-md transition"
            >
              <div className="text-blue-600 text-3xl font-bold mb-3">
                {i + 1}
              </div>
              <p className="font-medium text-gray-800">
                {step}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TrainingProcess;