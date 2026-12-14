import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "../ui";
import { closingCopy } from "./landingCopy";
import { asset, links, NavLink } from "./nav";
import { SiteFooter, SiteHeader, type PublicPage } from "./SiteChrome";

/** Building blocks shared by every public marketing page: layout, page banner, reveal and closing CTA. */

const SITE_TITLE = "RecruitFlow — Screening, sorted.";

export function PublicLayout({ page, title, children }: { page: PublicPage; title?: string; children: ReactNode }) {
  useEffect(() => {
    document.title = title ? `${title} — RecruitFlow` : SITE_TITLE;
    return () => { document.title = SITE_TITLE; };
  }, [title]);
  return <div className="lp-page">
    <span aria-hidden="true" className="lp-dots"/>
    <SiteHeader current={page}/>
    <main id="main" tabIndex={-1} className="lp-main">{children}</main>
    <SiteFooter/>
  </div>;
}

/** Inner-page banner: the landing hero's dashboard-banner style, text only. Holds the page's single h1. */
export function PageBanner({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string; children?: ReactNode }) {
  return <div className="lp-container lp-hero-wrap">
    <section aria-labelledby="page-title" className="lp-hero ps-banner">
      <span aria-hidden="true" className="lp-hero-rings"/>
      <div className="lp-hero-text">
        <p className="ps-banner-eyebrow">{eyebrow}</p>
        <h1 id="page-title">{title}</h1>
        {lead && <p>{lead}</p>}
        {children}
      </div>
      <div aria-hidden="true" className="ps-banner-mark"><img src={asset("assets/recruitflow-logo-400.webp")} alt="" width={400} height={400} decoding="async"/></div>
    </section>
  </div>;
}

/** Fades content up the first time it scrolls into view. Off under reduced motion (see landing.css). */
export function Reveal({ children, className = "", delay = 0, as = "div" }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "li" }) {
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") { setShown(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) { setShown(true); observer.disconnect(); }
    }, { rootMargin: "0px 0px -8% 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const Tag = as;
  return <Tag ref={ref} style={delay ? { transitionDelay: `${delay}ms` } : undefined} className={`lp-reveal${shown ? " shown" : ""}${className ? ` ${className}` : ""}`}>{children}</Tag>;
}

/** Closing call to action, the same block on every page. */
export function ClosingCta({ showDemo = true }: { showDemo?: boolean }) {
  return <section aria-labelledby="closing-title" className="lp-section">
    <div className="lp-container">
      <Reveal className="lp-closing">
        <span aria-hidden="true" className="lp-hero-rings"/>
        <h2 id="closing-title" className="lp-title light">{closingCopy.title}</h2>
        <div className="ps-closing-actions">
          {showDemo && <NavLink to={links.bookDemo} className="ps-closing-secondary">Book a demo</NavLink>}
          <NavLink to={links.getStarted} className="lp-hero-action"><span>{closingCopy.action}</span><span className="lp-action-arrow" aria-hidden="true"><Icon name="arrow" size={16}/></span></NavLink>
        </div>
      </Reveal>
    </div>
  </section>;
}
