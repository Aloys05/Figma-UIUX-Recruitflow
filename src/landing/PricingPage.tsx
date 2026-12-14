import { useState } from "react";
import { Icon } from "../ui";
import { billingNotes, commercialTerms, packages, pricingControls, pricingIntro, serviceModels, usageCopy, vatNote, type BillingPeriod, type ServiceModel } from "./pricingCopy";
import { ClosingCta, PageBanner, PublicLayout } from "./PublicPage";

/**
 * Public pricing page at "/pricing". Same theme, header, footer and components as the landing page
 * (RF-SOP-WEB-01 design rules: tokens only, reuse before you build). Copy is word for word from
 * pricingCopy.ts; prices are shown as the pricing document prints them and are never recalculated.
 */

const HIGHLIGHTED = "enterprise";

function ServiceModels() {
  return <section aria-label={pricingControls.modelLabel} className="lp-section">
    <div className="lp-container">
      <ul className="pr-models">{serviceModels.map(item => <li key={item.key} className="lp-card">
        <h2 className="pr-card-title">{item.name}</h2>
        <p className="pr-tagline">{item.tagline}</p>
        {item.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </li>)}</ul>
    </div>
  </section>;
}

function Controls({ model, period, onModel, onPeriod }: { model: ServiceModel; period: BillingPeriod; onModel: (value: ServiceModel) => void; onPeriod: (value: BillingPeriod) => void }) {
  return <div className="pr-controls">
    <div className="pr-toggle-group">
      <span id="pr-model-label" className="pr-toggle-label">{pricingControls.modelLabel}</span>
      <div role="group" aria-labelledby="pr-model-label" className="pr-segmented">
        {serviceModels.map(item => <button key={item.key} type="button" aria-pressed={model === item.key} onClick={() => onModel(item.key)}>{item.shortName}</button>)}
      </div>
    </div>
    <div className="pr-toggle-group">
      <span id="pr-period-label" className="pr-toggle-label">{pricingControls.periodLabel}</span>
      <div role="group" aria-labelledby="pr-period-label" className="pr-segmented">
        {pricingControls.periods.map(item => <button key={item.key} type="button" aria-pressed={period === item.key} onClick={() => onPeriod(item.key)}>{item.label}</button>)}
      </div>
    </div>
    <p className="pr-vat">{vatNote}</p>
  </div>;
}

function PackageCard({ pkg, model, period }: { pkg: (typeof packages)[number]; model: ServiceModel; period: BillingPeriod }) {
  const suffix = pricingControls.periods.find(item => item.key === period)?.suffix ?? "";
  const modelName = serviceModels.find(item => item.key === model)?.shortName ?? "";
  const highlighted = pkg.key === HIGHLIGHTED;
  return <li className={`lp-card pr-package${highlighted ? " is-highlighted" : ""}`}>
    <h3 className="pr-package-name">{pkg.name}</h3>
    <p>{pkg.description}</p>
    <p className="pr-price"><strong>{pkg.prices[model][period]}</strong> <span>{suffix} · {modelName}</span></p>
    <dl className="pr-limits">{pkg.limits.map(limit => <div key={limit.label}><dt>{limit.label}</dt><dd>{limit.value}</dd></div>)}</dl>
    {pkg.includesFrom && <p className="pr-includes">{pkg.includesFrom}</p>}
    <ul className="pr-checks">{pkg.features.map(feature => <li key={feature}><Icon name="check" size={15}/><span>{feature}</span></li>)}</ul>
  </li>;
}

function Packages() {
  const [model, setModel] = useState<ServiceModel>("diy");
  const [period, setPeriod] = useState<BillingPeriod>("quarterly");
  const modelName = serviceModels.find(item => item.key === model)?.shortName ?? "";
  const periodLabel = pricingControls.periods.find(item => item.key === period)?.label ?? "";
  return <section aria-labelledby="packages-title" className="lp-section">
    <div className="lp-container">
      <h2 id="packages-title" className="sr-only">Packages</h2>
      <Controls model={model} period={period} onModel={setModel} onPeriod={setPeriod}/>
      <p className="lp-body lp-narrow pr-billing-note">{billingNotes[period]}</p>
      <p className="sr-only" aria-live="polite">{`Showing ${modelName} ${periodLabel.toLowerCase()} prices.`}</p>
      <ul className="pr-packages">{packages.map(pkg => <PackageCard key={pkg.key} pkg={pkg} model={model} period={period}/>)}</ul>
    </div>
  </section>;
}

function Terms() {
  return <section aria-label={commercialTerms.title} className="lp-section">
    <div className="lp-container pr-terms">
      <div className="lp-card">
        <h2 className="pr-card-title">{usageCopy.title}</h2>
        {usageCopy.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        <div className="pr-example">
          <p className="pr-includes">{usageCopy.exampleLabel}</p>
          {usageCopy.exampleLines.map(line => <p key={line}>{line}</p>)}
        </div>
      </div>
      <div className="lp-card">
        <h2 className="pr-card-title">{commercialTerms.title}</h2>
        <ul className="pr-checks">{commercialTerms.terms.map(term => <li key={term}><Icon name="check" size={15}/><span>{term}</span></li>)}</ul>
      </div>
    </div>
  </section>;
}

export default function PricingPage() {
  return <PublicLayout page="pricing" title="Pricing">
    <PageBanner eyebrow={pricingIntro.eyebrow} title={pricingIntro.title} lead={pricingIntro.lead}/>
    <ServiceModels/>
    <Packages/>
    <Terms/>
    <ClosingCta/>
  </PublicLayout>;
}
