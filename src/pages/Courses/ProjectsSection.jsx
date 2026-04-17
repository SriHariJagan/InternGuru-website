const ProjectsSection = ({ data }) => {
  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        <h2 className="text-3xl font-semibold mb-8 text-center">
          Projects You Will Build
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {data.map((project, i) => (
            <div
              key={i}
              className="p-6 bg-gray-50 rounded-xl hover:shadow-lg transition"
            >
              <h4 className="font-semibold text-lg mb-2">
                {project}
              </h4>
              <p className="text-gray-500 text-sm">
                Real-world project with industry-level practices.
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;