import { Eyebrow } from "@/components/ui/Eyebrow";
import { Pending } from "@/components/ui/Pending";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  { title: "Submit", body: "Bring your stone or jewellery to an IGCC branch, or send it through your jeweller." },
  { title: "Examine", body: "IGCC gemologists examine the item and record their findings." },
  { title: "Report", body: "You receive an IGCC report with its own unique report number." },
  { title: "Verify", body: "Anyone can check that number against IGCC's records." },
];

export function Process() {
  return (
    <section aria-labelledby="process-title" className="bg-navy-50 py-section">
      <div className="container-site">
        <Reveal className="max-w-3xl">
          <Eyebrow index="02">How certification works</Eyebrow>
          <h2 id="process-title" className="mt-6 font-display text-display-2 text-navy-950">
            From the counter to a report you can check.
          </h2>
        </Reveal>
        <ol className="mt-16 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06} className="bg-navy-50 pt-8 pr-8 pb-10 sm:pl-0 lg:[&:not(:first-child)]:pl-8">
              <span className="font-mono text-sm text-navy-500">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-8 font-display text-display-4 text-navy-950">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
            </Reveal>
          ))}
        </ol>
        <div className="mt-10">
          <Pending>confirm these steps, submission options and typical turnaround times for each service</Pending>
        </div>
      </div>
    </section>
  );
}
