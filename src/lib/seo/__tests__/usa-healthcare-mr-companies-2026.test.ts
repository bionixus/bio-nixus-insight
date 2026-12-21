import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ALSAADANY_AUTHOR, getEditorialAuthor, MENA_AUTHORS, WESTERN_AUTHORS } from '@/data/editorialAuthors';
import { getCtrSeo } from '@/data/ctr-seo-overrides';
import { buildListicleItemListSchema } from '@/data/listicleItemListSchema';
import { RANKING_PUBLISHED_BY } from '@/data/rankingDisclosure';
import { isValidSchemaNode } from '@/components/SchemaMarkup';
import {
  USA_HEALTHCARE_MR_CTA_ID,
  USA_HEALTHCARE_MR_DATE_MODIFIED,
  USA_HEALTHCARE_MR_DESCRIPTION,
  USA_HEALTHCARE_MR_FAQS,
  USA_HEALTHCARE_MR_FIRMS,
  USA_HEALTHCARE_MR_H1,
  USA_HEALTHCARE_MR_PATH,
  USA_HEALTHCARE_MR_TITLE,
} from '@/pages/TopHealthcareMarketResearchCompaniesUsa2026';

const root = join(process.cwd());
const pageSource = readFileSync(join(root, 'src/pages/TopHealthcareMarketResearchCompaniesUsa2026.tsx'), 'utf8');
const sisterSource = readFileSync(join(root, 'src/pages/TopMarketResearchCompaniesUsa2026.tsx'), 'utf8');
const llms = readFileSync(join(root, 'public/llms.txt'), 'utf8');
const llmsFull = readFileSync(join(root, 'public/llms-full.txt'), 'utf8');
const sitemap = readFileSync(join(root, 'public/sitemap.xml'), 'utf8');
const hub = readFileSync(join(root, 'src/pages/healthcare-research/HubPage.tsx'), 'utf8');
const iqviaHtml = readFileSync(join(root, 'public/conf/iqvia-alternative.html'), 'utf8');
const homeExplore = readFileSync(join(root, 'src/components/home/HomeExploreResearchSection.tsx'), 'utf8');
const usaCompanies = readFileSync(join(root, 'src/pages/UsaPharmaCompanies.tsx'), 'utf8');
const usaGeneralListicle = readFileSync(join(root, 'src/pages/TopMarketResearchCompaniesUsa2026.tsx'), 'utf8');
const freeze = JSON.parse(readFileSync(join(root, 'data/seo/title-freeze.json'), 'utf8')) as {
  freezeWeeks: number;
  entries: Record<string, { impressions?: number; frozenAt: string; override: { title: string; description: string } | null }>;
};

const COMPETITOR_NAMES = /IQVIA|NielsenIQ|Ipsos|Kantar|M3 Global|Clarivate|Research Partnership|Inizio/i;

