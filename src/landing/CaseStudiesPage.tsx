import { Icon } from "../ui";
import { caseStudies, caseStudiesCopy, type CaseStudy } from "./caseStudies";
import { links, NavLink } from "./nav";
import { ClosingCta, PageBanner, PublicLayout, Reveal } from "./PublicPage";

/**
 * Public case studies page at "/case-studies".
 * RF-SOP-WEB-01: client names, quotes and portraits need written approval before they go public. This
 * mock-up shows the stories so the design can be reviewed; in refrane-rebuild they stay behind
 * landingFlags.showTestimonials (dev preview only) until approved. Set SHOW_STORIES to false to preview
 * the "coming soon" state.
 */
const SHOW_STORIES = true;

function StoryCard({ story, flip }: { story: CaseStudy; flip: boolean }) {
  const titleId = `story-${story.number}`;
  return <article aria-labelledby={titleId} className={`lp-card ps-story${flip ? " flip" : ""}`}>
    <div className="ps-story-body">
      <div className="ps-story-head">
        <p className="ps-eyebrow"><span aria-hidden="true">{story.number} · </span>{story.sector}</p>
        <img src={story.logo.src} width={story.logo.width} height={story.logo.height} alt={`${story.company} logo`} loading="lazy" decoding="async"/>
      </div>
      <h2 id={titleId} className="ps-story-title">{story.company}</h2>
      <div className="ps-story-columns">
        <div><h3>The challenge</h3><p>{story.challenge}</p></div>
        <div><h3>The outcome</h3><p>{story.outcome}</p></div>
      </div>
      <dl className="ps-story-metrics">{story.metrics.map(metric => <div key={metric.label}>
        <dt>{metric.label}</dt><dd>{metric.value}</dd>
      </div>)}</dl>
    </div>
    <figure className="ps-story-quote">
      <span aria-hidden="true" className="ps-story-mark">“</span>
      <blockquote><p>{story.quote}</p></blockquote>
      <figcaption>
        <img src={story.portrait} width={320} height={320} alt={`Portrait of ${story.person}`} loading="lazy" decoding="async"/>
        <span><strong>{story.person}</strong><span>{story.role}, {story.company}</span></span>
      </figcaption>
    </figure>
  </article>;
}

function Stories() {
  return <>
    <section aria-label="Summary outcomes" className="lp-section">
      <div className="lp-container">
        <Reveal className="lp-card ps-glance">
          <p className="ps-eyebrow">{caseStudiesCopy.glanceLabel}</p>
          <dl>{caseStudiesCopy.glance.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
        </Reveal>
      </div>
    </section>

    <section aria-label="Customer case studies" className="lp-section">
      <div className="lp-container ps-story-list">
        {caseStudies.map((story, index) => <Reveal key={story.number}><StoryCard story={story} flip={index % 2 === 1}/></Reveal>)}
      </div>
    </section>

    <section aria-labelledby="why-teams-title" className="lp-section">
      <div className="lp-container">
        <p className="ps-eyebrow">{caseStudiesCopy.whyEyebrow}</p>
        <h2 id="why-teams-title" className="lp-title ps-why-title">{caseStudiesCopy.whyTitle}</h2>
        <p className="ps-why-lead">{caseStudiesCopy.whyLead}</p>
        <ul className="ps-why">{caseStudiesCopy.whyTeamsChoose.map((reason, index) => <Reveal as="li" key={reason} delay={index * 90} className="lp-card">
          <span aria-hidden="true" className="ps-why-check"><Icon name="check" size={16}/></span>
          <p>{reason}</p>
        </Reveal>)}</ul>
      </div>
    </section>
  </>;
}

function ComingSoon() {
  return <section aria-labelledby="stories-pending" className="lp-section">
    <div className="lp-container">
      <Reveal className="lp-card ps-empty">
        <span aria-hidden="true" className="lp-feature-icon blue"><Icon name="bookmark" size={22}/></span>
        <h2 id="stories-pending" className="ps-empty-title">Customer stories are coming soon.</h2>
        <p>In the meantime, see how RecruitFlow works on your own roles.</p>
        <div className="ps-empty-actions">
          <NavLink to={links.bookDemo} className="lp-btn lp-btn-primary">Book a demo</NavLink>
          <NavLink to={links.features} className="lp-btn ps-btn-outline">See all features</NavLink>
        </div>
      </Reveal>
    </div>
  </section>;
}

export default function CaseStudiesPage() {
  return <PublicLayout page="case-studies" title="Case Studies">
    {SHOW_STORIES
      ? <PageBanner eyebrow={caseStudiesCopy.eyebrow} title={caseStudiesCopy.title} lead={caseStudiesCopy.lead}/>
      : <PageBanner eyebrow="Case studies" title="Customer stories" lead="How organisations hire with RecruitFlow."/>}
    {SHOW_STORIES ? <Stories/> : <ComingSoon/>}
    <ClosingCta/>
  </PublicLayout>;
}
