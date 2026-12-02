import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Only public marketing websites. No private app or console screens.
const previews: Record<
  string,
  { image: string; domain: string; title: string }
> = {
  "mr-sales": {
    image: "mrsales-website.png",
    domain: "mrsales.in",
    title: "Mr. Sales",
  },
  "drswift-diagnostics": {
    image: "drswift-website.png",
    domain: "drswift.in",
    title: "Dr. Swift Diagnostics",
  },
  "mr-rider": {
    image: "mrrider-website.png",
    domain: "mrrider.in",
    title: "Mr. Rider",
  },
  cleocure: {
    image: "cleocure-website.png",
    domain: "cleocure.com",
    title: "CleoCure",
  },
};

export function hasProjectPreview(slug: string) {
  return slug in previews;
}

export function ProjectPreview({
  slug,
  compact = false,
}: {
  slug: string;
  compact?: boolean;
}) {
  const preview = previews[slug];
  if (!preview) return null;

  const frame = (
    <div
      className={cn(
        "relative aspect-[32/17] overflow-hidden border border-hairline bg-bg-card",
        compact
          ? "rounded-lg"
          : "rounded-3xl transition-colors duration-200 group-hover/preview:border-brand-main/40",
      )}
    >
      <Image
        src={`/projects/${preview.image}`}
        alt={`${preview.title} public website homepage`}
        fill
        sizes={
          compact
            ? "(max-width: 767px) 90vw, (max-width: 1279px) 44vw, 560px"
            : "(max-width: 1023px) 92vw, 992px"
        }
        className={cn(
          "object-contain",
          !compact &&
            "transition-transform duration-500 ease-out group-hover/preview:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover/preview:scale-100",
        )}
      />
      {!compact && (
        <span className="pointer-events-none absolute bottom-3 right-3 md:bottom-4 md:right-4 inline-flex items-center gap-1.5 rounded-full bg-brand-main px-3.5 py-2 text-xs md:text-sm font-semibold text-white dark:text-[#052018] shadow-lg transition-transform duration-200 group-hover/preview:-translate-y-0.5 motion-reduce:transition-none">
          Visit live site
          <ArrowUpRight size={16} aria-hidden />
        </span>
      )}
    </div>
  );

  // Compact previews sit inside a project card that is already one link, so
  // they stay a picture: a second anchor inside the card would break it.
  if (compact) {
    return (
      <figure className="space-y-3">
        {frame}
        <figcaption className="flex items-center justify-between gap-3 text-xs text-text-muted">
          <span>{preview.domain}</span>
          <span>Public website</span>
        </figcaption>
      </figure>
    );
  }

  return (
    <a
      href={`https://${preview.domain}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open the ${preview.title} website, ${preview.domain} (opens in a new tab)`}
      className="group/preview block rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-main focus-visible:ring-offset-4 focus-visible:ring-offset-bg-mist"
    >
      <figure className="space-y-3">
        {frame}
        <figcaption className="flex items-center justify-between gap-3 text-xs text-text-muted">
          <span className="inline-flex items-center gap-1 font-medium text-brand-main group-hover/preview:underline underline-offset-4">
            {preview.domain}
            <ArrowUpRight size={13} aria-hidden />
          </span>
          <span>Public website</span>
        </figcaption>
      </figure>
    </a>
  );
}
