import { careersForConcentration } from "@/data/careers";
import { concentrationsFor } from "@/data/concentrations";
import { majors } from "@/data/majors";

// The careers for one major (optionally narrowed to a concentration), so the
// Career Explorer can load them on demand instead of shipping every career to
// the browser. GET /api/careers?major=<id>&concentration=<id>
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const majorId = params.get("major") ?? "";
  if (!majors.some((m) => m.id === majorId)) {
    return Response.json({ error: "Unknown major." }, { status: 404 });
  }
  const concentration = concentrationsFor(majorId).find((c) => c.id === params.get("concentration"));
  return Response.json({ careers: careersForConcentration(majorId, concentration) });
}
