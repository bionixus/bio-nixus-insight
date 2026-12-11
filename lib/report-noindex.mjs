/**
 * Stage A report noindex (10x search plan).
 * Paths come from data/seo/report-noindex-stage-a.json: 90-day GSC rows with
 * 0 clicks, under 20 impressions, and position worse than 20.
 * Reversible: delete a path from that file to put the URL back in the index.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const file = path.join(path.dirname(fileURLToPath(import.meta.url)), '../data/seo/report-noindex-stage-a.json');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

export const STAGE_A_ROBOTS = 'noindex, follow, max-image-preview:large';

const PATHS = new Set(
  (Array.isArray(data.paths) ? data.paths : []).map((p) => {
    const bare = String(p).split(/[?#]/)[0].replace(/\/+$/, '') || '/';
    return bare;
  }),
);

export function isStageANoindexPath(pathname) {
  const bare = String(pathname || '').split(/[?#]/)[0].replace(/\/+$/, '') || '/';
  return PATHS.has(bare);
}
