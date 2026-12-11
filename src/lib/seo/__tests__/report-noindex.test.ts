import { describe, expect, it } from 'vitest';
import { isStageANoindexPath, STAGE_A_ROBOTS } from '@/lib/seo/reportNoindex';

describe('Stage A report noindex', () => {
  it('uses noindex, follow so links on the page can still be crawled', () => {
    expect(STAGE_A_ROBOTS).toBe('noindex, follow, max-image-preview:large');
    expect(STAGE_A_ROBOTS).not.toContain('nofollow');
  });

  it('marks only the measured dead report paths', () => {
    expect(isStageANoindexPath('/australia-healthcare-market-report')).toBe(true);
    expect(isStageANoindexPath('/qatar-medical-devices-market-report/')).toBe(true);
    expect(isStageANoindexPath('/gcc-medical-devices-market-report')).toBe(false);
    expect(isStageANoindexPath('/japan-medical-devices-market-report')).toBe(false);
    expect(isStageANoindexPath('/healthcare-market-research')).toBe(false);
  });
});
