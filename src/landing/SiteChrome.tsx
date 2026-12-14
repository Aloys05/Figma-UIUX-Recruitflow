import { useEffect, useState } from "react";
import { Icon } from "../ui";
import { heroCopy } from "./landingCopy";
import { asset, links, NavLink } from "./nav";

/** Public header and footer shared by every marketing page, so the site stays one design. */

export type PublicPage = "home" | "features" | "pricing" | "case-studies" | "book-demo";

const primaryNav: { key: PublicPage; label: string; to: string }[] = [
  { key: "home", label: "Platform", to: links.home },
  { key: "features", label: "Features", to: links.features },
  { key: "pricing", label: "Pricing", to: links.pricing },
  { key: "case-studies", label: "Case Studies", to: links.caseStudies },
];

export function SiteHeader({ current }: { current: PublicPage }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    const onResize = () => { if (window.innerWidth >= 960) setOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize); };
  }, [open]);
  const close = () => setOpen(false);

  return <header className="lp-header">
    <div className="lp-container lp-header-inner">
      <NavLink to={links.home} className="lp-logo"><img src={asset("assets/recruitflow-logo.png")} alt="" width={36} height={36}/><span>RecruitFlow</span></NavLink>
      <nav aria-label="Main" className="ps-pill-nav">
        {primaryNav.map(item => <NavLink key={item.key} to={item.to} current={current === item.key} className="ps-pill-link">{item.label}</NavLink>)}
      </nav>
      <div className="lp-header-nav">
        <NavLink to={links.signIn} className="lp-btn lp-btn-ghost ps-hide-md">Sign in</NavLink>
        <NavLink to={links.bookDemo} current={current === "book-demo"} className="lp-btn ps-btn-outline ps-hide-lg">Book a demo</NavLink>
        <NavLink to={links.getStarted} className="lp-btn lp-btn-primary">Get started</NavLink>
        <button type="button" className="ps-menu-button" aria-expanded={open} aria-controls="ps-mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(value => !value)}>
          <Icon name={open ? "close" : "menu"} size={20}/>
        </button>
      </div>
    </div>
    {open && <nav id="ps-mobile-nav" aria-label="Mobile" className="ps-mobile-nav">
      <div className="lp-container">
        {primaryNav.map(item => <NavLink key={item.key} to={item.to} current={current === item.key} onNavigate={close} className="ps-mobile-link">{item.label}</NavLink>)}
        <NavLink to={links.findJob} onNavigate={close} className="ps-mobile-link">Find a job</NavLink>
        <NavLink to={links.signIn} onNavigate={close} className="ps-mobile-link">Sign in</NavLink>
        <NavLink to={links.bookDemo} current={current === "book-demo"} onNavigate={close} className="ps-mobile-cta">Book a demo <Icon name="arrow" size={16}/></NavLink>
      </div>
    </nav>}
  </header>;
}

const footerColumns = [
  { title: "Product", items: primaryNav.map(item => ({ label: item.label, to: item.to })) },
  { title: "For recruiters", items: [{ label: "Book a demo", to: links.bookDemo }, { label: "Get started", to: links.getStarted }, { label: "Sign in", to: links.signIn }] },
  { title: "For candidates", items: [{ label: "Find a job", to: links.findJob }, { label: "Sign in", to: links.signIn }] },
];

export function SiteFooter() {
  const toTop = () => {
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };
  return <footer className="lp-footer ps-footer">
    <div className="lp-container">
      <div className="ps-footer-top">
        <div className="ps-footer-brand">
          <NavLink to={links.home} className="ps-footer-logo"><img src={asset("assets/recruitflow-logo.png")} alt="" width={36} height={36}/><span>RecruitFlow</span></NavLink>
          <p className="ps-footer-tagline">Screening, sorted.</p>
          <p className="ps-footer-about">{heroCopy.description}</p>
          <NavLink to={links.bookDemo} className="lp-btn lp-btn-primary ps-footer-cta">Book a demo <Icon name="arrow" size={16}/></NavLink>
        </div>
        {footerColumns.map(column => <nav key={column.title} aria-label={column.title} className="ps-footer-col">
          <h2>{column.title}</h2>
          <ul>{column.items.map(item => <li key={item.label}><NavLink to={item.to}>{item.label}<Icon name="arrow" size={13}/></NavLink></li>)}</ul>
        </nav>)}
      </div>
      <div className="ps-footer-bottom">
        <p>© {new Date().getFullYear()} RecruitFlow — Screening, sorted.</p>
        <button type="button" className="ps-to-top" onClick={toTop}>Back to top <Icon name="arrow" size={14}/></button>
      </div>
    </div>
  </footer>;
}
