import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon, type IconName } from "../ui";
import { closingCopy, featuresCopy, heroCopy, problemCopy, showcaseCopy, stepsCopy, type FeatureIcon } from "./landingCopy";
import { billingNotes, commercialTerms, packages, pricingControls, pricingIntro, serviceModels, usageCopy, vatNote, type BillingPeriod, type ServiceModel } from "./pricingCopy";

/**
 * Public marketing landing page at "/", ported from refrane-rebuild (src/features/landing).
 * Copy comes word for word from landingCopy.ts and pricingCopy.ts. Testimonials and the demo
 * video stay off, as in the rebuild's landingFlags (no approved quotes or clean recording yet).
 */

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

function go(path: string) {
  const basePath = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
  window.history.pushState({}, "", `${basePath}${path.replace(/^\/+/, "")}`);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo(0, 0);
}

/** Where the buttons go in this mock-up (the rebuild's landingLinks, mapped to these routes). */
const links = {
  signIn: "/login",
  getStarted: "/create-account?persona=recruiter",
  findJob: "/create-account?persona=candidate",
};

const featureIcons: Record<FeatureIcon, IconName> = {
  screening: "search",
  shortlists: "filter",
  portal: "users",
  jobBoard: "briefcase",
  email: "mail",
  link: "external",
};
const featureAccents = ["blue", "sky", "green", "amber", "red", "purple"];

