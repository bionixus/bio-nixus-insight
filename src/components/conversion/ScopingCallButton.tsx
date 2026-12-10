import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { trackCtaClick, trackFormView } from '@/lib/analytics';
import type { QUALIFICATION_FORM_NEEDS } from '@/data/qualificationFormOptions';

const LazyScopingCallDialog = lazy(() => import('@/components/conversion/ScopingCallDialog'));

type ScopingCallButtonProps = {
  ctaId: string;
  ctaLocation: string;
  sourceContext?: string;
  defaultNeed?: (typeof QUALIFICATION_FORM_NEEDS)[number];
  label?: string;
  className?: string;
  /**
   * Open the dialog on arrival when the URL hash matches, e.g. `scoping-call` for `/contact#scoping-call`.
   * Lets a CTA on another page (the static comparison pages link here) reach the form in one click.
   */
  openOnHash?: string;
};

/** Path of the same-site page the visitor came from, so the lead records which page earned the request. */
function sameSiteReferrerPath(): string {
  if (typeof document === 'undefined' || !document.referrer) return '';
  try {
    const referrer = new URL(document.referrer);
    if (referrer.hostname !== window.location.hostname) return '';
    return referrer.pathname === window.location.pathname ? '' : referrer.pathname;
  } catch {
    return '';
  }
}

/** Opens the scoping-call qualification dialog (Formspree + HighLevel); the form loads on first click. */
export function ScopingCallButton({
  ctaId,
  ctaLocation,
  sourceContext,
  defaultNeed,
  label = 'Book a 30-minute scoping call',
  className = 'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity',
  openOnHash,
}: ScopingCallButtonProps) {
  const [open, setOpen] = useState(false);
  const [requested, setRequested] = useState(false);
  const [arrivedFrom, setArrivedFrom] = useState('');

  // Runs after hydration only, so the server HTML and the first client render stay identical.
  useEffect(() => {
    if (!openOnHash) return undefined;
    const openFromHash = () => {
      if (window.location.hash !== `#${openOnHash}`) return;
      setArrivedFrom(sameSiteReferrerPath());
      trackFormView({ formId: ctaId });
      setRequested(true);
      setOpen(true);
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, [openOnHash, ctaId]);

  const dialogSourceContext = arrivedFrom
    ? `${sourceContext ? `${sourceContext}, ` : ''}from ${arrivedFrom}`
    : sourceContext;
  const handleOpen = () => {
    trackCtaClick({ ctaId, ctaLocation, targetUrl: '#qualification-form' });
    trackFormView({ formId: ctaId });
    setRequested(true);
    setOpen(true);
  };
  return (
    <>
      <button type="button" onClick={handleOpen} className={className}>
        {label} <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden />
      </button>
      {requested ? (
        <Suspense fallback={null}>
          <LazyScopingCallDialog
            open={open}
            onOpenChange={setOpen}
            formId={ctaId}
            sourceContext={dialogSourceContext}
            defaultNeed={defaultNeed}
          />
        </Suspense>
      ) : null}
    </>
  );
}

export default ScopingCallButton;
