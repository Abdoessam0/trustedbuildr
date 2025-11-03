import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://trustedbuildr.pt';

  // Static routes
  const routes = [
    '',
    '/en',
    '/pt',
    '/en/projects',
    '/pt/projects',
    '/en/land',
    '/pt/land',
    '/en/developers',
    '/pt/developers',
    '/en/architects',
    '/pt/architects',
    '/en/construction',
    '/pt/construction',
    '/en/prefab',
    '/pt/prefab',
    '/en/innovation',
    '/pt/innovation',
    '/en/knowledge',
    '/pt/knowledge',
    '/en/escrow',
    '/pt/escrow',
    '/en/about',
    '/pt/about',
    '/en/contact',
    '/pt/contact',
  ];

  // Regions
  const regions = ['algarve', 'lisbon', 'porto', 'cascais', 'sintra'];
  const regionRoutes = regions.flatMap(region => [
    `/en/regions/${region}`,
    `/pt/regions/${region}`,
  ]);

  const allRoutes = [...routes, ...regionRoutes];

  return allRoutes.map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route.includes('/regions/') || route.includes('/projects') || route.includes('/land')
      ? 'daily' as const
      : 'weekly' as const,
    priority: route === '' || route === '/en' || route === '/pt' ? 1 : 0.8,
  }));
}
