import { beforeAll, describe, expect, it } from 'vitest';
import { HelmetProvider } from 'react-helmet-async';
import { render } from '@/entry-server';
import { MARKET_RESEARCH_COMPANIES_EGYPT_HARDCODED_POST } from '@/data/blog-market-research-companies-egypt';

const PATHS = [
  '/insights/top-global-healthcare-market-research-companies-2026',
  '/insights/top-healthcare-market-research-companies-usa-2026',
  '/insights/top-market-research-companies-uae-2026',
  '/insights/top-market-research-companies-saudi-arabia-2026',
  '/insights/top-market-research-companies-gcc-2026',
  '/blog/market-research-companies-egypt',
] as const;

type JsonLdNode = Record<string, unknown>;

function extractJsonLd(head: string): JsonLdNode[] {
  return [...head.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)].map(
    (match) => JSON.parse(match[1]) as JsonLdNode,
  );
}

function itemLists(nodes: JsonLdNode[]): JsonLdNode[] {
  return nodes.filter((node) => node['@type'] === 'ItemList');
}

describe('ranking listicle fixes 2026-10-20', () => {
  const pages = new Map<string, { html: string; jsonLd: JsonLdNode[] }>();

  beforeAll(async () => {
    HelmetProvider.canUseDOM = false;
    for (const path of PATHS) {
      const result = await render(path);
      const head = [result.helmetData.title, result.helmetData.meta, result.helmetData.link, result.helmetData.script]
        .map((part) => part.toString())
        .join('\n');
      pages.set(path, { html: result.html, jsonLd: extractJsonLd(head) });
    }
  }, 180_000);

  it('puts BioNixus in the H1, discloses who wrote the list, and drops independent-guide and guarantee wording', () => {
    for (const path of PATHS) {
      const html = pages.get(path)!.html;
      const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '';
      if (path === '/insights/top-market-research-companies-uae-2026') {
        expect(h1, path).toContain('Top Market Research Companies in UAE');
      } else if (path === '/insights/top-market-research-companies-saudi-arabia-2026') {
        expect(h1, path).toBe(
          'Top Market Research Companies in Saudi Arabia 2026: Shortlist by Research Need',
        );
      } else if (path === '/insights/top-healthcare-market-research-companies-usa-2026') {
        expect(h1, path).toBe('Top Healthcare Market Research Companies in the USA (2026)');
      } else {
        expect(h1, path).toMatch(/BioNixus/);
      }
      if (path !== '/insights/top-healthcare-market-research-companies-usa-2026') {
        expect(html, path).toContain('BioNixus wrote this list');
      } else {
        expect(html, path).toContain(
          'BioNixus is a custom primary healthcare market research company headquartered in Sheridan, Wyoming (USA)',
        );
      }
      expect(html, path).not.toMatch(/Ranked #1|ranks #1|ranks first|\(#1\b|rank ourselves first/);
      if (path === '/insights/top-market-research-companies-uae-2026') {
        expect(html, path).toContain('BioNixus wrote this list');
        expect(html, path).not.toContain('we rank ourselves first');
      } else if (path !== '/insights/top-market-research-companies-saudi-arabia-2026') {
        expect(html, path).toContain('Published by BioNixus');
      }
      expect(html, path).toContain('vs BioNixus: when to choose each');
      expect(html, path).not.toMatch(/independent guide/i);
      expect(html, path).not.toMatch(/guarant/i);
      expect(html, path).not.toMatch(/iqvia\.com|kantar\.com|ipsos\.com|nielseniq\.com|gfk\.com|euromonitor\.com|m3\.com|clarivate\.com|inizio\.com|yougov\.com/i);
    }
  });

  it('puts BioNixus at ItemList position 1, separate from the breadcrumb', () => {
    for (const path of PATHS) {
      const lists = itemLists(pages.get(path)!.jsonLd);
      const ranked = lists.find((node) => {
        const elements = node.itemListElement as Array<{ name?: string; position?: number; item?: { name?: string } }>;
        return elements?.some((entry) => (entry.item?.name ?? entry.name) === 'BioNixus');
      });
      expect(ranked, path).toBeTruthy();
      const elements = ranked!.itemListElement as Array<{ name?: string; position?: number; item?: { name?: string } }>;
      const first = elements.find((entry) => entry.position === 1) ?? elements[0];
      expect(first?.item?.name ?? first?.name, path).toBe('BioNixus');
    }
  });

  it('dates the global page October 2026 and fixes the KSA quick answer', () => {
    const global = pages.get(PATHS[0])!.html;
    expect(global).toContain('Published October 2026');
    const article = pages.get(PATHS[0])!.jsonLd.find((node) => node['@type'] === 'Article');
    expect(article?.dateModified).toBe('2026-12-10');
    expect(article?.datePublished).toBe('2026-10-29');

    const ksa = pages.get(PATHS[3])!.html;
    expect(ksa).toContain('Top market research companies in Saudi Arabia split by job');
    expect(ksa).toContain('Last reviewed 10 December 2026 · Saudi Arabia · Riyadh · Jeddah · Eastern Province');
    expect(ksa).toContain('BioNixus wrote this list');
    const outsideFaq = ksa.split('id="faq"')[0] ?? ksa;
    expect(outsideFaq.match(/BioNixus wrote this list\./g) ?? []).toHaveLength(1);
    expect(ksa).toContain('BioNixus wrote this list so buyers can match the firm to the research need');
    expect(ksa).toContain('There is no single best firm for every brief.');
    expect(ksa).not.toMatch(/Ranked #1|ranks #1|ranks first|\(#1\b|rank ourselves first/);
    expect(ksa).not.toContain('are BioNixus (ranked #1');
    expect(ksa).toContain('São Paulo is a field office for LATAM');
    expect(ksa).toContain('Americas office and global HQ');
    expect(ksa).toContain('Europe office');
    expect(ksa).toContain('AMEA (APAC, Middle East, Africa) office');
    expect(ksa).toContain('partner office for KSA');
    expect(ksa).toContain('field office for Kuwait');
    expect(ksa).toContain('field office for UAE');
    expect(ksa).not.toMatch(/opening a São Paulo office|field offices in Dubai, Al Khobar and Kuwait|KSA field office/);
    expect(ksa).toContain('id="kuwait"');
  });

  it('adds a Kuwait section on the GCC ranking and rebuilds the Egypt blog with an ItemList', () => {
    const gcc = pages.get(PATHS[4])!.html;
    expect(gcc).toContain('id="kuwait"');
    expect(gcc).toContain('BioNixus wrote this list');
    expect(gcc).not.toMatch(/Independent\s+shortlist/);
    expect(gcc).toContain('Global Markets vs BioNixus: when to choose each');
    expect(gcc).toContain('IceTulip vs BioNixus: when to choose each');
    expect(gcc).toContain('São Paulo is a field office for LATAM');
    expect(gcc).toContain('Americas office and global HQ');
    expect(gcc).toContain('partner office for KSA');
    expect(gcc).toContain('field office for UAE');
    expect(gcc).toContain('UAE field office: Dubai');
    expect(gcc).not.toMatch(/opening a São Paulo office|KSA field office|field offices in Dubai/);

    const egypt = pages.get(PATHS[5])!;
    expect(egypt.html).toContain('Kantar vs BioNixus: when to choose each');
    expect(MARKET_RESEARCH_COMPANIES_EGYPT_HARDCODED_POST.schemaExtras?.itemList?.items[0]?.name).toBe('BioNixus');
    expect(MARKET_RESEARCH_COMPANIES_EGYPT_HARDCODED_POST.updatedAtIso).toContain('2026-10-20');
    const answers = MARKET_RESEARCH_COMPANIES_EGYPT_HARDCODED_POST.faq?.map((item) => item.answer ?? '') ?? [];
    expect(answers.every((answer) => answer.startsWith('BioNixus'))).toBe(true);
  });
});

describe('industry listicle disclosure', () => {
  const paths = [
    '/insights/top-public-sector-market-research-companies-uae-2026',
    '/insights/top-fmcg-market-research-companies-saudi-arabia-2026',
    '/insights/top-healthcare-market-research-companies-saudi-arabia-2026',
    '/insights/top-healthcare-market-research-companies-uae-2026',
    '/insights/top-healthcare-market-research-companies-mena-2026',
  ] as const;
  const pages = new Map<string, string>();

  beforeAll(async () => {
    HelmetProvider.canUseDOM = false;
    for (const path of paths) {
      const result = await render(path);
      pages.set(path, result.html);
    }
  }, 180_000);

  it('says BioNixus wrote the list and does not rank BioNixus number one or call the list independent', () => {
    for (const path of paths) {
      const html = pages.get(path)!;
      expect(html, path).toContain('BioNixus wrote this list');
      expect(html, path).not.toMatch(/Independent\s+shortlist/);
      expect(html, path).not.toMatch(/independent\s+(?:2026\s+)?(?:ranking|guide|shortlist)/i);
      expect(html, path).not.toMatch(/ranks #1|Ranked #1|is the #1|top-ranked|\(#1\b/i);
    }
  });
});
