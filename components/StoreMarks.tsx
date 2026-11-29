import type { SVGProps } from "react";

/**
 * Monochrome brand marks for app store proof links. They inherit
 * `currentColor` so they sit inside the existing pill buttons instead of
 * importing the official full-colour badges, which carry their own
 * typography and border radius and would fight the rest of the page.
 */

export function AppleMark({ size = 16, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden
      focusable="false"
      {...props}
    >
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.476-4.494 2.59-4.559-1.417-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.611 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

export function GooglePlayMark({ size = 16, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden
      focusable="false"
      {...props}
    >
      <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202c1.302.737 1.302 2.857 0 3.594zM1.337.924a1.986 1.986 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a2.072 2.072 0 0 0-.98-.195l11.074 10.989zm0 2.067l-11.09 11.027c.325-.017.65-.11.96-.282l13.388-7.57-3.258-3.175z" />
    </svg>
  );
}

/**
 * Matched on the host, not the label, so a new store link picks up its mark
 * without anyone remembering to label it a particular way.
 */
export function storeMarkFor(url: string, size = 16) {
  if (url.includes("apps.apple.com") || url.includes("itunes.apple.com")) {
    return <AppleMark size={size} />;
  }
  if (url.includes("play.google.com")) {
    return <GooglePlayMark size={size} />;
  }
  return null;
}
