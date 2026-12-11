import data from '../../../data/seo/report-noindex-stage-a.json';

export const STAGE_A_ROBOTS = 'noindex, follow, max-image-preview:large';

const PATHS = new Set(
  (data.paths ?? []).map((p) => {
    const bare = p.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
    return bare;
  }),
);

export function isStageANoindexPath(pathname: string): boolean {
  const bare = pathname.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
  return PATHS.has(bare);
}
