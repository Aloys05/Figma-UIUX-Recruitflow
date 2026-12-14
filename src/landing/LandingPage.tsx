import { Icon } from "../ui";
import { heroCopy, problemCopy, stepsCopy } from "./landingCopy";
import { asset, links, NavLink } from "./nav";
import { ClosingCta, PublicLayout, Reveal } from "./PublicPage";

/**
 * Public marketing landing page ("Platform") at "/", ported from refrane-rebuild (src/features/landing).
 * Copy comes word for word from landingCopy.ts. Features, Pricing, Case Studies and Book a demo each have
 * their own page (see PublicPage.tsx for the shared layout). Testimonials and the demo video stay off, as in
 * the rebuild's landingFlags (no approved quotes or clean recording yet).
 */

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

function HowItWorks() {
  return <section id="how-it-works" aria-labelledby="how-title" className="lp-section">
    <div className="lp-container">
      <Reveal><p className="eyebrow lp-eyebrow">{stepsCopy.eyebrow}</p><h2 id="how-title" className="lp-title">{stepsCopy.title}</h2></Reveal>
      <ol className="lp-steps">{stepsCopy.steps.map((step, index) => <Reveal as="li" key={step.number} delay={index * 90} className="lp-card lp-step">
        <span aria-hidden="true" className="lp-step-number">{step.number}</span>
        <div><h3>{step.title}</h3><p>{step.description}</p></div>
      </Reveal>)}</ol>
      <div className="ps-more-row"><NavLink to={links.features} className="lp-btn lp-btn-ghost">See all features <Icon name="arrow" size={16}/></NavLink></div>
    </div>
  </section>;
}

export default function LandingPage() {
  return <PublicLayout page="home">
    <Hero/>
    <Problem/>
    <HowItWorks/>
    <ClosingCta/>
  </PublicLayout>;
}
