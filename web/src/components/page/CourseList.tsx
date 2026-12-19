import { cacheLife } from "next/cache";
import { fetchCourses, type ApiCourse } from "@/lib/api";
import type { Programme } from "@/content/site";

type Fallback = readonly Programme[];
type View = Programme & { batches: ApiCourse["batches"] };

async function loadCourses() {
  "use cache";
  cacheLife("minutes");
  return fetchCourses();
}

const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

/**
 * Courses from the API (edited in the admin), or the static programme list when
 * the API is not connected. Durations, fees and batches appear only when IGCC
 * has entered them; nothing is shown in their place otherwise.
 */
export async function CourseList({ fallback }: { fallback: Fallback }) {
  const api = await loadCourses();
  const courses: View[] = api
    ? api.map((c) => ({ ...c, duration: c.duration ?? undefined, fee: c.fee ?? undefined, eligibility: c.eligibility ?? undefined }))
    : fallback.map((c) => ({ ...c, batches: [] }));
  return (
    <ul className="grid items-start gap-4 md:grid-cols-2">
      {courses.map((c) => (
        <li key={c.slug} id={c.slug} className="scroll-mt-28 rounded-3xl bg-navy-50 p-7">
          {c.comingSoon && <span className="mb-3 inline-block rounded-full bg-navy-900 px-3 py-1 text-xs font-medium text-white">Coming soon</span>}
          <h3 className="font-display text-2xl text-navy-950">{c.name}</h3>
          <p className="mt-2 text-navy-800">{c.summary}</p>
          {(c.duration || c.fee || c.eligibility || c.nextBatch) && (
            <dl className="mt-5 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
              {c.duration && (
                <>
                  <dt className="text-muted">Duration</dt>
                  <dd className="text-navy-950">{c.duration}</dd>
                </>
              )}
              {c.timing && (
                <>
                  <dt className="text-muted">Timing</dt>
                  <dd className="text-navy-950">{c.timing}</dd>
                </>
              )}
              {c.nextBatch && (
                <>
                  <dt className="text-muted">Next batch</dt>
                  <dd className="text-navy-950">{c.nextBatch}</dd>
                </>
              )}
              {c.fee && (
                <>
                  <dt className="text-muted">Fee</dt>
                  <dd className="text-navy-950">{c.fee}</dd>
                </>
              )}
              {c.eligibility && (
                <>
                  <dt className="text-muted">Eligibility</dt>
                  <dd className="text-navy-950">{c.eligibility}</dd>
                </>
              )}
              {c.award && (
                <>
                  <dt className="text-muted">Certificate</dt>
                  <dd className="text-navy-950">{c.award}</dd>
                </>
              )}
            </dl>
          )}
          <p className="mt-6 text-sm font-medium text-navy-950">{c.comingSoon ? "What it will cover" : "What you learn"}</p>
          <ul className="mt-3 space-y-2">
            {c.learn.map((l) => (
              <li key={l} className="flex gap-3 text-navy-900">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-navy-900" />
                {l}
              </li>
            ))}
          </ul>
          {c.batches.length > 0 && (
            <div className="mt-6 border-t border-line pt-4">
              <p className="text-sm font-medium text-navy-950">Upcoming batches</p>
              <ul className="mt-2 space-y-1 text-sm text-navy-800">
                {c.batches.map((b) => (
                  <li key={b.id}>
                    {b.branch}, starts {dateFmt.format(new Date(b.startDate))}
                    {b.seats != null && ` · ${b.seats} seats`}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
