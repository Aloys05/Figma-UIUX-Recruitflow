import { Icon, type IconName } from "../ui";
import { featuresCopy, showcaseCopy, type FeatureIcon } from "./landingCopy";
import { asset } from "./nav";
import { ClosingCta, PageBanner, PublicLayout, Reveal } from "./PublicPage";

/** Public features page at "/features": the six feature cards and the product screenshots. Copy is word for word from landingCopy.ts. */

const featureIcons: Record<FeatureIcon, IconName> = {
  screening: "search",
  shortlists: "filter",
  portal: "users",
  jobBoard: "briefcase",
  email: "mail",
  link: "external",
};
const featureAccents = ["blue", "sky", "green", "amber", "red", "purple"];

function FeatureGrid() {
  return <section aria-label={featuresCopy.eyebrow} className="lp-section">
    <div className="lp-container">
      <ul className="lp-features">{featuresCopy.features.map((feature, index) => <Reveal as="li" key={feature.title} delay={(index % 3) * 90} className="lp-card lp-feature">
        <span aria-hidden="true" className={`lp-feature-icon ${featureAccents[index % featureAccents.length]}`}><Icon name={featureIcons[feature.icon]} size={20}/></span>
        <h2 className="ps-card-heading">{feature.title}</h2>
        <p>{feature.description}</p>
      </Reveal>)}</ul>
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

export default function FeaturesPage() {
  return <PublicLayout page="features" title="Features">
    <PageBanner eyebrow={featuresCopy.eyebrow} title={featuresCopy.title}/>
    <FeatureGrid/>
    <Showcase/>
    <ClosingCta/>
  </PublicLayout>;
}