/** Fades content up the first time it scrolls into view. Off under reduced motion. */
function Reveal({ children, className = "", delay = 0, as = "div" }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "li" }) {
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

function NavLink({ to, className, children }: { to: string; className: string; children: ReactNode }) {
  return <a href={to} className={className} onClick={event => { event.preventDefault(); go(to); }}>{children}</a>;
}

function SiteHeader() {
  return <header className="lp-header">
    <div className="lp-container lp-header-inner">
      <NavLink to="/" className="lp-logo"><img src={asset("assets/recruitflow-logo.png")} alt="" width={36} height={36}/><span>RecruitFlow</span></NavLink>
      <nav aria-label="Account" className="lp-header-nav">
        <a href="#pricing" className="lp-btn lp-btn-ghost lp-hide-sm">Pricing</a>
        <NavLink to={links.findJob} className="lp-btn lp-btn-ghost lp-hide-sm">Find a job</NavLink>
        <NavLink to={links.signIn} className="lp-btn lp-btn-ghost">Sign in</NavLink>
        <NavLink to={links.getStarted} className="lp-btn lp-btn-primary">Get started</NavLink>
      </nav>
    </div>
  </header>;
}

function Hero() {
  return <div className="lp-container lp-hero-wrap">
    <section aria-label="Introduction" className="lp-hero">
      <span aria-hidden="true" className="lp-hero-rings"/>
      <div className="lp-hero-text">
        <h1>{heroCopy.titleLines.map(line => <span key={line}>{line}</span>)}</h1>
        <p>{heroCopy.description}</p>
        <NavLink to={links.getStarted} className="lp-hero-action"><span>{heroCopy.action}</span><span className="lp-action-arrow" aria-hidden="true"><Icon name="arrow" size={16}/></span></NavLink>
      </div>
      <div className="lp-hero-photo"><img src={asset("assets/workplaces/office-1.jpg")} alt={heroCopy.imageAlt} width={850} height={560}/></div>
    </section>
  </div>;
}

function Problem() {
  return <section aria-labelledby="problem-title" className="lp-section">
    <div className="lp-container lp-problem">
      <Reveal>
        <h2 id="problem-title" className="lp-title">{problemCopy.title}</h2>
        <p className="lp-lead">{problemCopy.body}</p>
        <p className="lp-punchline">{problemCopy.punchline}<span className="lp-bounce"><Icon name="chevron" size={18}/></span></p>
      </Reveal>
      <Reveal delay={150}>
        {/* Decorative: a pile of unread CVs next to a ranked shortlist. */}
        <div aria-hidden="true" className="lp-problem-visual">
          {["pose-1", "pose-2", "pose-3"].map(pose => <div key={pose} className={`lp-paper ${pose}`}>
            <span className="lp-paper-head"><Icon name="file" size={15}/><span/></span>
            <span className="lp-line"/><span className="lp-line w83"/><span className="lp-line w66"/>
          </div>)}
          <span className="lp-cv-count">200 CVs</span>
          <div className="lp-ranked">{[0, 1, 2].map(row => <span key={row}><b><Icon name="check" size={11}/></b><i className={`w${row}`}/><em/></span>)}</div>
        </div>
      </Reveal>
    </div>
  </section>;
}

function BrowserBar() {
  return <div className="lp-browser-bar" aria-hidden="true"><span className="dot red"/><span className="dot amber"/><span className="dot green"/><span className="lp-browser-url">{showcaseCopy.url}</span></div>;
}

function Showcase() {
  const src = (name: string, width: number) => asset(`assets/product/product-${name}-${width}.webp`);
  return <section id="product" aria-labelledby="product-title" className="lp-showcase">
    <div className="lp-container">
      <p className="lp-showcase-eyebrow">{showcaseCopy.eyebrow}</p>
      <h2 id="product-title" className="lp-title light">{showcaseCopy.title}</h2>
      <div className="lp-shots">{showcaseCopy.shots.map((shot, index) => <article key={shot.key} className={`lp-shot${index % 2 ? " flip" : ""}`}>
        <figure className="lp-browser">
          <BrowserBar/>
          <img src={src(shot.path, 1440)} srcSet={`${src(shot.path, 720)} 720w, ${src(shot.path, 1440)} 1440w`} sizes="(min-width: 1024px) 640px, 92vw" width={1440} height={900} loading="lazy" decoding="async" alt={shot.alt}/>
        </figure>
        <div>
          <p className="lp-showcase-eyebrow">{shot.eyebrow}</p>
          <h3>{shot.title}</h3>
          <p>{shot.description}</p>
        </div>
      </article>)}</div>
      <p className="lp-privacy">{showcaseCopy.privacyNote}</p>
    </div>
  </section>;
}

function HowItWorks() {
  return <section id="how-it-works" aria-labelledby="how-title" className="lp-section">
    <div className="lp-container">
      <Reveal><p className="eyebrow lp-eyebrow">{stepsCopy.eyebrow}</p><h2 id="how-title" className="lp-title">{stepsCopy.title}</h2></Reveal>
      <ol className="lp-steps">{stepsCopy.steps.map((step, index) => <Reveal as="li" key={step.number} delay={index * 90} className="lp-card lp-step">
        <span aria-hidden="true" className="lp-step-number">{step.number}</span>
        <div><h3>{step.title}</h3><p>{step.description}</p></div>
      </Reveal>)}</ol>
    </div>
  </section>;
}

function Features() {
  return <section id="features" aria-labelledby="features-title" className="lp-section">
    <div className="lp-container">
      <Reveal><p className="eyebrow lp-eyebrow">{featuresCopy.eyebrow}</p><h2 id="features-title" className="lp-title">{featuresCopy.title}</h2></Reveal>
      <ul className="lp-features">{featuresCopy.features.map((feature, index) => <Reveal as="li" key={feature.title} delay={(index % 3) * 90} className="lp-card lp-feature">
        <span aria-hidden="true" className={`lp-feature-icon ${featureAccents[index % featureAccents.length]}`}><Icon name={featureIcons[feature.icon]} size={20}/></span>
        <h3>{feature.title}</h3>
        <p>{feature.description}</p>
      </Reveal>)}</ul>
    </div>
  </section>;
}

function Pricing() {
  const [model, setModel] = useState<ServiceModel>("diy");
  const [period, setPeriod] = useState<BillingPeriod>("quarterly");
  const modelName = serviceModels.find(item => item.key === model)?.shortName ?? "";
  const periodInfo = pricingControls.periods.find(item => item.key === period) ?? pricingControls.periods[0];
  return <section id="pricing" aria-labelledby="pricing-title" className="lp-section">
    <div className="lp-container">
      <p className="eyebrow lp-eyebrow">{pricingIntro.eyebrow}</p>
      <h2 id="pricing-title" className="lp-title">{pricingIntro.title}</h2>
      <p className="lp-lead lp-narrow">{pricingIntro.lead}</p>

      <ul className="lp-models">{serviceModels.map(item => <li key={item.key} className="lp-card">
        <h3>{item.name}</h3>
        <p className="lp-tagline">{item.tagline}</p>
        {item.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </li>)}</ul>

      <div className="lp-pricing-controls">
        <div className="lp-toggles">
          <div role="group" aria-label={pricingControls.modelLabel}>{serviceModels.map(item => <button key={item.key} type="button" aria-pressed={model === item.key} className={model === item.key ? "on" : ""} onClick={() => setModel(item.key)}>{item.shortName}</button>)}</div>
          <div role="group" aria-label={pricingControls.periodLabel}>{pricingControls.periods.map(item => <button key={item.key} type="button" aria-pressed={period === item.key} className={period === item.key ? "on" : ""} onClick={() => setPeriod(item.key)}>{item.label}</button>)}</div>
        </div>
        <p className="lp-body">{vatNote}</p>
      </div>
      <p className="lp-body lp-narrow">{billingNotes[period]}</p>
      <p className="sr-only" aria-live="polite">{`Showing ${modelName} ${periodInfo.label.toLowerCase()} prices.`}</p>

      <ul className="lp-packages">{packages.map(pkg => <li key={pkg.key} className={`lp-card lp-package${pkg.key === "enterprise" ? " featured" : ""}`}>
        <h3 className="lp-package-name">{pkg.name}</h3>
        <p>{pkg.description}</p>
        <p className="lp-price"><strong>{pkg.prices[model][period]}</strong> <span>{periodInfo.suffix} · {modelName}</span></p>
        <dl>{pkg.limits.map(limit => <div key={limit.label}><dt>{limit.label}</dt><dd>{limit.value}</dd></div>)}</dl>
        {pkg.includesFrom && <p className="lp-includes">{pkg.includesFrom}</p>}
        <ul className="lp-checks">{pkg.features.map(feature => <li key={feature}><Icon name="check" size={15}/><span>{feature}</span></li>)}</ul>
      </li>)}</ul>

      <div className="lp-terms">
        <div className="lp-card">
          <h3>{usageCopy.title}</h3>
          {usageCopy.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <p className="lp-includes">{usageCopy.exampleLabel}</p>
          {usageCopy.exampleLines.map(line => <p key={line} className="tight">{line}</p>)}
        </div>
        <div className="lp-card">
          <h3>{commercialTerms.title}</h3>
          <ul className="lp-checks">{commercialTerms.terms.map(term => <li key={term}><Icon name="check" size={15}/><span>{term}</span></li>)}</ul>
        </div>
      </div>
    </div>
  </section>;
}

function ClosingCta() {
  return <section aria-labelledby="closing-title" className="lp-section">
    <div className="lp-container">
      <Reveal className="lp-closing">
        <span aria-hidden="true" className="lp-hero-rings"/>
        <h2 id="closing-title" className="lp-title light">{closingCopy.title}</h2>
        <NavLink to={links.getStarted} className="lp-hero-action"><span>{closingCopy.action}</span><span className="lp-action-arrow" aria-hidden="true"><Icon name="arrow" size={16}/></span></NavLink>
      </Reveal>
    </div>
  </section>;
}

function SiteFooter() {
  return <footer className="lp-footer">
    <div className="lp-container lp-footer-inner">
      <p><img src={asset("assets/recruitflow-logo.png")} alt="" width={28} height={28}/>RecruitFlow — Screening, sorted.</p>
      <nav aria-label="Footer">
        <a href="#pricing">Pricing</a>
        <NavLink to={links.findJob} className="">Find a job</NavLink>
        <NavLink to={links.signIn} className="">Sign in</NavLink>
        <NavLink to={links.getStarted} className="">Get started</NavLink>
      </nav>
    </div>
  </footer>;
}

export default function LandingPage() {
  return <div className="lp-page">
    <span aria-hidden="true" className="lp-dots"/>
    <SiteHeader/>
    <main id="main" className="lp-main">
      <Hero/>
      <Problem/>
      <Showcase/>
      <HowItWorks/>
      <Features/>
      <Pricing/>
      <ClosingCta/>
    </main>
    <SiteFooter/>
  </div>;
}
