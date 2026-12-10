import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { buildSeoDescription, fitMetaDescription, formatMetaDescriptionInRange } from '@/lib/seo-meta'
// Production SSR (api/indexnow-key.ts) and the crawler stubs import the JS mirror.
import * as serverSeoMeta from '@/server/seo-meta.js'

/**
 * GSC export 11 Nov – 8 Dec 2026: 499 of 971 crawled URLs (116,807 impressions) shipped a
 * description cut at 130 characters with "...", and 42 more ended on a dash stub or a
 * dangling word after the 155-character cut ("…UPA tenders — market.").
 */
const DANGLING_ENDING =
  /\b(?:a|an|and|as|at|by|for|from|in|of|on|or|the|to|with|not|plus|including)\.$/i

/** Source copy for URLs that shipped a broken ending, with the live (broken) snippet for reference. */
const CLIPPED_IN_PRODUCTION = [
  {
    path: '/medical-device-companies-egypt',
    source:
      'Medical device companies in Egypt: Siemens Healthineers, GE HealthCare, Philips, Medtronic, Roche, BD, Alkan Medical, Elaraby and UPA tenders — market map and EDA rules.',
    wasLive:
      'Medical device companies in Egypt: Siemens Healthineers, GE HealthCare, Philips, Medtronic, Roche, BD, Alkan Medical, Elaraby and UPA tenders — market.',
    fitted:
      'Medical device companies in Egypt: Siemens Healthineers, GE HealthCare, Philips, Medtronic, Roche, BD, Alkan Medical, Elaraby and UPA tenders.',
  },
  {
    path: '/pharmaceutical-companies-indonesia',
    source:
      'Pharmaceutical companies in Indonesia: Kalbe Farma, Kimia Farma, Dexa Medica, Sanbe, Bio Farma, Tempo Scan, Pfizer, BPOM and BPJS — portfolios, e-catalogue, channels.',
    wasLive:
      'Pharmaceutical companies in Indonesia: Kalbe Farma, Kimia Farma, Dexa Medica, Sanbe, Bio Farma, Tempo Scan, Pfizer, BPOM and BPJS — portfolios.',
    fitted:
      'Pharmaceutical companies in Indonesia: Kalbe Farma, Kimia Farma, Dexa Medica, Sanbe, Bio Farma, Tempo Scan, Pfizer, BPOM and BPJS.',
  },
  {
    path: '/food-beverage-companies-egypt',
    source:
      'Egyptian food-and-beverage plants: Juhayna, Edita, Domty, Obour Land, Beyti, Coca-Cola and PepsiCo halls plus NFSA control. Manufacture, not the full FMCG trolley.',
    wasLive:
      'Egyptian food-and-beverage plants: Juhayna, Edita, Domty, Obour Land, Beyti, Coca-Cola and PepsiCo halls plus NFSA control. Manufacture, not the full.',
    fitted:
      'Egyptian food-and-beverage plants: Juhayna, Edita, Domty, Obour Land, Beyti, Coca-Cola and PepsiCo halls plus NFSA control.',
  },
]

