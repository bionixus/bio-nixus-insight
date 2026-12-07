import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { HelmetProvider } from 'react-helmet-async';
import { render } from '@/entry-server';
import { getCtrSeo } from '@/data/ctr-seo-overrides';
import {
  UK_HUB_DATE_MODIFIED,
  UK_HUB_DESCRIPTION,
  UK_HUB_FAQS,
  UK_HUB_H1,
  UK_HUB_OG_DESCRIPTION,
  UK_HUB_PROOF_STRIP,
  UK_HUB_TITLE,
  ukHubReviewedLabel,
} from '@/data/ukHubCopy';
import { COUNTRY_CONFIGS } from '@/lib/constants/countries';
import { buildCountryPageSchemas, buildUkHubJsonLd } from '@/lib/seo/schemas';
import { getEditorialAuthorForCountrySlug } from '@/data/editorialAuthors';

const PATH = '/healthcare-market-research/uk';

const PACKED_LINKS = [
  '/healthcare-market-research"',
  '/healthcare-market-research/europe"',
  '/healthcare-market-research/germany"',
  '/healthcare-market-research/france"',
  '/insights/top-healthcare-market-research-companies-uk-2026"',
  '/insights/top-pharmaceutical-market-research-companies-uk-2026"',
  '/insights/top-market-research-companies-uk-2026"',
  '/uk-healthcare-market-report"',
  '/uk-medical-devices-market-report"',
  '/uk-medtech-market-research"',
  '/pharma-insights-uk"',
  '/real-world-evidence-uk"',
  '/blog/nice-hta-evidence-requirements-guide"',
  '/healthcare-market-research/services/kol-mapping"',
  '/services/market-access"',
  '/services/quantitative-research"',
  '/services/qualitative-research"',
  '/heor-consulting"',
  '/methodology"',
  '/pricing"',
  '/contact"',
];

function headOf(result: Awaited<ReturnType<typeof render>>): string {
  return [result.helmetData.title, result.helmetData.meta, result.helmetData.script]
    .map((part) => part?.toString() ?? '')
    .join('\n');
}

