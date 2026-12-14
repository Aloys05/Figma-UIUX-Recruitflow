import { useRef, useState, type FormEvent } from "react";
import { Icon } from "../ui";
import { featuresCopy } from "./landingCopy";
import { links, NavLink } from "./nav";
import { PageBanner, PublicLayout } from "./PublicPage";
import { serviceModels } from "./pricingCopy";

/**
 * Public "Book a demo" page at "/book-demo".
 * A native form, not a third-party embed (RF-SOP-WEB-01 asks before adding one). This mock-up has no
 * backend, so a valid request is confirmed on screen only and says so; wire `onSubmit` to the real
 * endpoint (or the agreed booking tool) before launch.
 */

type Field = "name" | "email" | "organisation" | "roles";
type Errors = Partial<Record<Field, string>>;

const roleVolumes = ["1–5 roles", "6–25 roles", "More than 25 roles"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  if (!String(data.get("name") ?? "").trim()) errors.name = "Enter your full name.";
  const email = String(data.get("email") ?? "").trim();
  if (!email) errors.email = "Enter your work email.";
  else if (!EMAIL.test(email)) errors.email = "Enter an email address like name@company.com.";
  if (!String(data.get("organisation") ?? "").trim()) errors.organisation = "Enter your organisation's name.";
  if (!data.get("roles")) errors.roles = "Choose how many roles you hire for.";
  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? <p id={id} className="ps-field-error"><Icon name="close" size={13}/>{message}</p> : null;
}

function BookingForm({ onDone }: { onDone: (name: string) => void }) {
  const [errors, setErrors] = useState<Errors>({});
  const formRef = useRef<HTMLFormElement>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const found = validate(data);
    setErrors(found);
    const first = (Object.keys(found) as Field[])[0];
    if (first) { formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    onDone(String(data.get("name")).trim().split(/\s+/)[0] ?? "");
  };

  const describe = (field: Field) => errors[field] ? `${field}-error` : undefined;
  return <form ref={formRef} noValidate onSubmit={submit} className="lp-card ps-form" aria-labelledby="form-title">
    <h2 id="form-title" className="ps-card-heading">Tell us about your hiring</h2>
    <p className="ps-form-hint">Fields marked <span aria-hidden="true">*</span><span className="sr-only">with an asterisk</span> are required.</p>
    <div className="ps-form-grid">
      <label className="ps-field">
        <span>Full name <b aria-hidden="true">*</b></span>
        <input name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={describe("name")}/>
        <FieldError id="name-error" message={errors.name}/>
      </label>
      <label className="ps-field">
        <span>Work email <b aria-hidden="true">*</b></span>
        <input name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={describe("email")}/>
        <FieldError id="email-error" message={errors.email}/>
      </label>
      <label className="ps-field">
        <span>Organisation <b aria-hidden="true">*</b></span>
        <input name="organisation" autoComplete="organization" required aria-invalid={!!errors.organisation} aria-describedby={describe("organisation")}/>
        <FieldError id="organisation-error" message={errors.organisation}/>
      </label>
      <label className="ps-field">
        <span>Your role</span>
        <input name="jobTitle" autoComplete="organization-title"/>
      </label>
    </div>

    <fieldset className="ps-fieldset" aria-describedby={describe("roles")}>
      <legend>How many roles do you hire for in a year? <b aria-hidden="true">*</b></legend>
      <div className="ps-choices">{roleVolumes.map(volume => <label key={volume} className="ps-choice">
        <input type="radio" name="roles" value={volume} aria-invalid={!!errors.roles}/><span>{volume}</span>
      </label>)}</div>
      <FieldError id="roles-error" message={errors.roles}/>
    </fieldset>

    <fieldset className="ps-fieldset">
      <legend>Which engagement model interests you?</legend>
      <div className="ps-choices">
        {serviceModels.map(model => <label key={model.key} className="ps-choice"><input type="radio" name="model" value={model.key}/><span>{model.name}</span></label>)}
        <label className="ps-choice"><input type="radio" name="model" value="unsure" defaultChecked/><span>Not sure yet</span></label>
      </div>
    </fieldset>

    <label className="ps-field">
      <span>Anything we should know?</span>
      <textarea name="message" rows={4}/>
    </label>

    <button type="submit" className="lp-btn lp-btn-primary ps-submit">Request a demo <Icon name="arrow" size={16}/></button>
  </form>;
}

function Confirmation({ name }: { name: string }) {
  return <div className="lp-card ps-form ps-done" role="status">
    <span aria-hidden="true" className="ps-done-icon"><Icon name="check" size={26}/></span>
    <h2 className="ps-card-heading">Thanks{name ? `, ${name}` : ""}. Your request is ready.</h2>
    <p>This preview doesn't send requests yet, so nobody has been contacted.</p>
    <div className="ps-empty-actions">
      <NavLink to={links.features} className="lp-btn lp-btn-primary">See all features</NavLink>
      <NavLink to={links.pricing} className="lp-btn ps-btn-outline">View pricing</NavLink>
    </div>
  </div>;
}

export default function BookDemoPage() {
  const [doneName, setDoneName] = useState<string | null>(null);
  return <PublicLayout page="book-demo" title="Book a demo">
    <PageBanner eyebrow="Book a demo" title="See RecruitFlow on your roles." lead="Tell us about your hiring and we'll arrange a time to walk you through the platform."/>
    <section aria-label="Booking" className="lp-section">
      <div className="lp-container ps-booking">
        {doneName === null ? <BookingForm onDone={setDoneName}/> : <Confirmation name={doneName}/>}
        <aside className="lp-card ps-booking-aside" aria-labelledby="cover-title">
          <h2 id="cover-title" className="ps-card-heading">What we can cover</h2>
          <ul className="pr-checks">{featuresCopy.features.map(feature => <li key={feature.title}><Icon name="check" size={15}/><span>{feature.title}</span></li>)}</ul>
          <div className="ps-aside-links">
            <NavLink to={links.pricing}>Pricing questions? View pricing <Icon name="arrow" size={14}/></NavLink>
            <NavLink to={links.getStarted}>Ready now? Get started <Icon name="arrow" size={14}/></NavLink>
          </div>
        </aside>
      </div>
    </section>
  </PublicLayout>;
}
