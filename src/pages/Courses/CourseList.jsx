import { Link } from "react-router-dom";
import { COURSES } from "../../constants/coursesData";

const CourseList = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      <h1 className="text-3xl font-bold mb-8">
        Explore Courses
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {COURSES.map((course) => (
          <Link
            key={course.slug}
            to={`/courses/${course.slug}`}
            className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold">
              {course.title}
            </h3>
            <p className="text-gray-500 mt-2">
              {course.description}
            </p>
          </Link>
        ))}
      </div>

    </div>
  );
};

export default CourseList;