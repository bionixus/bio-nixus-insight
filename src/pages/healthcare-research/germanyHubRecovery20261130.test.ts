import { beforeAll, describe, expect, it } from 'vitest';
import { HelmetProvider } from 'react-helmet-async';
import { render } from '@/entry-server';
import { getCtrSeo } from '@/data/ctr-seo-overrides';
import {
  GERMANY_HUB_DATE_MODIFIED,
  GERMANY_HUB_DESCRIPTION,
  GERMANY_HUB_FAQS,
  GERMANY_HUB_H1,
  GERMANY_HUB_PROOF_STRIP,
  GERMANY_HUB_REVIEWED,
  GERMANY_HUB_TITLE,
} from '@/data/germanyHubCopy';
import { COUNTRY_CONFIGS } from '@/lib/constants/countries';
import { buildCountryPageSchemas, buildGermanyHubJsonLd } from '@/lib/seo/schemas';
import { getEditorialAuthorForCountrySlug } from '@/data/editorialAuthors';

const PATH = '/healthcare-market-research/germany';

const PACKED_LINKS = [
  '/healthcare-market-research"',
  '/healthcare-market-research/europe"',
  '/healthcare-market-research/uk"',
  '/healthcare-market-research/france"',
  '/insights/top-healthcare-market-research-companies-germany-2026"',
  '/insights/top-market-research-companies-germany-2026"',
  '/germany-healthcare-market-report"',
  '/germany-medical-devices-market-report"',
  '/market-reports/germany-diabetes-market-report"',
  '/pharma-insights-germany"',
  '/real-world-evidence-germany"',
  '/healthcare-market-research/services/kol-mapping"',
  '/services/market-access"',
  '/heor-consulting"',
  '/methodology"',
  '/pricing"',
  '/contact"',
  '/insights/top-healthcare-market-research-companies-europe-2026"',
];

function headOf(result: Awaited<ReturnType<typeof render>>): string {
  return [result.helmetData.title, result.helmetData.meta, result.helmetData.script]
    .map((part) => part?.toString() ?? '')
    .join('\n');
}

describe('Germany healthcare hub recovery 30 Nov 2026', () => {
  let html = '';
  let head = '';

  beforeAll(async () => {
    HelmetProvider.canUseDOM = false;
    const result = await render(PATH);
    html = result.html;
    head = headOf(result);
  }, 180_000);

  it('reads the CTR map and ships the packed title and full meta without an ellipsis', () => {
    const ctr = getCtrSeo(PATH);
    expect(ctr).toEqual({ title: GERMANY_HUB_TITLE, description: GERMANY_HUB_DESCRIPTION });
    expect(GERMANY_HUB_TITLE.length).toBeLessThanOrEqual(60);
    expect(GERMANY_HUB_DESCRIPTION.length).toBeLessThanOrEqual(155);
    expect(GERMANY_HUB_DESCRIPTION.length).toBeGreaterThan(130);
    expect(GERMANY_HUB_DESCRIPTION.endsWith('...')).toBe(false);
    expect(GERMANY_HUB_DESCRIPTION).not.toMatch(/and\.\.\.$/);
    expect(head).toContain('Market Research Germany: Pharma &amp; Healthcare | BioNixus');
    expect(head).toContain(`content="${GERMANY_HUB_DESCRIPTION}"`);
    expect(head).not.toContain('and...');
    expect(COUNTRY_CONFIGS.germany.metaTitle).toBe(GERMANY_HUB_TITLE);
    expect(COUNTRY_CONFIGS.germany.metaDescription).toBe(GERMANY_HUB_DESCRIPTION);
  });

  it('renders the packed H1, opener, byline, proof strip, and review line', () => {
    expect(html).toContain(GERMANY_HUB_H1);
    expect(html).not.toContain('Pharmaceutical Market Research in Germany');
    expect(html).toContain('Europe office in London');
    expect(html).toContain('German–English fieldwork');
    expect(html).toContain('in Germany:');
    expect(html).not.toContain('in Germany—');
    expect(html).not.toContain('in Germany —');
    expect(html).toContain('By Armela Belba');
    expect(getEditorialAuthorForCountrySlug('germany')?.name).toBe('Armela Belba');
    expect(html).toContain(GERMANY_HUB_PROOF_STRIP);
    expect(html).toContain(GERMANY_HUB_REVIEWED);
    expect(html).not.toMatch(/\$70B/);
    expect(html).not.toContain('Pharma Market Size');
  });

  it('replaces the GCC download with Germany report links and shows six FAQs', () => {
    expect(html).not.toContain('Download the full GCC Healthcare Market Report 2026 sample (PDF)');
    expect(html).not.toContain('gcc-pharma-medtech-databook-2026-sample.pdf');
    expect(html).toContain('Germany market reports');
    for (const href of PACKED_LINKS) {
      expect(html, href).toContain(`href="${href}`);
    }
    expect(html).not.toContain('href="/healthcare-market-research/services/market-access"');
    for (const faq of GERMANY_HUB_FAQS) {
      expect(html).toContain(faq.question);
    }
    expect(html).toContain('custom physician, payer, KOL and hospital research in Germany');
    expect(html).toContain('sickness-fund advisers');
    expect(html).toContain('$10,000–$60,000');
    expect(html).toContain('For market data, see the');
    expect(html).toContain('same questionnaire in Germany');
    expect(html).toContain('href="/germany-healthcare-market-report"');
    expect(html).toContain('Rare diseases');
    expect(html).not.toContain('rare-diseases market research');
  });

  it('sets WebPage dateModified to the merge date and keeps competitor names out of the page', () => {
    const graph = buildGermanyHubJsonLd();
    const serialized = JSON.stringify(graph);
    expect(serialized).not.toContain('—');
    expect(graph['@graph'].map((node) => node['@type'])).toEqual([
      'WebPage',
      'Service',
      'BreadcrumbList',
      'FAQPage',
    ]);
    const webPage = graph['@graph'].find((node) => node['@type'] === 'WebPage') as { dateModified?: string };
    expect(webPage.dateModified).toBe(GERMANY_HUB_DATE_MODIFIED);
    expect(GERMANY_HUB_DATE_MODIFIED).toBe('2026-11-30');
    for (const node of graph['@graph']) {
      if (node['@type'] === 'WebPage') continue;
      expect(node).not.toHaveProperty('dateModified');
    }
    expect(serialized.match(/"dateModified"/g)).toEqual(['"dateModified"']);
    const faq = graph['@graph'].find((node) => node['@type'] === 'FAQPage') as {
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    };
    expect(faq.mainEntity).toHaveLength(6);
    expect(faq.mainEntity.map((item) => item.name)).toEqual(GERMANY_HUB_FAQS.map((item) => item.question));
    expect(buildCountryPageSchemas(COUNTRY_CONFIGS.germany)).toEqual([graph]);
    expect(head).toContain('"@type":"FAQPage"');
    expect(head).toContain('Healthcare market research in Germany');
    expect(head).toContain('"dateModified":"2026-11-30"');
    expect(head.match(/dateModified/g)).toEqual(['dateModified']);
    expect(html).not.toMatch(/\b(Ipsos|IQVIA|Kantar|GfK)\b/);
    const packed = [GERMANY_HUB_TITLE, GERMANY_HUB_DESCRIPTION, GERMANY_HUB_H1, ...GERMANY_HUB_FAQS.flatMap((item) => [item.question, item.answer])].join('\n');
    expect(packed).not.toMatch(/\b(best|leading|top|#1|independent)\b/i);
    expect(packed).not.toContain('—');
  });
});
