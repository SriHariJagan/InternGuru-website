import EnquiryForm from "../../components/Forms/EnquiryForm";

const CourseHero = ({ course }) => {
  return (
    <section className="bg-blue-600 text-white py-14">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8">

        <div>
          <h1 className="text-4xl font-bold">
            {course.title}
          </h1>
          <p className="mt-4 text-blue-100">
            {course.description}
          </p>
        </div>

        <EnquiryForm />
      </div>
    </section>
  );
};

export default CourseHero;