describe('UK healthcare hub recovery 7 Dec 2026', () => {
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
    expect(ctr).toEqual({ title: UK_HUB_TITLE, description: UK_HUB_DESCRIPTION });
    expect(UK_HUB_TITLE.length).toBeLessThanOrEqual(60);
    expect(UK_HUB_TITLE.length).toBe(56);
    expect(UK_HUB_DESCRIPTION.length).toBeLessThanOrEqual(155);
    expect(UK_HUB_DESCRIPTION.length).toBeGreaterThan(130);
    expect(UK_HUB_DESCRIPTION.endsWith('...')).toBe(false);
    expect(UK_HUB_DESCRIPTION).not.toMatch(/\.\.\./);
    expect(head).toContain('Healthcare &amp; Pharma Market Research in the UK | BioNixus');
    expect(head).toContain(`content="${UK_HUB_DESCRIPTION}"`);
    expect(head).not.toContain('....');
    expect(COUNTRY_CONFIGS.uk.metaTitle).toBe(UK_HUB_TITLE);
    expect(COUNTRY_CONFIGS.uk.metaDescription).toBe(UK_HUB_DESCRIPTION);
    expect(COUNTRY_CONFIGS.uk.h1).toBe(UK_HUB_H1);
    expect(COUNTRY_CONFIGS.uk.ogDescription).toBe(UK_HUB_OG_DESCRIPTION);
    expect(COUNTRY_CONFIGS.uk.ogDescription).toContain('Europe office in London');
    expect(COUNTRY_CONFIGS.uk.ogDescription).not.toMatch(/headquartered/i);
  });

  it('renders the packed H1, opener, byline, and verified-facts tiles', () => {
    expect(html).toContain('Healthcare &amp; Pharmaceutical Market Research in the UK');
    expect(html).not.toContain('Pharmaceutical Market Research in the United Kingdom');
    expect(html).toContain('in the UK:');
    expect(html).toContain('Europe office in London');
    expect(html).toContain('NHS consultant and GP surveys');
    expect(html).toContain('127 studies in 2026 so far and 120 in 2025');
    expect(html).toContain('$10,000–$60,000');
    const author = getEditorialAuthorForCountrySlug('uk');
    expect(author?.name).toBeTruthy();
    expect(html).toContain(`By ${author?.name}`);
    expect(html).toContain(UK_HUB_PROOF_STRIP);
    expect(html).toContain('MHRA / NICE');
    expect(html).not.toMatch(/\$35B/);
    expect(html).not.toContain('Pharma Market Size');
    expect(html).not.toContain('London HQ');
    expect(html).not.toContain('14408704');
    expect(html).not.toContain('50+ NHS');
    expect(html).not.toMatch(/headquartered in London/i);
    expect(html).not.toMatch(/London-headquartered/i);
    expect(html).toContain(ukHubReviewedLabel(UK_HUB_DATE_MODIFIED));
    expect(UK_HUB_DATE_MODIFIED).toBe('2026-12-07');
    const heroAt = html.indexOf('id="report-hero-title"');
    const footerAt = html.indexOf('<footer', heroAt);
    const pageBody = html.slice(heroAt, footerAt === -1 ? undefined : footerAt);
    const emDashes: string[] = [];
    for (let from = 0, i = pageBody.indexOf('—'); i >= 0 && emDashes.length < 6; i = pageBody.indexOf('—', from)) {
      emDashes.push(pageBody.slice(Math.max(0, i - 70), i + 70).replace(/\s+/g, ' '));
      from = i + 1;
    }
    expect(emDashes, emDashes.join('\n')).toEqual([]);
  });

  it('replaces the GCC download with UK report links and shows six FAQs', () => {
    expect(html).not.toContain('Download the full GCC Healthcare Market Report 2026 sample (PDF)');
    expect(html).not.toContain('gcc-pharma-medtech-databook-2026-sample.pdf');
    expect(html).toContain('UK market reports');
    expect(html).toContain('What BioNixus runs in the UK');
    for (const href of PACKED_LINKS) {
      expect(html, href).toContain(`href="${href}`);
    }
    expect(html).not.toContain('href="/kol-mapping"');
    expect(html).not.toContain('href="/uk-market-access-research"');
    expect(html).not.toContain('href="/nhs-market-access-research"');
    for (const faq of UK_HUB_FAQS) {
      expect(html).toContain(faq.question);
    }
    expect(html).toContain('custom physician, payer, KOL and hospital research in the UK');
    expect(html).toContain('The Americas office and global HQ is in the USA');
    expect(html).toContain('AMEA office is in Cairo');
    expect(html).toContain('before and after NICE appraisal');
    expect(html).toContain('same questionnaire in the UK');
    expect(html).toContain('href="/uk-healthcare-market-report"');
    expect(html).toContain('Request a UK proposal');
    expect(html).toContain('How we price');
  });

  it('sets WebPage dateModified to the merge date and keeps named breadcrumbs and FAQPage', () => {
    const graph = buildUkHubJsonLd();
    const serialized = JSON.stringify(graph);
    expect(serialized).not.toContain('—');
    expect(graph['@graph'].map((node) => node['@type'])).toEqual([
      'WebPage',
      'Service',
      'BreadcrumbList',
      'FAQPage',
    ]);
    const webPage = graph['@graph'].find((node) => node['@type'] === 'WebPage') as { dateModified?: string };
    expect(webPage.dateModified).toBe(UK_HUB_DATE_MODIFIED);
    expect(UK_HUB_DATE_MODIFIED).toBe('2026-12-07');
    for (const node of graph['@graph']) {
      if (node['@type'] === 'WebPage') continue;
      expect(node).not.toHaveProperty('dateModified');
    }
    expect(serialized.match(/"dateModified"/g)).toEqual(['"dateModified"']);
    const crumbs = graph['@graph'].find((node) => node['@type'] === 'BreadcrumbList') as {
      itemListElement: Array<{ name: string; item: string }>;
    };
    expect(crumbs.itemListElement.map((item) => item.name)).toEqual([
      'Home',
      'Healthcare Market Research',
      'United Kingdom',
    ]);
    expect(crumbs.itemListElement.every((item) => item.name && item.item)).toBe(true);
    const faq = graph['@graph'].find((node) => node['@type'] === 'FAQPage') as {
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    };
    expect(faq.mainEntity).toHaveLength(6);
    expect(faq.mainEntity.map((item) => item.name)).toEqual(UK_HUB_FAQS.map((item) => item.question));
    expect(faq.mainEntity.map((item) => item.acceptedAnswer.text)).toEqual(UK_HUB_FAQS.map((item) => item.answer));
    expect(buildCountryPageSchemas(COUNTRY_CONFIGS.uk)).toEqual([graph]);
    expect(head).toContain('"@type":"FAQPage"');
    expect(head).toContain('"@type":"WebPage"');
    expect(head).toContain('"@type":"Service"');
    expect(head).toContain('Healthcare market research in the UK');
    expect(head).toContain('"name":"United Kingdom"');
    expect(head).toContain('"dateModified":"2026-12-07"');
    expect(head.match(/dateModified/g)).toEqual(['dateModified']);
    expect(html).not.toMatch(/\b(Ipsos|IQVIA|Kantar|GfK)\b/);
    const packed = [
      UK_HUB_TITLE,
      UK_HUB_DESCRIPTION,
      UK_HUB_H1,
      UK_HUB_OG_DESCRIPTION,
      ...UK_HUB_FAQS.flatMap((item) => [item.question, item.answer]),
    ].join('\n');
    expect(packed).not.toMatch(/\b(best|leading|top|#1|independent)\b/i);
    expect(packed).not.toContain('—');

    const freeze = JSON.parse(readFileSync(resolve(process.cwd(), 'data/seo/title-freeze.json'), 'utf8')) as {
      entries: Record<string, { frozenAt?: string; override?: { title: string; description: string } | null }>;
    };
    expect(freeze.entries[PATH].frozenAt).toBe('2026-12-07');
    expect(freeze.entries[PATH].override).toEqual({
      title: UK_HUB_TITLE,
      description: UK_HUB_DESCRIPTION,
    });
    expect(freeze.entries['/healthcare-market-research/germany'].frozenAt).toBe('2026-11-30');
    expect(freeze.entries['/healthcare-market-research/united-states'].frozenAt).toBe('2026-11-01');
    expect(freeze.entries['/iqvia-alternative'].frozenAt).toBe('2026-11-03');
    expect(freeze.entries['/iqvia-alternative'].override?.title).toBe(
      'IQVIA Alternative Middle East: Primary Research 2026 | BioNixus',
    );
  });
});
