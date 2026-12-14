import type { ReactNode } from "react";

/** Routing helpers shared by the public marketing pages ("/" and "/pricing"). */

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export function go(path: string) {
  const basePath = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
  const [route, hash] = path.replace(/^\/+/, "").split("#");
  window.history.pushState({}, "", `${basePath}${route}${hash ? `#${hash}` : ""}`);
  window.dispatchEvent(new PopStateEvent("popstate"));
  if (!hash) { window.scrollTo(0, 0); return; }
  // The target page mounts after the popstate re-render, so wait a frame before scrolling to the anchor.
  window.setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
}

/** Where the marketing buttons go in this mock-up (the rebuild's landingLinks, mapped to these routes). */
export const links = {
  home: "/",
  features: "/features",
  pricing: "/pricing",
  caseStudies: "/case-studies",
  bookDemo: "/book-demo",
  signIn: "/login",
  getStarted: "/create-account?persona=recruiter",
  findJob: "/create-account?persona=candidate",
};

export function NavLink({ to, className, children, onNavigate, current }: { to: string; className?: string; children: ReactNode; onNavigate?: () => void; current?: boolean }) {
  return <a href={to} className={className} aria-current={current ? "page" : undefined} onClick={event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    onNavigate?.();
    go(to);
  }}>{children}</a>;
}
