import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ScopingCallButton } from '@/components/conversion/ScopingCallButton';

const root = process.cwd();

function renderButton(openOnHash?: string) {
  return render(
    <MemoryRouter>
      <ScopingCallButton
        ctaId="contact-hero-scoping-call"
        ctaLocation="contact_hero"
        sourceContext="Contact page"
        openOnHash={openOnHash}
      />
    </MemoryRouter>,
  );
}

function setReferrer(value: string) {
  Object.defineProperty(document, 'referrer', { value, configurable: true });
}

describe('/contact#scoping-call opens the scoping-call form', () => {
  afterEach(() => {
    window.location.hash = '';
    setReferrer('');
  });

  it('stays closed without the hash', () => {
    renderButton('scoping-call');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByRole('button', { name: /Book a 30-minute scoping call/ })).toBeTruthy();
  });

  it('stays closed when the button does not opt in', () => {
    window.location.hash = '#scoping-call';
    renderButton();
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('opens the dialog on arrival and records the page the visitor came from', async () => {
    window.location.hash = '#scoping-call';
    setReferrer(`${window.location.origin}/iqvia-alternative`);
    renderButton('scoping-call');
    const dialog = await screen.findByRole('dialog', {}, { timeout: 10_000 });
    expect(dialog.textContent).toContain('Book a 30-minute scoping call');
    const context = dialog.querySelector<HTMLInputElement>('input[name="reportName"]');
    expect(context?.value).toBe('Contact page, from /iqvia-alternative');
  });

  it('ignores a referrer from another site', async () => {
    window.location.hash = '#scoping-call';
    setReferrer('https://www.google.com/search?q=iqvia+alternatives');
    renderButton('scoping-call');
    const dialog = await screen.findByRole('dialog', {}, { timeout: 10_000 });
    expect(dialog.querySelector<HTMLInputElement>('input[name="reportName"]')?.value).toBe('Contact page');
  });

  it('gives the contact page the hash target and the opt-in', () => {
    const contact = readFileSync(join(root, 'src/pages/Contact.tsx'), 'utf8');
    expect(contact).toContain('id="scoping-call"');
    expect(contact).toContain('openOnHash="scoping-call"');
  });

  it('sends every primary CTA on the static buyer pages to the form, not to the top of /contact', () => {
    const dir = join(root, 'public/conf');
    const primaryCta = /<a\b[^>]*class="(?:primary|cta-btn|conf-cta-primary)"[^>]*>|<a\b[^>]*href="[^"]*"[^>]*class="(?:primary|cta-btn|conf-cta-primary)"[^>]*>/g;
    let checked = 0;
    for (const file of readdirSync(dir).filter((name) => name.endsWith('.html'))) {
      const html = readFileSync(join(dir, file), 'utf8');
      for (const tag of html.match(primaryCta) ?? []) {
        const href = /href="([^"]*)"/.exec(tag)?.[1] ?? '';
        if (!href.startsWith('/contact')) continue;
        expect(href, `${file}: ${tag}`).toBe('/contact#scoping-call');
        checked += 1;
      }
    }
    expect(checked).toBeGreaterThanOrEqual(24);
    for (const file of ['iqvia-alternative.html', 'nielsen-alternative.html']) {
      expect(readFileSync(join(dir, file), 'utf8').match(/href="\/contact#scoping-call"/g)?.length, file).toBe(3);
    }
  });
});
