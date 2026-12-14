import { Icon } from "../ui";
import { testimonialsCopy } from "./landingCopy";
import { links, NavLink } from "./nav";
import { ClosingCta, PageBanner, PublicLayout, Reveal } from "./PublicPage";

/**
 * Public case studies page at "/case-studies".
 * RF-SOP-WEB-01: client names and words ship only after written approval of each quote. Until then the
 * stories stay behind this flag and the page shows a "coming soon" state. Turn the flag on only once
 * testimonialsCopy holds the approved quotes.
 */
const STORIES_APPROVED = false;

function Stories() {
  return <section aria-label={testimonialsCopy.eyebrow} className="lp-section">
    <div className="lp-container">
      <ul className="ps-stories">{testimonialsCopy.quotes.map((item, index) => <Reveal as="li" key={item.id} delay={index * 90} className="lp-card ps-story">
        <span aria-hidden="true" className="ps-story-mark">“</span>
        <blockquote>{item.quote}</blockquote>
        <p className="ps-story-person"><strong>{item.name}</strong><span>{item.organisation}</span></p>
      </Reveal>)}</ul>
    </div>
  </section>;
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
    {STORIES_APPROVED
      ? <PageBanner eyebrow={testimonialsCopy.eyebrow} title={testimonialsCopy.title}/>
      : <PageBanner eyebrow="Case studies" title="Customer stories" lead="How organisations hire with RecruitFlow."/>}
    {STORIES_APPROVED ? <Stories/> : <ComingSoon/>}
    <ClosingCta/>
  </PublicLayout>;
}
