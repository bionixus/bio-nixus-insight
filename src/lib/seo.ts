import type { Language } from './i18n';
import { INTL_HREFLANG_BY_PATH } from '@/data/intl-outbound/shared';

function getBaseUrl() {
  return 'https://www.bionixus.com';
}

/** Social share image (Open Graph / Facebook / Twitter): 1200×630, full BioNixus logo. */
export const defaultOgImageUrl = 'https://www.bionixus.com/og-image.png';
export const defaultOgImageWidth = 1200;
export const defaultOgImageHeight = 630;

/**
 * LinkedIn link-preview image (1.91:1). Prefer this for market reports —
 * LinkedIn often ignores SVG /api/og-card URLs.
 */
export const linkedInOgImageUrl = 'https://www.bionixus.com/og-linkedin.png';
export const linkedInOgImageWidth = 1200;
export const linkedInOgImageHeight = 627;

/** Market report share image — BioNixus logo at LinkedIn-recommended dimensions. */
export const marketReportOgImageUrl = linkedInOgImageUrl;
export const marketReportOgImageWidth = linkedInOgImageWidth;
export const marketReportOgImageHeight = linkedInOgImageHeight;

/** Alt text for the default OG image. */
export const defaultOgImageAlt =
  'BioNixus — global pharmaceutical and healthcare market research company';

export const seoByLanguage: Record<Language, {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
}> = {
  en: {
    // CTR-engineered homepage title/description (exact; server skips length clamps).
    title: 'Healthcare Market Research & Account-Level Data | BioNixus',
    description:
      'Healthcare and pharma market research with account-level brand vs competitor data in 48 countries. Keep IQVIA or Nielsen; add the cut they miss. 48h proposal.',
    keywords:
      'market research firm, primary market research, account-level market research, SKU-level data, brand vs competitor research, IQVIA alternative, Nielsen alternative, market research companies, healthcare market research, FMCG market research, country market research',
    canonicalPath: '/',
  },
  de: {
    title: 'BioNixus | Pharma- & Gesundheitsmarktforschung Global',
    description:
      'Globale Pharma- & Healthcare-Marktforschung: Ärztebefragungen, Payer-Insights und Market Access in DE, Europa und MENA. Angebot in 24 Stunden.',
    keywords:
      'Gesundheitsmarktforschung, Pharmaforschung Deutschland, Ärztebefragungen, Market Access Deutschland, HTA-Forschung, G-BA, IQWiG, KOL-Interviews, Pharma Insights Europa, MENA Marktforschung',
    canonicalPath: '/de',
  },
  fr: {
    title: 'BioNixus | Études de Marché Pharma & Santé Mondiales',
    description:
      'Études de marché santé et pharma : enquêtes médecins, insights payeurs et accès marché en France, Europe et MENA. Proposition sous 24 h.',
    keywords:
      'études de marché santé, recherche pharmaceutique France, enquêtes médecins, accès au marché, HAS CEPS, market research EMEA, MENA, BioNixus',
    canonicalPath: '/fr',
  },
  es: {
    title: 'BioNixus | Investigación de Mercado Pharma y Salud',
    description:
      'Investigación farmacéutica y sanitaria: encuestas a médicos, pagadores y acceso al mercado en España, Europa y MENA. Propuesta en 24 h.',
    keywords:
      'investigación mercado sanitario, investigación farmacéutica España, encuestas médicos, acceso mercado, AEMPS, market research EMEA, MENA, BioNixus',
    canonicalPath: '/es',
  },
  zh: {
    title: 'BioNixus | 全球医药与医疗市场研究',
    description:
      '全球医药与医疗市场研究：医生调研、支付方洞察与市场准入，覆盖美洲、欧洲、中东与亚太。24小时内出具方案。',
    keywords: '医疗市场研究, 制药市场研究, 医生调研, 市场准入, 全球市场研究, BioNixus',
    canonicalPath: '/zh',
  },
  ar: {
    title: 'BioNixus | أبحاث سوق صحية ودوائية عالمية',
    description:
      'أبحاث سوق صحية ودوائية عالمية: استطلاعات الأطباء، رؤى جهات الدفع، ودعم الوصول للسوق عبر الخليج وأوروبا والأمريكتين. عرض خلال 24 ساعة.',
    keywords:
      'أبحاث سوق صحية, أبحاث سوق دوائية, أبحاث سوق الخليج, السعودية, الإمارات, مصر, الوصول للسوق, BioNixus',
    canonicalPath: '/ar',
  },
  pt: {
    title: 'BioNixus | Pesquisa de Mercado Pharma e Saúde Global',
    description:
      'Pesquisa farmacêutica e de saúde: médicos, pagadores e acesso ao mercado nas Américas, Europa e MENA. Proposta em 24 horas.',
    keywords:
      'pesquisa de mercado saúde, pesquisa farmacêutica Brasil, ANVISA, acesso ao mercado, América Latina, BioNixus',
    canonicalPath: '/pt',
  },
  ru: {
    title: 'BioNixus | Маркетинговые исследования Pharma и Healthcare',
    description:
      'Маркетинговые исследования для фармацевтики и здравоохранения: врачи, плательщики и доступ к рынку в Европе и MENA. Предложение за 24 часа.',
    keywords:
      'маркетинговые исследования здравоохранение, фармацевтические исследования, доступ к рынку, BioNixus',
    canonicalPath: '/ru',
  },
};

