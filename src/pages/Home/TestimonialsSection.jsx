import TestimonialCard from "../../components/cards/TestimonialCard";
import { TESTIMONIALS } from "../../constants/testimonialsData";
import SectionHeader from "../../components/ui/SectionHeader";

const TestimonialsSection = () => {
  return (
    <section className="bg-gradient-to-b from-white to-blue-50 py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADER */}
        <SectionHeader
          subtitle="Success Stories"
          title="What Our Students Say"
        />

        {/* SUBTEXT */}
        <p className="text-center text-gray-500 max-w-2xl mx-auto mb-12">
          Hear from our students who transformed their careers with our programs
        </p>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <TestimonialCard key={item.id} data={item} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;