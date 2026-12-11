import { HelmetProvider } from 'react-helmet-async';
import { beforeAll, describe, expect, it } from 'vitest';
import { render } from '@/entry-server';

function mainWordCount(html: string): number {
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  let content = mainMatch ? mainMatch[1] : html;
  content = content.replace(/<script[\s\S]*?<\/script>/gi, ' ');
  content = content.replace(/<style[\s\S]*?<\/style>/gi, ' ');
  content = content.replace(/<[^>]+>/g, ' ');
  return content.trim().split(/\s+/).filter(Boolean).length;
}

describe('BIO-448 thin-page recovery 2026-12-11', () => {
  beforeAll(() => {
    HelmetProvider.canUseDOM = false;
  });

  it('SSRs at least 2,000 visible words on priority GSC URLs', async () => {
    const paths = [
      '/india-medical-devices-market-report',
      '/singapore-medical-devices-market-report',
      '/brazil-healthcare-market-report',
      '/healthcare-market-statistics',
    ];
    for (const path of paths) {
      const { html } = await render(path, {});
      expect(mainWordCount(html), path).toBeGreaterThanOrEqual(2000);
    }
  });
});