import { useState } from "react";

const Curriculum = ({ data }) => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-14 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4">

        <h2 className="text-3xl font-semibold mb-8 text-center">
          Course Curriculum
        </h2>

        <div className="space-y-4">
          {data.map((item, i) => (
            <div
              key={i}
              className="border rounded-lg bg-white"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === i ? null : i)
                }
                className="w-full text-left px-5 py-4 font-medium flex justify-between items-center"
              >
                {item}
                <span>{openIndex === i ? "-" : "+"}</span>
              </button>

              {openIndex === i && (
                <div className="px-5 pb-4 text-gray-600 text-sm">
                  Detailed concepts and practical implementation included.
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Curriculum;