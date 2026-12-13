import type { RouteObject } from 'react-router-dom';
import { CompanyDirectoryPage, DirectoryHubPage } from '@/routes/lazySeoPages';
import { DIRECTORY_HUB_ROUTE_PATHS, DIRECTORY_PAGE_ROUTE_PATHS } from '@/data/companyDirectories/routePaths';

/**
 * Routes for every data-driven company directory (the 18 pre-matrix FMCG /
 * retail / real-estate pages plus all registry spokes) and for the master /
 * country / entity hubs. Spread into src/routes.tsx.
 *
 * Paths only. The page copy loads with the lazy directory chunk, not with
 * the entry bundle that hydrates every URL.
 */
export function buildCompanyDirectoryRoutes(): RouteObject[] {
  return [
    ...DIRECTORY_PAGE_ROUTE_PATHS.map((path) => ({
      path,
      element: <CompanyDirectoryPage path={path} />,
    })),
    ...DIRECTORY_HUB_ROUTE_PATHS.map((path) => ({
      path,
      element: <DirectoryHubPage path={path} />,
    })),
  ];
}
