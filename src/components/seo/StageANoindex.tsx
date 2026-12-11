import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { isStageANoindexPath, STAGE_A_ROBOTS } from '@/lib/seo/reportNoindex';

/** Keeps the client head on noindex,follow for Stage A report URLs after hydration. */
export function StageANoindex() {
  const { pathname } = useLocation();
  if (!isStageANoindexPath(pathname)) return null;
  return (
    <Helmet>
      <meta name="robots" content={STAGE_A_ROBOTS} />
    </Helmet>
  );
}
