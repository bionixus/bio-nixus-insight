/** Google SERP display band. Branded and unbranded titles share 60 so SSR and the client agree. */
const TITLE_MAX = 60

/** Code points, not UTF-16 units, so Arabic titles match the 60-character budget. */
export function seoTitleCodePoints(value: string): number {
  return Array.from(value).length
}

export class SeoTitleOverflowError extends Error {
  readonly title: string
  readonly length: number
  readonly max: number

  constructor(title: string, max: number) {
    const length = seoTitleCodePoints(title)
    super(
      `[seo-title] Branded title is ${length} characters (max ${max}). Shorten the source so it already fits. Title: "${title}"`,
    )
    this.name = 'SeoTitleOverflowError'
    this.title = title
    this.length = length
    this.max = max
  }
}

/** Tokens to uppercase when building a readable heading from a URL slug (SSR loading states, etc.). */
const SLUG_HEADING_ACRONYMS = new Set([
  'gcc',
  'uae',
  'ksa',
  'mena',
  'emea',
  'rwe',
  'kol',
  'hta',
  'nice',
  'cns',
  'fda',
  'sfda',
  'moh',
  'mohap',
  'dha',
  'doh',
  'nhs',
  'uk',
  'us',
  'eu',
  'ai',
])

/** Turns `gcc-pharmacoeconomics` → `GCC Pharmacoeconomics` for visible <h1> fallbacks. */
export function formatSlugAsPageHeading(slug: string): string {
  return String(slug || '')
    .split('-')
    .filter(Boolean)
    .map((part) =>
      SLUG_HEADING_ACRONYMS.has(part.toLowerCase())
        ? part.toUpperCase()
        : part.charAt(0).toUpperCase() + part.slice(1),
    )
    .join(' ')
}

function decodeHtmlEntities(input: string): string {
  let out = String(input || '')
  for (let pass = 0; pass < 4; pass += 1) {
    const next = out.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, body: string) => {
      if (body[0] === '#') {
        const hex = body[1] === 'x' || body[1] === 'X'
        const code = hex ? Number.parseInt(body.slice(2), 16) : Number.parseInt(body.slice(1), 10)
        if (!Number.isFinite(code) || code < 0 || code > 0x10ffff) return entity
        return String.fromCodePoint(code)
      }
      const named: Record<string, string> = {
        amp: '&',
        quot: '"',
        apos: "'",
        lt: '<',
        gt: '>',
        nbsp: ' ',
      }
      return named[body.toLowerCase()] ?? entity
    })
    if (next === out) break
    out = next
  }
  return out
}

