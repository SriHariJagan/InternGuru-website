const MentorsSection = ({ data }) => {
  return (
    <section className="py-14 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4">

        <h2 className="text-3xl font-semibold mb-10 text-center">
          Meet Your Mentors
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {data.map((mentor, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl text-center shadow-sm hover:shadow-lg transition"
            >
              <img
                src={mentor.image}
                alt={mentor.name}
                className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
              />
              <h4 className="font-semibold text-lg">
                {mentor.name}
              </h4>
              <p className="text-gray-500 text-sm">
                {mentor.role}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default MentorsSection;