export const languagePaths: Record<Language, string> = {
  en: '/',
  de: '/de',
  ar: '/ar',
  fr: '/fr',
  es: '/es',
  zh: '/zh',
  pt: '/pt',
  ru: '/ru',
};

/** Canonical localized path for the dedicated Contact page (matches `localizedRouteGroups['/contact']`). */
export function localizedContactPath(language: Language): string {
  const base = languagePaths[language] || '/';
  return base === '/' ? '/contact' : `${base}/contact`;
}

function normalizePath(path: string): string {
  if (!path) return '/';
  const noQuery = path.split('?')[0].split('#')[0] || '/';
  if (noQuery === '/') return '/';
  return noQuery.endsWith('/') ? noQuery.slice(0, -1) : noQuery;
}

const localizedRouteGroups: Record<string, Record<string, string>> = {
  '/': {
    en: '/',
    de: '/de',
    fr: '/fr',
    es: '/es',
    zh: '/zh',
    ar: '/ar',
    pt: '/pt',
    ru: '/ru',
  },
  '/contact': {
    en: '/contact',
    de: '/de/contact',
    fr: '/fr/contact',
    es: '/es/contact',
    zh: '/zh/contact',
    ar: '/ar/contact',
    pt: '/pt/contact',
    ru: '/ru/contact',
  },
  '/methodology': {
    en: '/methodology',
    de: '/de/methodology',
    fr: '/fr/methodology',
    es: '/es/methodology',
    zh: '/zh/methodology',
    ar: '/ar/methodology',
    pt: '/pt/methodology',
    ru: '/ru/methodology',
  },
  '/about': {
    en: '/about',
    de: '/de/about',
    fr: '/fr/about',
    es: '/es/about',
    zh: '/zh/about',
    ar: '/ar/about',
    pt: '/pt/about',
    ru: '/ru/about',
  },
  '/bionixus-industries': {
    en: '/bionixus-industries',
    de: '/de/bionixus-industries',
    fr: '/fr/bionixus-industries',
    es: '/es/bionixus-industries',
    zh: '/zh/bionixus-industries',
    ar: '/ar/bionixus-industries',
    pt: '/pt/bionixus-industries',
    ru: '/ru/bionixus-industries',
  },
  '/insights': {
    en: '/insights',
    de: '/de/insights',
    fr: '/fr/insights',
    es: '/es/insights',
    zh: '/zh/insights',
    ar: '/ar/insights',
    pt: '/pt/insights',
    ru: '/ru/insights',
  },
  '/services': {
    en: '/services',
    de: '/de/services',
    fr: '/fr/services',
    es: '/es/services',
    zh: '/zh/services',
    ar: '/ar/services',
    pt: '/pt/services',
    ru: '/ru/services',
  },
  // es/pt/ru/zh blog indexes render the English index. They are not alternates.
  '/blog': {
    en: '/blog',
    de: '/de/blog',
    fr: '/fr/blog',
    ar: '/ar/blog',
  },
  '/market-access': {
    en: '/services/market-access',
    es: '/services/market-access',
  },
  // zh/pt/ru English-body hubs 301 to the English hub. de/fr/es/ar are translated pages.
  '/healthcare-market-research': {
    en: '/healthcare-market-research',
    de: '/de/healthcare-market-research/germany',
    fr: '/fr/healthcare-market-research',
    es: '/es/healthcare-market-research',
    ar: '/ar/healthcare-market-research',
  },
  '/bionixus-market-research-middle-east': {
    en: '/bionixus-market-research-middle-east',
    fr: '/fr/bionixus-market-research-middle-east',
    zh: '/zh/bionixus-market-research-middle-east',
  },
  '/global-websites': {
    en: '/healthcare-market-research',
    ar: '/ar/healthcare-market-research',
    fr: '/fr/healthcare-market-research',
  },
  '/quantitative-healthcare-market-research': {
    en: '/quantitative-healthcare-market-research',
    fr: '/fr/quantitative-healthcare-market-research',
  },
  '/healthcare-market-research/saudi-arabia': {
    en: '/healthcare-market-research/saudi-arabia',
    ar: '/ar/healthcare-market-research/saudi-arabia',
  },
  // The /{lang}/market-research-healthcare pages translate /market-research-healthcare,
  // not this services hub. Claiming them here put every one of those URLs in two
  // hreflang groups, so neither group reciprocated.
  '/market-research': {
    en: '/market-research',
  },
  // Localized pages with transliterated slugs. Without these groups the localized
  // page pointed at its English counterpart while the English page pointed nowhere.
  '/insights/top-healthcare-market-research-companies-saudi-arabia-2026': {
    en: '/insights/top-healthcare-market-research-companies-saudi-arabia-2026',
    ar: '/ar/insights/top-sharaket-abhath-sihha-alsaudia-2026',
  },
  '/insights/top-market-research-companies-saudi-arabia-2026': {
    en: '/insights/top-market-research-companies-saudi-arabia-2026',
    ar: '/ar/insights/top-sharaket-abhath-alsuq-alsaudia-2026',
  },
  '/insights/top-market-research-companies-uae-2026': {
    en: '/insights/top-market-research-companies-uae-2026',
    ar: '/ar/insights/top-sharaket-abhath-alsuq-alimarat-2026',
  },
  '/market-research-saudi-arabia-pharmaceutical': {
    en: '/market-research-saudi-arabia-pharmaceutical',
    ar: '/ar/abhath-suq-adwiyah-saudi-arabia',
  },
  '/brazil-pharmaceutical-market-research': {
    en: '/brazil-pharmaceutical-market-research',
    pt: '/pt/pesquisa-mercado-farmaceutico-brasil',
  },
  '/market-research-uae': {
    en: '/market-research-uae',
    ar: '/ar/market-research-uae',
  },
  '/market-research-ksa': {
    en: '/market-research-ksa',
    ar: '/ar/market-research-ksa',
  },
  '/market-research-saudi': {
    en: '/market-research-saudi',
    ar: '/ar/market-research-saudi',
  },
  '/market-research-kuwait': {
    en: '/market-research-kuwait',
    ar: '/ar/market-research-kuwait',
  },
  '/market-research-egypt': {
    en: '/market-research-egypt',
    ar: '/ar/market-research-egypt',
  },
  '/strategic-portfolio': {
    en: '/strategic-portfolio',
    ar: '/ar/strategic-portfolio',
    fr: '/fr/strategic-portfolio',
    zh: '/zh/strategic-portfolio',
  },
  '/insights/top-market-research-companies-egypt-2026': {
    en: '/insights/top-market-research-companies-egypt-2026',
    ar: '/ar/insights/top-market-research-companies-egypt-2026',
    zh: '/zh/insights/top-market-research-companies-egypt-2026',
  },
  '/pharmaceutical-companies-egypt': {
    en: '/pharmaceutical-companies-egypt',
    ar: '/ar/pharmaceutical-companies-egypt',
  },
  '/pharmaceutical-companies-uae': {
    en: '/pharmaceutical-companies-uae',
    ar: '/ar/pharmaceutical-companies-uae',
  },
  '/pharmaceutical-companies-saudi-arabia': {
    en: '/pharmaceutical-companies-saudi-arabia',
    ar: '/ar/pharmaceutical-companies-saudi-arabia',
  },
  '/pharmaceutical-companies-kuwait': {
    en: '/pharmaceutical-companies-kuwait',
    ar: '/ar/pharmaceutical-companies-kuwait',
  },
  '/pharmaceutical-companies-oman': {
    en: '/pharmaceutical-companies-oman',
    ar: '/ar/pharmaceutical-companies-oman',
  },
  '/pharmaceutical-companies-qatar': {
    en: '/pharmaceutical-companies-qatar',
    ar: '/ar/pharmaceutical-companies-qatar',
  },
  '/insights/top-market-research-companies-brazil-2026': {
    en: '/insights/top-market-research-companies-brazil-2026',
    pt: '/pt/insights/top-market-research-companies-brasil-2026',
  },
  '/insights/top-healthcare-market-research-companies-brazil-2026': {
    en: '/insights/top-healthcare-market-research-companies-brazil-2026',
    pt: '/pt/insights/top-empresas-pesquisa-mercado-saude-brasil-2026',
  },
  '/insights/top-market-research-companies-argentina-2026': {
    en: '/insights/top-market-research-companies-argentina-2026',
    es: '/es/insights/top-empresas-investigacion-mercado-argentina-2026',
  },
  '/insights/top-healthcare-market-research-companies-argentina-2026': {
    en: '/insights/top-healthcare-market-research-companies-argentina-2026',
    es: '/es/insights/top-empresas-investigacion-mercado-salud-argentina-2026',
  },
  // pt and ru have no locale copy and fall back to the English page.
  '/market-research-healthcare': {
    en: '/market-research-healthcare',
    de: '/de/market-research-healthcare',
    fr: '/fr/market-research-healthcare',
    es: '/es/market-research-healthcare',
    zh: '/zh/market-research-healthcare',
    ar: '/ar/market-research-healthcare',
  },
  '/qualitative-market-research': {
    en: '/qualitative-market-research',
  },
  '/pharmacies-saudi-arabia-marketing': {
    en: '/pharmacies-saudi-arabia-marketing',
  },
  '/bionixus-ai-chatbots-increase-sales-and-lead-generation': {
    en: '/bionixus-ai-chatbots-increase-sales-and-lead-generation',
    de: '/bionixus-ai-chatbots-increase-sales-and-lead-generation',
    fr: '/bionixus-ai-chatbots-increase-sales-and-lead-generation',
    es: '/bionixus-ai-chatbots-increase-sales-and-lead-generation',
    zh: '/bionixus-ai-chatbots-increase-sales-and-lead-generation',
    ar: '/ar/arabic-blog-alsawdyh',
  },
};

