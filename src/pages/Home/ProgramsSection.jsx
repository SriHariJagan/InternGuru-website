import ProgramCard from "../../components/cards/ProgramCard";
import { PROGRAMS } from "../../constants/programsData";
import SectionHeader from "../../components/ui/SectionHeader";

const ProgramsSection = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADER */}
        <SectionHeader
          subtitle="Our Programs"
          title="Choose Your Path to Success"
        />

        <p className="text-center text-gray-500 max-w-2xl mx-auto mb-12">
          Three comprehensive programs designed to take you from learner to professional
        </p>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-8">
          {PROGRAMS.map((program) => (
            <ProgramCard key={program.id} data={program} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProgramsSection;