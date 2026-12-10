import { beforeAll, describe, expect, it } from 'vitest';
import { HelmetProvider } from 'react-helmet-async';
import { render } from '@/entry-server';

async function renderPath(path: string) {
  const page = await render(path);
  return {
    html: page.html,
    head: [page.helmetData.title, page.helmetData.meta, page.helmetData.script]
      .map((part) => part.toString())
      .join('\n'),
  };
}

describe('buyer query owner links', () => {
  const pages: Record<string, { html: string; head: string }> = {};

  beforeAll(async () => {
    HelmetProvider.canUseDOM = false;
    for (const path of [
      '/pharmaceutical-companies-egypt',
      '/pharmaceutical-companies-saudi-arabia',
      '/pharmaceutical-companies-uae',
      '/pharmaceutical-companies-dubai',
      '/insights/top-market-research-companies-egypt-2026',
      '/healthcare-market-research',
      '/market-research-egypt',
      '/healthcare-market-research/saudi-arabia',
    ]) {
      pages[path] = await renderPath(path);
    }
  }, 180_000);

  it('links Egypt, Saudi Arabia, UAE and Dubai directories to the owning companies page', () => {
    expect(pages['/pharmaceutical-companies-egypt'].html).toContain(
      'href="/insights/top-market-research-companies-egypt-2026"',
    );
    expect(pages['/pharmaceutical-companies-egypt'].html).toContain('Market research companies in Egypt');
    expect(pages['/pharmaceutical-companies-saudi-arabia'].html).toContain(
      'href="/insights/top-market-research-companies-saudi-arabia-2026"',
    );
    expect(pages['/pharmaceutical-companies-saudi-arabia'].html).toContain(
      'Market research companies in Saudi Arabia',
    );
    expect(pages['/pharmaceutical-companies-uae'].html).toContain(
      'href="/insights/top-market-research-companies-uae-2026"',
    );
    expect(pages['/pharmaceutical-companies-uae'].html).toContain('Market research companies in the UAE');
    expect(pages['/pharmaceutical-companies-dubai'].html).toContain(
      'href="/insights/top-market-research-companies-uae-2026"',
    );
  });

  it('keeps the Egypt companies page title and adds the firm comparison table', () => {
    const page = pages['/insights/top-market-research-companies-egypt-2026'];
    expect(page.head).toContain('Best Market Research Companies in Egypt (2026) | BioNixus');
    expect(page.html).toContain('Which firm to brief for market research in Egypt');
    expect(page.html).toContain('NielsenIQ');
    expect(page.html).toContain('Ipsos');
    expect(page.head).toContain('"dateModified":"2026-12-10"');
    expect(page.html.match(/<h1[\s>]/g)?.length).toBe(1);
  });

  it('points the healthcare hub and Egypt market page at the country companies pages', () => {
    const hub = pages['/healthcare-market-research'];
    expect(hub.html).toContain('href="/insights/top-market-research-companies-egypt-2026"');
    expect(hub.html).toContain('href="/insights/top-market-research-companies-saudi-arabia-2026"');
    expect(hub.html).toContain('href="/insights/top-market-research-companies-uae-2026"');
    expect(hub.html).toContain('NielsenIQ');
    expect(hub.head).toContain('"dateModified":"2026-12-10"');
    expect(pages['/market-research-egypt'].html).toContain(
      'href="/insights/top-market-research-companies-egypt-2026"',
    );
    expect(pages['/healthcare-market-research/saudi-arabia'].html).toContain(
      'href="/insights/top-healthcare-market-research-companies-saudi-arabia-2026"',
    );
  });
});
