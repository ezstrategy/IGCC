/**
 * Client for the IGCC API (api/ in this repository).
 * API_URL is read on the server; NEXT_PUBLIC_API_URL in the browser.
 */
export const API_URL = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "";
export const PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export type ApiBatch = { id: string; branch: string; startDate: string; seats: number | null; status: string };
export type ApiCourse = {
  slug: string;
  name: string;
  summary: string;
  learn: string[];
  duration: string | null;
  fee: string | null;
  eligibility: string | null;
  batches: ApiBatch[];
};

/** Published courses with open batches, or null when the API is not configured or not reachable. */
export async function fetchCourses(): Promise<ApiCourse[] | null> {
  if (!API_URL) return null;
  try {
    const res = await fetch(`${API_URL}/courses`, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return null;
    return (await res.json()) as ApiCourse[];
  } catch {
    return null;
  }
}
