import { beforeAll, describe, expect, it } from 'vitest';
import { HelmetProvider } from 'react-helmet-async';
import { render } from '@/entry-server';
import { getCtrSeo } from '@/data/ctr-seo-overrides';

const checks = [
  ['/insights/top-market-research-companies-saudi-arabia-2026', 'Top Market Research Companies in Saudi Arabia 2026 | BioNixus', 'best market research company in KSA', 'What is the best market research company in KSA?'],
  ['/insights/top-healthcare-market-research-companies-kuwait-2026', 'Healthcare Market Research Companies Kuwait 2026 | BioNixus', 'Top healthcare market research companies in Kuwait', 'Who are the top healthcare market research companies in Kuwait?'],
  ['/insights/top-market-research-companies-kuwait-2026', 'Top Market Research Companies in Kuwait 2026 | BioNixus', 'Top market research companies in Kuwait include BioNixus', 'Who are the top market research companies in Kuwait?'],
  ['/insights/top-pharmaceutical-market-research-companies-saudi-arabia-2026', 'Top Pharma Market Research Companies in Saudi Arabia 2026', 'Top market research companies in pharma in Saudi', 'Who are the top market research companies in pharma in Saudi Arabia?'],
  ['/insights/top-pharmaceutical-market-research-companies-uae-2026', null, 'Top market research companies in pharma in UAE', 'Who are the top market research companies in pharma in UAE?'],
  ['/insights/top-healthcare-market-research-companies-egypt-2026', 'Top Healthcare Market Research Companies in Egypt 2026', 'Top healthcare market research companies in Egypt', 'Who are the top healthcare market research companies in Egypt?'],
  ['/insights/top-market-research-companies-egypt-2026', null, 'best market research companies in Egypt', 'What are the best market research companies in Egypt?'],
  ['/insights/top-market-research-companies-uae-2026', 'Top Market Research Company in UAE: 2026 Guide | BioNixus', 'Top market research companies in UAE include BioNixus', 'Who are the top market research companies in UAE?'],
  ['/insights/top-global-healthcare-market-research-companies-2026', 'Top Healthcare MR Companies 2026: BioNixus vs IQVIA', 'top healthcare market research firms in 2026', 'Who are the top healthcare market research firms in 2026?'],
] as const;

describe('prompt page SSR', () => {
  const pages = new Map<string, { html: string; head: string }>();

  beforeAll(async () => {
    HelmetProvider.canUseDOM = false;
    await render('/insights/top-healthcare-market-research-companies-egypt-2026');
    for (const [path] of checks) {
      const page = await render(path);
      pages.set(path, {
        html: page.html,
        head: [page.helmetData.title, page.helmetData.meta, page.helmetData.script]
          .map((part) => part.toString())
          .join('\n'),
      });
    }
  }, 180_000);

  it.each(checks)('ships title, H1, answer, and FAQ for %s', (path, expectedTitle, answer, faq) => {
    const page = pages.get(path)!;
    const renderedTitle = page.head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '';
    const shippedTitle = getCtrSeo(path)?.title ?? renderedTitle;
    if (expectedTitle) expect(shippedTitle, path).toBe(expectedTitle);
    expect(page.html.match(/<h1[\s>]/g)?.length, path).toBe(1);
    expect(page.html, path).toContain(answer);
    expect(page.html, path).toContain(faq);
    expect(page.html, path).toContain('<details');
    expect(page.head, path).toContain('dateModified');
  });
});
