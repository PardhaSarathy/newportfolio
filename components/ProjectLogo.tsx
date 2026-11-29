import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";

/**
 * Renders a project's real brand mark in place of the generic lucide icon.
 * Decorative: the project title sits next to it in every position it is
 * used, so announcing the logo as well would just repeat the name.
 *
 * `unoptimized` for SVG: the image optimizer refuses SVG unless the app
 * opts into `dangerouslyAllowSVG` globally. These are first-party files in
 * /public and need no resizing, so serving them as-is is both safer and
 * simpler than loosening that setting for the whole site.
 */
export function ProjectLogo({
  logo,
  size,
  className,
}: {
  logo: NonNullable<Project["logo"]>;
  size: number;
  className?: string;
}) {
  return (
    <Image
      src={logo.src}
      alt=""
      aria-hidden
      width={size}
      height={size}
      unoptimized={logo.src.endsWith(".svg")}
      className={cn(
        "object-contain",
        // next/image keeps the intrinsic ratio, so a non-square mark given a
        // square width/height renders taller than its tile and spills out.
        // Full-bleed artwork is sized by the tile instead and letterboxed.
        !logo.padded && "w-full h-full",
        className,
      )}
    />
  );
}