/**
 * Former English-body locale hubs. They 301 to the English hub, so the language
 * switcher must send PT/ZH/RU to the locale homepage instead of a 301 URL.
 */
const UNTRANSLATED_HUB_LANGUAGE_HOMEPAGES = new Set([
  '/pt/healthcare-market-research',
  '/zh/healthcare-market-research',
  '/ru/healthcare-market-research',
]);

const UNTRANSLATED_LOCALE_TO_ENGLISH: Record<string, string> = {
  '/ru/healthcare-market-research': '/healthcare-market-research',
  '/zh/healthcare-market-research': '/healthcare-market-research',
  '/pt/healthcare-market-research': '/healthcare-market-research',
  '/es/blog': '/blog',
  '/pt/blog': '/blog',
  '/ru/blog': '/blog',
  '/zh/blog': '/blog',
  '/pt/market-research-healthcare': '/market-research-healthcare',
  '/ru/market-research-healthcare': '/market-research-healthcare',
};

/** Dedicated translated country pages. Other /{lang}/healthcare-market-research/:country routes are English CountryPage copies. */
const TRANSLATED_LOCALE_COUNTRY_PAGES = new Set([
  '/de/healthcare-market-research/germany',
  '/es/healthcare-market-research/spain',
  '/fr/healthcare-market-research/france',
  '/ar/healthcare-market-research/saudi-arabia',
]);

