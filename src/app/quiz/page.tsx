import QuizClient, { CareerPreviews } from "@/components/quiz/QuizClient";
import { careersForConcentration } from "@/data/careers";
import { concentrationsFor } from "@/data/concentrations";
import { majors } from "@/data/majors";

// The quiz runs in the browser; only the three career titles shown on each
// result card are computed here, so the full career list stays on the server.
export default function QuizPage() {
  const careerPreviews: CareerPreviews = {};
  for (const major of majors) {
    for (const conc of concentrationsFor(major.id)) {
      careerPreviews[`${major.id}/${conc.id}`] = careersForConcentration(major.id, conc)
        .slice(0, 3)
        .map((c) => c.title);
    }
  }
  return <QuizClient careerPreviews={careerPreviews} />;
}
