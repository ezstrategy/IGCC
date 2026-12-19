import type { Branch } from "@/content/site";
import { cn } from "./cn";
import { Pending } from "./Pending";

/** Address, phone and outstanding gaps for one branch. Shared by the homepage and footer. */
export function BranchDetails({ branch, tone = "light", className }: { branch: Branch; tone?: "light" | "dark"; className?: string }) {
  const dark = tone === "dark";
  return (
    <div className={cn("text-[0.9375rem] leading-relaxed", className)}>
      {branch.address.length > 0 && (
        <address className={cn("not-italic", dark ? "text-navy-300" : "text-navy-800")}>
          {branch.address.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
      )}
      {branch.phone && (
        <p className="mt-3">
          <a
            href={`tel:${branch.phone.tel}`}
            className={cn("font-medium underline decoration-1 underline-offset-4", dark ? "text-white decoration-white/35 hover:decoration-white" : "text-navy-900 decoration-navy-900/30 hover:decoration-navy-900")}
          >
            {branch.phone.display}
          </a>
        </p>
      )}
      <div className="mt-4">
        <Pending tone={tone}>{branch.pending}</Pending>
      </div>
    </div>
  );
}