export function untranslatedLocaleEnglishPath(pathname: string): string | null {
  const normalized = normalizePath(pathname);
  const mapped = UNTRANSLATED_LOCALE_TO_ENGLISH[normalized];
  if (mapped) return mapped;
  const country = normalized.match(/^\/(de|es|fr|ar)\/healthcare-market-research\/([^/]+)$/);
  if (country && !TRANSLATED_LOCALE_COUNTRY_PAGES.has(normalized)) {
    return `/healthcare-market-research/${country[2]}`;
  }
  return null;
}

function findRouteGroup(pathname: string) {
  const normalized = normalizePath(pathname);
  for (const groupKey of Object.keys(localizedRouteGroups)) {
    const variants = Object.values(localizedRouteGroups[groupKey]);
    if (variants.includes(normalized)) return groupKey;
  }
  return null;
}

function stripLanguagePrefix(pathname: string): string {
  const normalized = normalizePath(pathname);
  const prefixes = ['de', 'fr', 'es', 'zh', 'ar', 'pt', 'ru'] as const;
  for (const lang of prefixes) {
    const prefix = languagePaths[lang];
    if (!prefix || prefix === '/') continue;
    if (normalized === prefix) return '/';
    if (normalized.startsWith(`${prefix}/`)) {
      return normalized.slice(prefix.length) || '/';
    }
  }
  return normalized;
}

