/**
 * The Calendly booking page used by the reference site, embedded on /book-demo when
 * landingFlags.showDemoCalendar is on (refrane-rebuild). Calendly takes its colours as URL parameters, so these mirror the
 * theme tokens (--lp-surface, --lp-ink, --lp-brand in landing.css): change them together.
 */
const pageUrl = 'https://calendly.com/evenhashikutuva-1/discovery-call';

export const calendlyOrigin = 'https://calendly.com';

export const demoCalendar = {
  pageUrl
} as const;

/**
 * The inline embed URL in Calendly's own layout (event details beside the calendar). embed_type and
 * embed_domain make Calendly post its content height so the frame can fit it.
 */
export function calendarEmbedUrl(host: string): string {
  const params = new URLSearchParams({
    embed_type: 'Inline',
    embed_domain: host,
    hide_gdpr_banner: '1',
    background_color: 'ffffff',
    text_color: '1a1d35',
    primary_color: '0060f0'
  });
  return `${pageUrl}?${params.toString()}`;
}

/** Smallest height Calendly reports for real content (the empty month view is about 600px). */
export const minCalendarHeight = 320;

/** Reads the height from a Calendly "calendly.page_height" message, or null for any other message. */
export function calendlyHeight(event: MessageEvent): number | null {
  if (event.origin !== calendlyOrigin) return null;
  const data = event.data as {
    event?: unknown;
    payload?: { height?: unknown };
  } | null;
  if (!data || data.event !== 'calendly.page_height') return null;
  const height = Number.parseInt(String(data.payload?.height ?? ''), 10);
  // Calendly posts a few tiny heights while it boots: ignore them so the frame never collapses.
  return Number.isFinite(height) && height >= minCalendarHeight ? height : null;
}
