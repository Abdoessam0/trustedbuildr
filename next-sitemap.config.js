/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://trustedbuildr.pt',
  generateRobotsTxt: true,
  generateIndexSitemap: true,
  exclude: ['/api/*', '/admin/*', '/login', '/server-sitemap.xml'],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/login'],
      },
    ],
    additionalSitemaps: [
      'https://trustedbuildr.pt/server-sitemap.xml', // For dynamic routes
    ],
  },
  transform: async (config, path) => {
    // Custom priority and changefreq based on page type
    let priority = 0.7;
    let changefreq = 'weekly';

    if (path === '/') {
      priority = 1.0;
      changefreq = 'daily';
    } else if (path.startsWith('/regions/')) {
      priority = 0.9;
      changefreq = 'daily';
    } else if (path.startsWith('/projects/') || path.startsWith('/land/')) {
      priority = 0.8;
      changefreq = 'daily';
    } else if (path.startsWith('/developers/') || path.startsWith('/architects/')) {
      priority = 0.7;
      changefreq = 'weekly';
    } else if (path.startsWith('/blog/')) {
      priority = 0.6;
      changefreq = 'monthly';
    }

    return {
      loc: path,
      changefreq,
      priority,
      lastmod: new Date().toISOString(),
    };
  },
};