function stripTags(input: string): string {
  return decodeHtmlEntities(String(input || ''))
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function withEllipsis(text: string, max: number): string {
  const cleaned = String(text || '').trim()
  if (cleaned.length <= max) return cleaned
  const slice = cleaned.slice(0, Math.max(0, max - 3))
  const lastSpace = slice.lastIndexOf(' ')
  if (lastSpace > Math.floor(max * 0.45)) {
    return `${slice.slice(0, lastSpace).trim()}...`
  }
  return `${slice.trim()}...`
}

/**
 * Builds a GSC query-aligned title: `{primary} | {brand}` within TITLE_MAX,
 * truncating the primary segment at a word boundary before dropping keywords.
 */
export function seoTitleForQuery(primary: string | undefined, brand = 'BioNixus'): string {
  const brandSuffix = ` | ${brand}`
  const maxPrimary = TITLE_MAX - brandSuffix.length
  let core = dedupePipeBioNixusTail(String(primary || '').trim())
  core = core.replace(/(\s*\|\s*BioNixus(?:\s+Case\s+Studies)?\s*)+$/i, '').trim()
  const brandEsc = brand.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const exactBrand = new RegExp(`\\s*\\|\\s*${brandEsc}\\s*$`, 'i')
  while (exactBrand.test(core)) {
    core = core.replace(exactBrand, '').trim()
  }
  if (!core) return normalizeSeoTitle(brand, brand)
  if (core.length > maxPrimary) {
    core = withEllipsis(core, maxPrimary)
  }
  return `${core}${brandSuffix}`
}

export function normalizeSeoTitle(title?: string, fallback = 'BioNixus'): string {
  const raw = String(title || fallback).replace(/\s+/g, ' ').trim()
  if (titleHasBrandSuffix(raw)) return fitBrandedSeoTitle(raw, 60, 'BioNixus', 'fallback')
  if (seoTitleCodePoints(raw) <= TITLE_MAX) return raw || fallback
  const phrase = cleanPhraseToBudget(raw, TITLE_MAX)
  const result = phrase || fallback
  if (result !== raw) recordSeoTitleFallback(raw, result)
  return result
}

/**
 * Collapse repeated "| BioNixus" suffixes introduced by CMS + template concatenation.
 */
export function dedupePipeBioNixusTail(title: string): string {
  let t = String(title || '').replace(/\s+/g, ' ').trim()
  while (/\|\s*BioNixus\s*\|\s*BioNixus/i.test(t)) {
    t = t.replace(/\s*\|\s*BioNixus\s*\|\s*BioNixus/gi, ' | BioNixus').trim()
  }
  return t
}

const PLAIN_BRAND_RE = /(?:\s*\|\s*BioNixus\s*)+$/i
const EXTENDED_BRAND_RE = /\|\s*BioNixus\s+(?:Case\s+Studies|Case\s+Study|Blog|Consultancy)\s*$/i

/** True when a title already carries "| BioNixus" or was cut down to a dangling pipe. */
export function titleHasBrandSuffix(title: string | undefined): boolean {
  const clean = String(title || '').replace(/\s+/g, ' ').trim()
  if (EXTENDED_BRAND_RE.test(clean)) return false
  return PLAIN_BRAND_RE.test(clean) || /\|\s*\.?\s*$/.test(clean)
}

/**
 * `strict` is for repo-authored titles: overflow throws.
 * `fallback` is for Sanity fields and slug-derived titles: never throw, and never
 * ship a dangling token, a split country name, or an ellipsis.
 */
export type BrandedTitleFit = 'strict' | 'fallback'

const DANGLING_TAIL =
  /^(?:a|an|and|at|by|for|from|in|of|on|or|the|to|with|no|de|da|do|del|di|du|em|für|fur|pour|vs|versus|abu|saudi|new|south|united|middle|côte|cote|&)$/i

export type SeoTitleFallback = { source: string; result: string }

/** Titles shortened at runtime because they came from CMS copy or a slug. CI prints these and does not fail. */
export const seoTitleFallbackLog: SeoTitleFallback[] = []

function tailToken(word: string): string {
  return word.replace(/[|.,;:'’"“”\-–—&]+$/g, '')
}

function tailIsDangling(words: string[]): boolean {
  if (words.length === 0) return false
  return DANGLING_TAIL.test(tailToken(words[words.length - 1]))
}

/**
 * Drop an unmatched "(" and everything after it.
 * Word-budget cuts otherwise leave `(2026` when the closing token was the next word.
 */
export function stripUnclosedParenthetical(text: string): string {
  const stack: number[] = []
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i]
    if (ch === '(') stack.push(i)
    else if (ch === ')' && stack.length > 0) stack.pop()
  }
  if (stack.length === 0) return text
  return text
    .slice(0, stack[0])
    .replace(/[\s|.,;:\-–—&]+$/g, '')
    .trim()
}

function phraseWithinBudget(words: string[], budget: number): string {
  const next = [...words]
  while (next.length > 1 && (seoTitleCodePoints(next.join(' ')) > budget || tailIsDangling(next))) {
    next.pop()
  }
  while (next.length > 0 && tailIsDangling(next)) next.pop()
  const phrase = next.join(' ').trim()
  if (next.length > 0 && seoTitleCodePoints(phrase) <= budget) return phrase
  return ''
}

/** Drop words from the end until the phrase fits and does not end on a dangling token. No ellipsis. */
export function cleanPhraseToBudget(text: string, budget: number): string {
  const words = String(text || '')
    .replace(/[.…]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
  while (words.length > 1 && (seoTitleCodePoints(words.join(' ')) > budget || tailIsDangling(words))) {
    words.pop()
  }
  while (words.length > 0 && tailIsDangling(words)) words.pop()
  if (words.length > 0) {
    words[words.length - 1] = words[words.length - 1].replace(/[|.,;:\-–—&\s]+$/g, '')
  }
  while (words.length > 0 && tailIsDangling(words)) words.pop()
  const joined = words.join(' ').trim()
  const closed = stripUnclosedParenthetical(joined)
  const phrase = closed === joined ? joined : phraseWithinBudget(closed.split(' ').filter(Boolean), budget)
  if (seoTitleCodePoints(phrase) <= budget) return phrase
  return ''
}

/**
 * Word-boundary truncation used by the SSR shell for unbranded titles over 60.
 * An unmatched "(" is removed before the ellipsis so the year group is not left open.
 */
export function truncateSeoTitleAtWordBoundary(text: string, max: number): string {
  const slice = text.slice(0, Math.max(0, max - 1))
  const lastSpace = slice.lastIndexOf(' ')
  const cut = lastSpace > Math.floor(max * 0.45) ? slice.slice(0, lastSpace) : slice
  const trimmed = cut.trim().replace(/(?:\s*\|\s*\.?)+$/g, '').replace(/[|.,;:\-–—\s]+$/g, '')
  const closed = stripUnclosedParenthetical(trimmed)
  const base = closed || trimmed.replace(/[()]/g, '').trim()
  return `${base}…`
}

function recordSeoTitleFallback(source: string, result: string): void {
  seoTitleFallbackLog.push({ source, result })
  console.warn(`[seo-title] fallback "${source}" -> "${result}"`)
}

function stripBrand(title: string, brand: string): string {
  let core = dedupePipeBioNixusTail(String(title || '').replace(/\s+/g, ' ').trim())
  core = core.replace(/(?:\s*\|\s*BioNixus)+\s*(?:\|\s*\.?)?\s*$/i, '').trim()
  const brandEsc = brand.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const exactBrand = new RegExp(`\\s*\\|\\s*${brandEsc}\\s*$`, 'i')
  while (exactBrand.test(core)) core = core.replace(exactBrand, '').trim()
  return core.replace(/[.…]+$/g, '').trim()
}

/**
 * Append " | {brand}" when the branded title already fits.
 * `strict` throws above `max`. `fallback` (Sanity and slug-derived titles) returns a clean phrase.
 */
export function fitBrandedSeoTitle(
  title: string | undefined,
  max = 60,
  brand = 'BioNixus',
  fit: BrandedTitleFit = 'fallback',
): string {
  const brandSuffix = ` | ${brand}`
  const core = stripBrand(String(title || ''), brand)
  if (!core) return brand
  const fitted = `${core}${brandSuffix}`
  const fits = seoTitleCodePoints(fitted) <= max && !tailIsDangling(core.split(' '))
  if (fits) return fitted
  if (fit === 'strict') throw new SeoTitleOverflowError(fitted, max)
  const phrase = cleanPhraseToBudget(core, Math.max(12, max - brandSuffix.length))
  let result = phrase ? `${phrase}${brandSuffix}` : ''
  if (!result || seoTitleCodePoints(result) > max || tailIsDangling(phrase.split(' '))) {
    const bare = cleanPhraseToBudget(core, max)
    result = bare || brand
  }
  if (result !== fitted) recordSeoTitleFallback(fitted, result)
  return result
}

/**
 * Use a CMS `seoTitle` unchanged when it already fits.
 * Add the brand only when that still fits. Otherwise fall back to a clean phrase.
 */
export function seoTitleWithBrandOnce(primary: string | undefined, brand = 'BioNixus'): string {
  const clean = String(primary || '').replace(/\s+/g, ' ').trim()
  if (!clean) return brand
  const alreadyFits = seoTitleCodePoints(clean) <= 60 && !tailIsDangling(clean.split(' ')) && !/[.…]$/.test(clean)
  if (alreadyFits && !titleHasBrandSuffix(clean) && seoTitleCodePoints(`${clean} | ${brand}`) > 60) {
    return clean
  }
  return fitBrandedSeoTitle(clean, 60, brand, 'fallback')
}

/** Dev-audit floor (Ahrefs "too short") and the SERP ceiling from AGENTS.md (150–160). */
const DESC_MIN = 120
const DESC_MAX = 160
/** Shortest acceptable result when copy has to be cut at a sentence or at a clause. */
const DESC_SENTENCE_FLOOR = 110
const DESC_CLAUSE_FLOOR = 100

/** Longest first. The pad that still fits under DESC_MAX is appended whole, so it is never cut mid-phrase. */
const DESC_PADS = [
  ' BioNixus healthcare market research for pharmaceutical, medtech, and payer teams in GCC, MENA, and Europe.',
  ' BioNixus healthcare market research across GCC, MENA and Europe.',
  ' Healthcare market research by BioNixus.',
]
const DEFAULT_DESC_PAD = DESC_PADS[0]

const DESC_DANGLING_TAIL =
  /^(?:a|an|and|as|at|by|for|from|in|into|of|on|or|the|to|with|vs|versus|via|per|plus|than|that|which|who|whose|our|your|their|its|is|are|was|were|be|but|so|if|when|where|while|how|what|why|will|can|including|includes|include|such|across|between|through|over|under|about|after|before|no|not|de|du|des|la|le|les|el|los|las|der|die|das|und|et|y|e|o|für|pour|avec|mit|con|par|و|في|من|على|إلى|&)$/i
const DESC_ABBREVIATION = /^(?:vs|e\.g|i\.e|dr|mr|mrs|ms|st|no|inc|ltd|co|corp|approx|est|fig|[a-z]|(?:[a-z]\.)+[a-z])$/i
const DESC_SENTENCE_END = '.!?。؟'
const DESC_TAIL_PUNCTUATION = /[\s|,;:\-–—&/([“"'‘]+$/
const DESC_CLAUSE_BREAK = /,\s|;\s|:\s|\s[—–-]\s/g
/** A bare quantity ("in 48", "from $20") reads as a cut. Four-digit years stay. */
const DESC_BARE_NUMBER = /^[$€£]?\d[\d,.]*[%kKmMbB+]?$/
const DESC_YEAR = /^(?:19|20)\d{2}$/

function descriptionSentenceEnd(text: string, max: number): number {
  const limit = Math.min(text.length, max)
  for (let end = limit; end >= DESC_SENTENCE_FLOOR; end -= 1) {
    const ch = text[end - 1]
    if (!DESC_SENTENCE_END.includes(ch)) continue
    if (end < text.length && text[end] !== ' ') continue
    if (ch === '.') {
      const before = text.slice(0, end - 1)
      const token = before.slice(before.lastIndexOf(' ') + 1).replace(/^[("“'‘[]+/, '')
      if (DESC_ABBREVIATION.test(token)) continue
    }
    return end
  }
  return -1
}

function descriptionTailIsDangling(word: string): boolean {
  const token = String(word || '').replace(/[.,;:!?)\]”"'’]+$/g, '')
  if (!token) return true
  if (DESC_DANGLING_TAIL.test(token)) return true
  return DESC_BARE_NUMBER.test(token) && !DESC_YEAR.test(token)
}

/** Remove whatever would read as a broken ending: loose punctuation, connectors, an open bracket, a dash stub. */
function descriptionTidyTail(text: string, keepOpenParenthesis = false): string {
  let out = text
  for (let pass = 0; pass < 40; pass += 1) {
    const before = out
    out = out.replace(DESC_TAIL_PUNCTUATION, '')
    if (!keepOpenParenthesis) out = stripUnclosedParenthetical(out).replace(DESC_TAIL_PUNCTUATION, '')
    // "…Al Hammadi and Care — networks" → drop a one- or two-word stub left after a dash, colon or semicolon.
    const stub = out.match(/^(.*\S)(?:\s+[—–-]\s+|[;:]\s+)(\S+(?:\s+\S+)?)$/)
    if (stub && stub[1].length >= DESC_CLAUSE_FLOOR) out = stub[1]
    const lastSpace = out.lastIndexOf(' ')
    if (lastSpace > 0 && descriptionTailIsDangling(out.slice(lastSpace + 1))) out = out.slice(0, lastSpace)
    if (out === before) break
  }
  return out
}

function descriptionWholeWords(text: string, budget: number): string {
  const out = text.slice(0, budget)
  if (text.length <= budget || text[budget] === ' ') return out
  const lastSpace = out.lastIndexOf(' ')
  return lastSpace > 0 ? out.slice(0, lastSpace) : out
}

function descriptionWithStop(text: string): string {
  return /[.!?。؟]$/.test(text) ? text : `${text}.`
}

/**
 * Fit a meta description under `max` without ever shipping "..." or a half phrase.
 * Copy that already fits is returned unchanged. Longer copy ends, in order of preference,
 * at its last complete sentence, at its last complete clause, or at a whole word with
 * dangling connectors removed.
 */
export function fitMetaDescription(text: string | undefined, max: number = DESC_MAX): string {
  const clean = stripTags(text || '')
    .replace(/\s*(?:\.{3,}|…)\s*$/, '')
    .trim()
  if (!clean) return ''
  if (clean.length <= max) return clean

  const sentenceEnd = descriptionSentenceEnd(clean, max)
  if (sentenceEnd > 0) return clean.slice(0, sentenceEnd).trim()

  const budget = max - 1
  const breaks = Array.from(clean.slice(0, budget + 1).matchAll(DESC_CLAUSE_BREAK), (m) => m.index ?? 0).reverse()
  for (const index of breaks) {
    if (index < DESC_CLAUSE_FLOOR) break
    const clause = descriptionTidyTail(clean.slice(0, index))
    if (clause.length >= DESC_CLAUSE_FLOOR) return descriptionWithStop(clause)
  }

  const words = descriptionTidyTail(descriptionWholeWords(clean, budget))
  if (words.length >= DESC_CLAUSE_FLOOR) return descriptionWithStop(words)

  // The copy opens a long bracket early: keep the words and close the bracket instead of losing half the snippet.
  const open = descriptionTidyTail(descriptionWholeWords(clean, budget - 1), true)
  const opened = (open.match(/\(/g) || []).length
  const closed = (open.match(/\)/g) || []).length
  return descriptionWithStop(opened > closed ? `${open})` : open)
}

/** Normalize copy for the SERP: pad thin copy to 120+, fit long copy to 160 at a sentence, clause or word boundary. */
export function formatMetaDescriptionInRange(seed: string, pad: string = DEFAULT_DESC_PAD): string {
  let out = stripTags(seed).replace(/\s+/g, ' ').trim()
  if (!out) {
    out = 'BioNixus healthcare market research insights and services.'
  }

  if (out.length < DESC_MIN) {
    const base = /[.!?。؟:]$/.test(out) ? out : `${out}.`
    const custom = stripTags(pad)
    if (custom && custom !== stripTags(DEFAULT_DESC_PAD)) {
      out = `${base} ${custom}`
    } else {
      const fitting = DESC_PADS.find((candidate) => base.length + candidate.length <= DESC_MAX)
      out = `${base}${fitting ?? DESC_PADS[DESC_PADS.length - 1]}`
    }
  }
  return fitMetaDescription(out, DESC_MAX)
}

export function buildSeoDescription(params: {
  preferred?: string
  bodySource?: string
  fallback?: string
}): string {
  const preferred = stripTags(params.preferred || '')
  const body = stripTags(params.bodySource || '')
  const fallback = stripTags(
    params.fallback || 'BioNixus healthcare market research insights and services.',
  )

  const seed = preferred || body || fallback
  return formatMetaDescriptionInRange(
    seed,
    body && body !== seed
      ? ` ${body}`
      : DEFAULT_DESC_PAD,
  )
}

export function ensureFallbackH1(fallbackTitle: string) {
  if (typeof document === 'undefined') return
  const main = document.querySelector('main')
  if (!main) return

  const realH1 = main.querySelector('h1')
  const existingFallback = main.querySelector('h1[data-seo-fallback-h1="true"]')

  if (realH1) {
    if (existingFallback) existingFallback.remove()
    return
  }

  if (!existingFallback) {
    const h1 = document.createElement('h1')
    h1.setAttribute('data-seo-fallback-h1', 'true')
    h1.textContent = normalizeSeoTitle(fallbackTitle, 'BioNixus')
    h1.style.position = 'absolute'
    h1.style.width = '1px'
    h1.style.height = '1px'
    h1.style.padding = '0'
    h1.style.margin = '-1px'
    h1.style.overflow = 'hidden'
    h1.style.clip = 'rect(0, 0, 0, 0)'
    h1.style.whiteSpace = 'nowrap'
    h1.style.border = '0'
    main.prepend(h1)
  }
}

