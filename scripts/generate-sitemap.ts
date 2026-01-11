
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROUTES_DIR = path.resolve(__dirname, '../src/routes');
const PUBLIC_DIR = path.resolve(__dirname, '../public');
const BASE_URL = 'https://detectdeadpixel.com';

import { blogPosts } from '../src/lib/blog-data';

function getRoutes(dir: string, baseRoute = ''): string[] {
  const files = fs.readdirSync(dir);
  let routes: string[] = [];

  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      if (file === 'api' || file === '__test__') continue; // Skip api routes and tests
      routes = [...routes, ...getRoutes(filePath, `${baseRoute}/${file}`)];
    } else {
      if (!file.endsWith('.tsx')) continue;
      if (file === '__root.tsx') continue;
      if (file.includes('$')) continue; // Skip dynamic routes

      let routePath = baseRoute;
      const fileName = path.basename(file, '.tsx');

      if (fileName !== 'index') {
        routePath = `${baseRoute}/${fileName}`;
      }
      
      // Ensure root path is just /
      if (routePath === '') routePath = '/';
      
      routes.push(routePath);
    }
  }

  // Add dynamic blog routes
  if (baseRoute === '' || baseRoute === '/') {
     blogPosts.forEach(post => {
        routes.push(`/blog/${post.slug}`);
     });
  }

  return routes;
}

function generateSitemap() {
  console.log('Scanning for routes...');
  const routes = getRoutes(ROUTES_DIR);
  console.log('Found routes:', routes);

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((route) => {
    return `  <url>
    <loc>${BASE_URL}${route === '/' ? '' : route}</loc>
    <changefreq>weekly</changefreq>
    <priority>${route === '/' ? '1.0' : '0.8'}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>`;

  if (!fs.existsSync(PUBLIC_DIR)) {
    fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  }

  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemap);
  console.log(`Sitemap generated at ${path.join(PUBLIC_DIR, 'sitemap.xml')}`);
}

generateSitemap();