describe('fitMetaDescription', () => {
  it('returns copy of 160 characters or fewer unchanged', () => {
    const finished = [
      // Exactly 160. The old 155 cut shipped "…Al Hammadi and Care — networks and." on /hospital-groups-saudi-arabia.
      'Private hospital groups in Saudi Arabia: Dr. Sulaiman Al Habib, Mouwasat, Dallah, Fakeeh Care, Saudi German, Almoosa, Al Hammadi and Care — networks and payers.',
      'White-label healthcare fieldwork across all six GCC markets for agencies, under NDA. Role-verified HCP recruitment from about 3,200 Middle East physicians.',
      'Healthcare market research company in the USA: FDA-, CMS- and PBM-aware physician, payer and hospital studies for launch and access teams. Proposal in 48 hours.',
      'Short but complete.',
    ]
    for (const text of finished) {
      expect(text.length).toBeLessThanOrEqual(160)
      expect(fitMetaDescription(text)).toBe(text)
    }
  })

  it('no longer cuts 131–160 character copy at 130 with an ellipsis', () => {
    const text =
      'Italy healthcare market research companies 2026: AIFA-aligned HCP surveys in Italian, CTS/CPR payer research, IRCCS KOL mapping. Compare BioNixus & peers.'
    expect(text.length).toBeGreaterThan(130)
    expect(formatMetaDescriptionInRange(text)).toBe(text)
    expect(buildSeoDescription({ preferred: text })).toBe(text)
  })

  it('ends over-length copy at a complete sentence or clause instead of a stub', () => {
    for (const page of CLIPPED_IN_PRODUCTION) {
      expect(page.source.length, page.path).toBeGreaterThan(160)
      const fitted = fitMetaDescription(page.source)
      expect(fitted, page.path).toBe(page.fitted)
      expect(fitted, page.path).not.toBe(page.wasLive)
      expect(fitted.length, page.path).toBeLessThanOrEqual(160)
      expect(fitted.length, page.path).toBeGreaterThanOrEqual(100)
    }
  })

  it('never ships an ellipsis, a dash stub, an open bracket or a dangling connector', () => {
    const samples = [
      'Medical directors and operations leads interviewed on case mix, nurse capacity, cost per episode, contracting terms, and the therapies they will and will not accept in the home setting.',
      "Korean-language physician, pharmacist, and specialist surveys across Korea's Big 5 hospitals (SNUH, Samsung Medical Center, Asan Medical Center, Severance Hospital, Seoul St. Mary Hospital) and nationwide specialist society networks.",
      'Healthcare market research company for pharma and medtech with HCP payer and hospital fieldwork in 48 countries from the USA and EU5 to the GCC and a proposal that reaches your team in 48 hours.',
      'Tell us the decision you need to make. BioNixus scopes hematologist, patient and payer research around it, from an Al Khobar field office and a network of 82,000+ physicians globally.',
      'A truncated CMS value that already carries an ellipsis and runs well past the limit because the editor pasted the opening paragraph of the article into the description field...',
      'تحليل ديناميكيات مناقصات الشركة الوطنية الموحدة للتجهيزات الطبية، وملفات لجان الصياغة، وأنماط المشتريات في مستشفيات وزارة الصحة والهيئة الوطنية للحرس الوطني والمؤسسة العسكرية والقطاع الخاص.',
      ...CLIPPED_IN_PRODUCTION.map((page) => page.source),
    ]
    for (const text of samples) {
      const fitted = fitMetaDescription(text)
      expect(fitted.length, fitted).toBeLessThanOrEqual(160)
      expect(fitted.length, fitted).toBeGreaterThanOrEqual(100)
      expect(fitted, fitted).not.toMatch(/\.\.\.|…/)
      expect(fitted, fitted).toMatch(/[.!?)]$/)
      expect(fitted, fitted).not.toMatch(/[—–,;:(]\.?$/)
      expect(fitted, fitted).not.toMatch(DANGLING_ENDING)
      expect((fitted.match(/\(/g) ?? []).length, fitted).toBe((fitted.match(/\)/g) ?? []).length)
    }
  })

  it('does not treat an abbreviation as the end of a sentence', () => {
    const text =
      'Private hospital groups in Saudi Arabia compared for payer mix, bed capacity and specialist depth, including Dr. Sulaiman Al Habib, Mouwasat, Dallah, Fakeeh Care, Saudi German and Almoosa.'
    const fitted = fitMetaDescription(text)
    expect(fitted).not.toMatch(/\bDr\.$/)
    expect(fitted.length).toBeLessThanOrEqual(160)
  })
})

describe('formatMetaDescriptionInRange', () => {
  it('pads thin copy to at least 120 characters with a pad that is never cut', () => {
    for (const seed of [
      'Short copy about HCP surveys',
      'BioNixus runs payer research in Saudi Arabia for launch teams and market access leads across the Kingdom',
      '',
    ]) {
      const out = formatMetaDescriptionInRange(seed)
      expect(out.length, out).toBeGreaterThanOrEqual(120)
      expect(out.length, out).toBeLessThanOrEqual(160)
      expect(out, out).toMatch(/(?:Europe|BioNixus)\.$/)
      expect(out, out).not.toMatch(/\.\.\.|…/)
    }
  })

  it('uses body copy as the pad and still ends cleanly', () => {
    const out = buildSeoDescription({
      preferred: 'Physician survey methods for Saudi Arabia.',
      bodySource:
        '<p>BioNixus recruits role-verified specialists across MOH clusters, National Guard hospitals and private groups. Each wave is fielded in Arabic and English, with quotas set by sector and region before fieldwork opens.</p>',
    })
    expect(out.length).toBeLessThanOrEqual(160)
    expect(out).toBe(
      'Physician survey methods for Saudi Arabia. BioNixus recruits role-verified specialists across MOH clusters, National Guard hospitals and private groups.',
    )
  })
})

describe('TS source and JS mirror stay identical', () => {
  it('fits every directory meta description the same way in both modules', () => {
    const manifest = JSON.parse(
      readFileSync(join(process.cwd(), 'scripts/data/company-directories-manifest.json'), 'utf8'),
    ) as Record<string, Array<{ path: string; metaDescription?: string }>>
    const descriptions = [...manifest.directories, ...manifest.hubs, ...manifest.industry]
      .map((page) => page.metaDescription ?? '')
      .filter(Boolean)
    expect(descriptions.length).toBeGreaterThan(200)
    for (const text of descriptions) {
      const fitted = fitMetaDescription(text)
      expect(serverSeoMeta.fitMetaDescription(text), text).toBe(fitted)
      expect(serverSeoMeta.formatMetaDescriptionInRange(text), text).toBe(formatMetaDescriptionInRange(text))
      expect(fitted.length, text).toBeLessThanOrEqual(160)
      expect(fitted, text).not.toMatch(/\.\.\.|…/)
      expect(fitted, text).not.toMatch(/[—–,;:]\.?$/)
      expect(fitted, text).not.toMatch(DANGLING_ENDING)
      if (text.length <= 160) expect(fitted, text).toBe(text)
    }
  })
})