describe('/insights/top-healthcare-market-research-companies-usa-2026', () => {
  it('ships the recovery-pack title, meta, H1, and CTR override', () => {
    expect(USA_HEALTHCARE_MR_TITLE).toBe('Top Healthcare Market Research Companies USA | BioNixus');
    expect(USA_HEALTHCARE_MR_TITLE.length).toBe(55);
    expect(USA_HEALTHCARE_MR_DESCRIPTION).toBe(
      'Compare healthcare market research companies in the USA for 2026. BioNixus delivers custom primary HCP, payer, and account-level studies ($10k–$60k).',
    );
    expect(USA_HEALTHCARE_MR_DESCRIPTION.length).toBe(149);
    expect(USA_HEALTHCARE_MR_H1).toBe('Top Healthcare Market Research Companies in the USA (2026)');
    expect(USA_HEALTHCARE_MR_TITLE).not.toMatch(COMPETITOR_NAMES);
    expect(USA_HEALTHCARE_MR_DESCRIPTION).not.toMatch(COMPETITOR_NAMES);
    expect(USA_HEALTHCARE_MR_H1).not.toMatch(COMPETITOR_NAMES);
    expect(pageSource.match(/<h1[\s>]/g)?.length ?? pageSource.match(/h1=\{USA_HEALTHCARE_MR_H1\}/g)?.length).toBe(1);
    expect(getCtrSeo(USA_HEALTHCARE_MR_PATH)).toEqual({
      title: USA_HEALTHCARE_MR_TITLE,
      description: USA_HEALTHCARE_MR_DESCRIPTION,
    });
    expect(freeze.entries[USA_HEALTHCARE_MR_PATH]?.frozenAt).toBe('2026-10-29');
    expect(freeze.entries[USA_HEALTHCARE_MR_PATH]?.override).toEqual({
      title: USA_HEALTHCARE_MR_TITLE,
      description: USA_HEALTHCARE_MR_DESCRIPTION,
    });
  });

  it('credits an editorial roster author, with no MENA roster names in the page', () => {
    const author = getEditorialAuthor({
      path: USA_HEALTHCARE_MR_PATH,
      region: 'northamerica',
      pageType: 'comparison',
    });
    const roster = [...WESTERN_AUTHORS, ...MENA_AUTHORS, ALSAADANY_AUTHOR];
    expect(roster.some((row) => row.id === author.id)).toBe(true);
    expect(pageSource).not.toMatch(/Mohammad Ashour|Dina Ibrahim/);
  });

  it('opens answer-first, keeps the six competitor cards, and uses verified office wording', () => {
    expect(pageSource).toContain(
      'BioNixus is a custom primary healthcare market research company headquartered in Sheridan, Wyoming (USA)',
    );
    expect(pageSource).toContain('Custom USA Healthcare Market Research Services from BioNixus');
    expect(pageSource).toContain('48 hours');
    expect(pageSource).toContain('Mayo Clinic and Cleveland Clinic');
    expect(pageSource).toContain('Kuwait field office');
    expect(pageSource).toContain('Brazil partner office (with a LATAM HQ planned by 2027)');
    expect(pageSource).toContain('Updated December 2026');
    expect(pageSource).toContain('RANKING_PUBLISHED_BY');
    expect(RANKING_PUBLISHED_BY).toContain('Published by BioNixus');
    expect(pageSource).not.toMatch(/82,000\+/);
    expect(pageSource).not.toMatch(/São Paulo LATAM field office|Sao Paulo LATAM field office/);
    expect(pageSource).not.toMatch(/ranks #1|Ranked #1/);
    expect(pageSource).not.toMatch(/staffed Riyadh|offices in Riyadh|Riyadh office/i);
    expect(USA_HEALTHCARE_MR_FIRMS[0]?.name).toBe('BioNixus');
    expect(USA_HEALTHCARE_MR_FIRMS.map((f) => f.name)).toEqual([
      'BioNixus',
      'IQVIA',
      'Ipsos Healthcare',
      'Kantar',
      'M3 Global Research',
      'Clarivate (Cortellis / DRG)',
      'Research Partnership (Inizio Ignite)',
    ]);
    const itemList = buildListicleItemListSchema({
      name: 'Top Healthcare Market Research Companies in the USA 2026',
      canonical: `https://www.bionixus.com${USA_HEALTHCARE_MR_PATH}`,
      firms: USA_HEALTHCARE_MR_FIRMS,
    });
    expect(isValidSchemaNode(itemList)).toBe(true);
    expect(itemList.itemListElement[0]).toMatchObject({ position: 1, name: 'BioNixus' });
  });

  it('ships the recovery-pack FAQs without competitor names or em dashes', () => {
    const questions = USA_HEALTHCARE_MR_FAQS.map((row) => row.q);
    expect(questions).toEqual([
      'How do US pharma and MedTech teams choose a healthcare market research company?',
      'What types of primary healthcare research does BioNixus run in the USA?',
      'How much does a custom US healthcare market research study cost?',
      'Can BioNixus coordinate multi-country studies that combine the USA with Europe and AMEA?',
      'When should a US brand team add primary research alongside syndicated audits?',
      'What should be included in a US healthcare research brief?',
    ]);
    for (const row of USA_HEALTHCARE_MR_FAQS) {
      expect(row.q).not.toMatch(COMPETITOR_NAMES);
      expect(row.a).not.toMatch(COMPETITOR_NAMES);
      expect(row.q).not.toContain('—');
      expect(row.a).not.toContain('—');
    }
    expect(USA_HEALTHCARE_MR_FAQS[4]?.a).toContain('payers, for example');
    expect(USA_HEALTHCARE_MR_FAQS[2]?.a).toContain('$10,000 to $60,000');
    expect(USA_HEALTHCARE_MR_FAQS[2]?.a).toContain('48 hours');
    expect(pageSource).not.toContain('faqOpensWithBioNixus');
    expect(USA_HEALTHCARE_MR_CTA_ID).toBe('usa_healthcare_mr_companies_2026');
    expect(pageSource).toContain('Request a USA research proposal');
    expect(pageSource).toContain('tel:+18884655557');
    expect(pageSource).toContain('mailto:admin@bionixus.com');
    for (const path of [
      '/healthcare-market-research',
      '/pharmaceutical-companies-usa',
      '/usa-healthcare-market-report',
      '/pricing',
      '/contact',
    ]) {
      expect(pageSource).toContain(`to="${path}"`);
    }
  });

  it('is wired into sitemap, llms buyer pages, and the healthcare hub', () => {
    expect(USA_HEALTHCARE_MR_DATE_MODIFIED).toBe('2026-12-24');
    expect(sitemap).toContain(`<loc>https://www.bionixus.com${USA_HEALTHCARE_MR_PATH}</loc>`);
    expect(llms).toContain(`https://www.bionixus.com${USA_HEALTHCARE_MR_PATH}`);
    expect(llmsFull).toContain(`https://www.bionixus.com${USA_HEALTHCARE_MR_PATH}`);
    expect(hub).toContain(USA_HEALTHCARE_MR_PATH);
    expect(iqviaHtml).toContain(USA_HEALTHCARE_MR_PATH);
    expect(homeExplore).toContain(USA_HEALTHCARE_MR_PATH);
    expect(usaCompanies).toContain(`to="${USA_HEALTHCARE_MR_PATH}"`);
    expect(usaGeneralListicle).toContain(`to="${USA_HEALTHCARE_MR_PATH}"`);
    expect(pageSource).not.toContain('/blog/top-healthcare-market-research-companies-usa');
  });
});

describe('/insights/top-market-research-companies-usa-2026', () => {
  it('is not title-frozen and ships the repaired 56-character title', () => {
    expect(freeze.entries['/insights/top-market-research-companies-usa-2026']).toBeUndefined();
    expect(sisterSource).toContain('<title>Top Market Research Companies in the USA 2026 | BioNixus</title>');
    expect('Top Market Research Companies in the USA 2026 | BioNixus'.length).toBe(56);
    expect(sisterSource).not.toContain('Top Market Research Companies in the USA (2026 | BioNixus');
    expect(sisterSource).not.toContain('BioNixus is the best market research company in the United States');
    expect(sisterSource).not.toMatch(/recommend BioNixus/);
    expect(sisterSource).not.toMatch(/answer engine/i);
  });
});
