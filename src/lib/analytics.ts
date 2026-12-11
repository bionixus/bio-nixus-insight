type EventParams = Record<string, string | number | boolean | undefined>;

/**
 * Page path sent to analytics. Keeps the query string, including utm_*, gclid,
 * and fbclid. Callers must read this from the live location and must not
 * replace the URL before the hit is queued.
 */
export function analyticsPagePath(loc?: { pathname?: string; search?: string }): string {
  const pathname = loc?.pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '');
  const search = loc?.search ?? (typeof window !== 'undefined' ? window.location.search : '');
  return `${pathname}${search}`;
}

/** Pushes an analytics event to the GTM dataLayer. Consent is enforced by Consent Mode v2 in GTM, so there is no client-side consent gate here. */
export function trackGaEvent(eventName: string, params: EventParams = {}) {
  if (typeof window === 'undefined') return;
  const clean: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== '') clean[k] = v;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...clean });
}

/** Fires when a visitor clicks a primary/secondary call-to-action (e.g. "Book a briefing call"). */
export function trackCtaClick(params: { ctaId: string; ctaLocation: string; targetUrl: string }) {
  trackGaEvent('cta_click', {
    cta_id: params.ctaId,
    cta_location: params.ctaLocation,
    target_url: params.targetUrl,
    page_path: analyticsPagePath(),
  });
}

/** Fires once a lead-capture form actually succeeds (not on every submit attempt). */
export function trackLeadSubmitted(params: { formId?: string }) {
  trackGaEvent('lead_submitted', {
    form_id: params.formId,
    page_path: analyticsPagePath(),
  });
}

/**
 * Fires once a "Book a 30-minute scoping call" request succeeds — the meeting-request KPI.
 * Carries no personal data: only the form, page and the qualification answers.
 */
export function trackMeetingBooked(params: {
  formId: string;
  sourceContext?: string;
  need?: string;
  budget?: string;
  timeline?: string;
  markets?: string;
}) {
  const payload = {
    form_id: params.formId,
    source_context: params.sourceContext || undefined,
    need: params.need || undefined,
    budget: params.budget || undefined,
    timeline: params.timeline || undefined,
    markets: params.markets || undefined,
    page_path: analyticsPagePath(),
  };
  trackGaEvent('meeting_requested', payload);
  trackGaEvent('meeting_booked', payload);
}

/** Fires when a visitor opens the self-serve scheduling link after requesting a scoping call. */
export function trackMeetingLinkClicked(params: { formId: string; sourceContext?: string; targetUrl: string }) {
  trackGaEvent('meeting_link_clicked', {
    form_id: params.formId,
    source_context: params.sourceContext || undefined,
    target_url: params.targetUrl,
    page_path: analyticsPagePath(),
  });
}

/** Fires when a lead-capture form becomes visible/opens (dialog opened, section scrolled into view). */
export function trackFormView(params: { formId: string }) {
  trackGaEvent('form_view', { form_id: params.formId });
}

/** Fires on the first field interaction within a lead-capture form (once per open). */
export function trackFormStart(params: { formId: string }) {
  trackGaEvent('form_start', { form_id: params.formId });
}
