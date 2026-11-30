/**
 * Visible therapy-chip labels. Slugs stay in the URL; the chip text does not.
 * "rare-diseases" renders as "Rare diseases".
 */
const THERAPY_DISPLAY_LABELS: Record<string, string> = {
  oncology: 'Oncology',
  immunology: 'Immunology',
  biologics: 'Biologics',
  'rare-diseases': 'Rare diseases',
  diabetes: 'Diabetes',
  respiratory: 'Respiratory',
  vaccines: 'Vaccines',
  cardiology: 'Cardiology',
  'aesthetic-medicine': 'Aesthetic medicine',
  'neurology-cns': 'Neurology and CNS',
  'diabetes-metabolic': 'Diabetes and metabolic',
  'cancer-diagnostics': 'Cancer diagnostics',
  'immunology-biologics': 'Immunology and biologics',
  'digital-health': 'Digital health',
  dermatology: 'Dermatology',
  biosimilars: 'Biosimilars',
};

export function therapyDisplayLabel(slug: string): string {
  const known = THERAPY_DISPLAY_LABELS[slug];
  if (known) return known;
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}