/** Detect the UI language implied by a path's prefix (e.g. /de/... -> 'de'), defaulting to 'en'. */
function detectLanguageFromPath(normalized: string): Language {
  const candidates = (Object.keys(languagePaths) as Language[])
    .filter((lang) => lang !== 'en')
    .sort((a, b) => languagePaths[b].length - languagePaths[a].length);
  for (const lang of candidates) {
    const prefix = languagePaths[lang];
    if (normalized === prefix || normalized.startsWith(`${prefix}/`)) return lang;
  }
  return 'en';
}

function pathBelongsToLanguage(path: string, lang: Language): boolean {
  return detectLanguageFromPath(normalizePath(path)) === lang;
}

function prefixWithLanguage(enPath: string, lang: Language): string {
  const stripped = stripLanguagePrefix(enPath);
  if (lang === 'en') return stripped;
  const base = languagePaths[lang] || '/';
  if (stripped === '/') return base;
  return `${base}${stripped}`;
}

/**
 * Resolve the URL to navigate to when switching UI language from the current path.
 * LanguageContext always follows the URL prefix, so this must never return an
 * English URL for a non-English target — that snaps the UI back to English.
 */
export function resolveLanguageSwitchPath(pathname: string, targetLang: Language): string {
  const normalized = normalizePath(pathname);
  const lookupPath = untranslatedLocaleEnglishPath(normalized) ?? normalized;
  const groupKey = findRouteGroup(lookupPath);
  if (groupKey) {
    const group = localizedRouteGroups[groupKey];
    const target = group[targetLang];
    if (typeof target === 'string' && pathBelongsToLanguage(target, targetLang)) {
      return target;
    }
    return prefixWithLanguage('/', targetLang);
  }

  const stripped = stripLanguagePrefix(normalized);
  if (targetLang === 'en') return stripped;

  const currentLang = detectLanguageFromPath(normalized);
  if (currentLang !== 'en' || stripped === '/blog' || stripped.startsWith('/blog/')) {
    return prefixWithLanguage(stripped, targetLang);
  }

  return languagePaths[targetLang] || '/';
}

export function getCanonicalPath(pathname: string = '/') {
  const normalized = normalizePath(pathname);
  if (INTL_HREFLANG_BY_PATH[normalized]) return normalized;
  const englishDuplicate = untranslatedLocaleEnglishPath(normalized);
  if (englishDuplicate) return englishDuplicate;
  const group = findRouteGroup(normalized);
  if (!group) return normalized;
  const routes = localizedRouteGroups[group];
  return Object.values(routes).includes(normalized) ? normalized : routes.en;
}

const HREFLANG_LANG_KEYS: readonly Language[] = ['en', 'de', 'fr', 'es', 'zh', 'ar', 'pt', 'ru'];

function hreflangLangCode(key: Language): string {
  return key === 'zh' ? 'zh-CN' : key;
}

export function getHreflangLinks(pathname: string = '/') {
  const base = getBaseUrl();
  const normalized = normalizePath(pathname);
  const absoluteHref = (path: string) => `${base}${normalizePath(path)}`;
  const intlMoney = INTL_HREFLANG_BY_PATH[normalized];
  if (intlMoney) {
    return intlMoney.map((link) => ({ lang: link.lang, href: link.href }));
  }
  const englishDuplicate = untranslatedLocaleEnglishPath(normalized);
  if (englishDuplicate) {
    const href = absoluteHref(englishDuplicate);
    return [
      { lang: 'x-default', href },
      { lang: 'en', href },
    ];
  }
  const group = findRouteGroup(normalized);

  if (!group) {
    const fallbackHref = absoluteHref(normalized);
    const currentLang = detectLanguageFromPath(normalized);
    const selfLang = hreflangLangCode(currentLang);
    return [
      { lang: 'x-default', href: fallbackHref },
      { lang: selfLang, href: fallbackHref },
    ];
  }

  const routes = localizedRouteGroups[group];
  const enPath = routes.en ?? normalized;
  const enHref = absoluteHref(enPath);

  /** One representative language per distinct URL (first declared key wins). */
  const hrefToLang = new Map<string, Language>();
  for (const key of HREFLANG_LANG_KEYS) {
    const path = routes[key];
    if (!path) continue;
    const href = absoluteHref(path);
    if (!hrefToLang.has(href)) {
      hrefToLang.set(href, key);
    }
  }

  const links: Array<{ lang: string; href: string }> = [
    { lang: 'x-default', href: enHref },
    { lang: 'en', href: enHref },
  ];

  for (const [href, key] of hrefToLang) {
    if (href === enHref) continue;
    links.push({ lang: hreflangLangCode(key), href });
  }

  return links;
}

