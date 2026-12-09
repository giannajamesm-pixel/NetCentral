import Navbar from "@/components/Navbar";
import ExploreClient from "@/components/explore/ExploreClient";
import { careersForConcentration } from "@/data/careers";
import { concentrationsFor } from "@/data/concentrations";
import { majors } from "@/data/majors";

export const metadata = {
  title: "Career Path Explorer — NetCentral",
  description:
    "Explore real careers for your major: salary ranges, job outlook, skills, and typical career trajectories.",
};

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { major, concentration } = await searchParams;
  // Render the requested major's careers on the server; the client loads others on demand.
  const majorId = typeof major === "string" && majors.some((m) => m.id === major) ? major : undefined;
  const conc = majorId ? concentrationsFor(majorId).find((c) => c.id === concentration) : undefined;
  const initialCareers = majorId ? careersForConcentration(majorId, conc) : [];

  return (
    <>
      <Navbar activePage="explore" />
      <main className="bg-campus flex-1">
        <ExploreClient
          key={typeof major === "string" ? major : "all-majors"}
          initialMajorId={typeof major === "string" ? major : undefined}
          initialConcentrationId={
            typeof concentration === "string" ? concentration : undefined
          }
          initialCareers={initialCareers}
        />
      </main>
    </>
  );
}
