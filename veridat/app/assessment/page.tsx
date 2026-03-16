import { FamilyStepCard } from "@/components/assessment/family-step-card";

const starterFamilies = [
  { family: "Access Control (AC)", controls: 22 },
  { family: "Audit and Accountability (AU)", controls: 9 },
  { family: "System and Information Integrity (SI)", controls: 7 },
];

export default function AssessmentPage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">CMMC Assessment</h1>
        <p className="mt-2 text-muted">
          Multi-step questionnaire scaffold. Full 14-family wizard will be built in Phase 4.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {starterFamilies.map((item) => (
          <FamilyStepCard key={item.family} family={item.family} controls={item.controls} />
        ))}
      </div>
    </section>
  );
}