/**
 * Map a canonical English path to the correct URL for the active UI language
 * (e.g. /blog → /de/blog when entries exist in localizedRouteGroups).
 */
export function getLocalizedPathForLanguage(enCanonicalPath: string, lang: Language): string {
  const normalized = normalizePath(enCanonicalPath);
  const routes = localizedRouteGroups[normalized as keyof typeof localizedRouteGroups];
  if (routes) {
    const target = routes[lang];
    if (typeof target === 'string' && pathBelongsToLanguage(target, lang)) {
      return target;
    }
    if (lang === 'en' && typeof routes.en === 'string') return routes.en;
    const hasPrefixedSibling = Object.entries(routes).some(
      ([key, path]) => key !== 'en' && typeof path === 'string' && pathBelongsToLanguage(path, key as Language),
    );
    if (hasPrefixedSibling) {
      const enPath = typeof routes.en === 'string' ? routes.en : normalized;
      const prefixed = prefixWithLanguage(enPath, lang);
      if (UNTRANSLATED_HUB_LANGUAGE_HOMEPAGES.has(prefixed)) {
        return languagePaths[lang] || '/';
      }
      return enPath;
    }
    return typeof routes.en === 'string' ? routes.en : normalized;
  }
  return normalized;
}

export function getCanonicalUrl(path: string = '/') {
  return `${getBaseUrl()}${path}`;
}

export function getOgLocale(language: Language): string {
  if (language === 'ar') return 'ar_SA';
  return 'en_US';
}

export function getOgLocaleAlternates(language: Language): string[] {
  return language === 'ar' ? ['en_US'] : ['ar_SA'];
}

/**
 * Infer a single ISO 3166-1 alpha-2 geo.region + display name from a URL path.
 * Only returns a value when the page is explicitly about one country.
 * Multi-country pages (MENA, GCC, EMEA) return null — a broad geo.region
 * mis-signals search intent.
 */
export function getGeoMeta(pathname: string): { region: string; placename: string } | null {
  const path = normalizePath(pathname).toLowerCase();
  if (path === '/' || path === '') return null;

  // Ordered from most-specific to least to avoid false positives
  const PATTERNS: Array<[RegExp, string, string]> = [
    [/egypt/,                               'EG', 'Egypt'],
    [/saudi|[/-]ksa($|\/)/,                 'SA', 'Saudi Arabia'],
    [/\buae\b|-uae($|\/)|united-arab/,      'AE', 'United Arab Emirates'],
    [/kuwait/,                              'KW', 'Kuwait'],
    [/qatar/,                              'QA', 'Qatar'],
    [/bahrain/,                             'BH', 'Bahrain'],
    [/\boman\b/,                            'OM', 'Oman'],
    [/jordan/,                              'JO', 'Jordan'],
    [/morocco/,                             'MA', 'Morocco'],
    [/turkey|türkiye/,                      'TR', 'Turkey'],
    [/brazil/,                              'BR', 'Brazil'],
    [/germany/,                             'DE', 'Germany'],
    [/france/,                              'FR', 'France'],
    [/\bitaly\b/,                           'IT', 'Italy'],
    [/\bspain\b/,                           'ES', 'Spain'],
    [/\bjapan\b/,                           'JP', 'Japan'],
    [/\bchina\b/,                           'CN', 'China'],
    [/\bindia\b/,                           'IN', 'India'],
    [/south.korea|southkorea/,              'KR', 'South Korea'],
    [/singapore/,                           'SG', 'Singapore'],
    [/malaysia/,                            'MY', 'Malaysia'],
    [/poland/,                              'PL', 'Poland'],
    [/\bturkey\b/,                          'TR', 'Turkey'],
    [/netherlands/,                         'NL', 'Netherlands'],
    [/sweden/,                              'SE', 'Sweden'],
    [/argentina/,                           'AR', 'Argentina'],
    [/ireland/,                             'IE', 'Ireland'],
    [/australia/,                           'AU', 'Australia'],
    [/canada/,                              'CA', 'Canada'],
    [/united.kingdom/,                      'GB', 'United Kingdom'],
  ];

  for (const [re, region, placename] of PATTERNS) {
    if (re.test(path)) return { region, placename };
  }
  return null;
}
