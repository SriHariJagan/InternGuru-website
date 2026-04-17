import { useParams } from "react-router-dom";
import { COURSES } from "../../constants/coursesData";

import CourseHero from "./CourseHero";
import WhyCourse from "./WhyCourse";

import CertificatePreview from "./CertificatePreview";
import PlacementSection from "./PlacementSection";
import TrainingProcess from "./TrainingProcess";
import Curriculum from "./Curriculum";
import ProjectsSection from "./ProjectsSection";
import MentorsSection from "./MentorsSection";

const Courses = () => {
  const { slug } = useParams();

  const course = COURSES.find((c) => c.slug === slug);
  
  if (!course) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">Course not found</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50">
      <CourseHero course={course} />

      <CertificatePreview certificate={course.certificate} />

      <WhyCourse data={course.why} />

      <PlacementSection data={course.placement} />

      <TrainingProcess data={course.training} />

      <Curriculum data={course.curriculum} />

      <ProjectsSection data={course.projects} />

      <MentorsSection data={course.mentors} />
    </div>
  );
};

export default Courses;
