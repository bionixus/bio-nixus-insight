import { beforeAll, describe, expect, it } from 'vitest';
import { HelmetProvider } from 'react-helmet-async';
import { render } from '@/entry-server';

function mainWordCount(html: string): number {
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const articleMatch = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i);
  const chunk = mainMatch?.[1] ?? articleMatch?.[1] ?? html;
  const text = chunk
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text.split(/\s+/).filter(Boolean).length;
}

describe('Japan specialty pages SSR word count (2026-12-25 audit)', () => {
  const pages: Record<string, string> = {};

  beforeAll(async () => {
    HelmetProvider.canUseDOM = false;
    for (const path of [
      '/singapore-medtech-manufacturing-market',
      '/japan-medical-device-market-access',
      '/japan-medical-disposables-market',
      '/brazil-healthcare-market-research',
    ]) {
      const page = await render(path, {});
      pages[path] = page.html;
    }
  });

  it('SSR baseline: Singapore medtech manufacturing renders in main', () => {
    expect(mainWordCount(pages['/singapore-medtech-manufacturing-market'])).toBeGreaterThan(800);
  });

  it('renders ≥2,000 SSR words on Japan medical device market access', () => {
    expect(mainWordCount(pages['/japan-medical-device-market-access'])).toBeGreaterThanOrEqual(2000);
  });

  it('renders ≥2,000 SSR words on Japan medical disposables', () => {
    expect(mainWordCount(pages['/japan-medical-disposables-market'])).toBeGreaterThanOrEqual(2000);
  });

  it('renders ≥2,000 SSR words on Brazil healthcare market research', () => {
    expect(mainWordCount(pages['/brazil-healthcare-market-research'])).toBeGreaterThanOrEqual(2000);
  });
});