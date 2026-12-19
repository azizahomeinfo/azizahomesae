import fs from 'node:fs'
import path from 'node:path'
import url from 'node:url'

const __dirname = path.dirname(url.fileURLToPath(import.meta.url))
const toAbsolute = (p) => path.resolve(__dirname, p)

const template = fs.readFileSync(toAbsolute('dist/index.html'), 'utf-8')
const { render } = await import('./dist/server/entry-server.js')

function upsertHeadTag(html, tag, matcher) {
  const headClose = '</head>'
  if (!html.includes(headClose)) return html
  if (matcher.test(html)) {
    return html.replace(matcher, tag)
  }
  return html.replace(headClose, `${tag}\n${headClose}`)
}

// Sitemap configuration
const SITE_URL = 'https://www.azizahomes.com'
const routePriorities = {
  '/': { priority: '1.0', changefreq: 'daily' },
  '/about': { priority: '0.8', changefreq: 'monthly' },
  '/services': { priority: '0.9', changefreq: 'weekly' },
  '/packages': { priority: '0.9', changefreq: 'weekly' },
  '/portfolio': { priority: '0.8', changefreq: 'weekly' },
  '/contact': { priority: '0.7', changefreq: 'monthly' },
  '/blog': { priority: '0.8', changefreq: 'weekly' },
  '/minimalist-apartment-furnishing-dubai': { priority: '0.9', changefreq: 'weekly' },
  '/investors-furnishing-dubai': { priority: '0.9', changefreq: 'weekly' },
  '/furnishing/dubai-marina': { priority: '0.9', changefreq: 'weekly' },
  '/furnishing/downtown-dubai': { priority: '0.9', changefreq: 'weekly' },
  '/furnishing/business-bay': { priority: '0.9', changefreq: 'weekly' },
  '/furnishing/jumeirah-village-circle': { priority: '0.9', changefreq: 'weekly' },
  '/furnishing/palm-jumeirah': { priority: '0.9', changefreq: 'weekly' },
  '/furnishing/dubai-hills-estate': { priority: '0.9', changefreq: 'weekly' },
  '/furnishing/city-walk': { priority: '0.9', changefreq: 'weekly' },
  '/furnishing/jbr': { priority: '0.9', changefreq: 'weekly' },
  '/furnishing/dubai-creek-harbour': { priority: '0.9', changefreq: 'weekly' },
  '/furnishing/damac-hills': { priority: '0.9', changefreq: 'weekly' },
  '/furnishing/arabian-ranches': { priority: '0.9', changefreq: 'weekly' },
  '/furnishing/meydan': { priority: '0.9', changefreq: 'weekly' },
  '/furnishing/jumeirah-lakes-towers': { priority: '0.9', changefreq: 'weekly' },
  '/holiday-home-furnishing-dubai': { priority: '0.9', changefreq: 'weekly' },
  '/villa-furnishing-dubai': { priority: '0.9', changefreq: 'weekly' },
  '/turnkey-vs-interior-designer-dubai': { priority: '0.9', changefreq: 'monthly' },
  '/portfolio/palace-emaar-beachfront': { priority: '0.8', changefreq: 'monthly' }
}

// Default config for blog posts and other pages
const defaultConfig = { priority: '0.7', changefreq: 'monthly' }

function generateSitemap(routes) {
  // No <lastmod>: it used to stamp every URL with the build date, which tells
  // crawlers nothing and teaches them to ignore the field. Add a real per-page
  // date here only once one is tracked.
  const urls = routes.map(route => {
    const config = routePriorities[route] || defaultConfig
    return `  <url>
    <loc>${SITE_URL}${route}</loc>
    <changefreq>${config.changefreq}</changefreq>
    <priority>${config.priority}</priority>
  </url>`
  }).join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${urls}
</urlset>`
}

// Copy static files that should not be prerendered (except sitemap.xml which we generate)
const staticFiles = ['robots.txt', 'llms.txt', '_headers']
staticFiles.forEach(file => {
  const sourcePath = toAbsolute(`public/${file}`)
  const destPath = toAbsolute(`dist/${file}`)
  if (fs.existsSync(sourcePath)) {
    fs.copyFileSync(sourcePath, destPath)
    console.log(`Copied static file: ${file}`)
  }
})

// Define routes that match the actual app routing and sitemap
// Note: Dynamic routes like /product/:handle need specific handles to be prerendered
const routesToPrerender = [
  '/',
  '/about',
  '/services',
  '/packages',
  '/portfolio',
  '/contact',
  '/blog',
  '/blog/maximize-rental-roi-downtown-dubai',
  '/blog/maximize-holiday-home-roi-dubai-marina',
  '/blog/jvc-family-rental-furnishing-roi-guide',
  '/blog/top-7-interior-design-agencies-dubai',
  '/blog/quick-efficient-ways-to-furnish-your-home',
  '/blog/where-to-invest-dubai-best-roi-property-growth',
  '/blog/cost-to-furnish-apartment-dubai',
  '/minimalist-apartment-furnishing-dubai',
  '/investors-furnishing-dubai',
  // Location × intent landing pages (src/data/locationPages.ts) — keep in sync
  '/furnishing/dubai-marina',
  '/furnishing/downtown-dubai',
  '/furnishing/business-bay',
  '/furnishing/jumeirah-village-circle',
  '/furnishing/palm-jumeirah',
  '/furnishing/dubai-hills-estate',
  '/furnishing/city-walk',
  '/furnishing/jbr',
  '/furnishing/dubai-creek-harbour',
  '/furnishing/damac-hills',
  '/furnishing/arabian-ranches',
  '/furnishing/meydan',
  '/furnishing/jumeirah-lakes-towers',
  '/holiday-home-furnishing-dubai',
  '/villa-furnishing-dubai',
  '/turnkey-vs-interior-designer-dubai',
  // Case studies (src/data/caseStudies.ts) — keep in sync
  '/portfolio/palace-emaar-beachfront'
  // Add specific product URLs here when you have them
  // Example: '/product/living-room-package',
]

// NOTE: Google retired the sitemap ping endpoint
// (google.com/ping?sitemap=) in 2023 and it is now a no-op. Bing deprecated
// its equivalent too. Discovery now relies on the `Sitemap:` directive in
// robots.txt plus a one-time manual submission in Google Search Console /
// Bing Webmaster Tools, so there is no automated ping step here.

;(async () => {
  // Generate and write sitemap.xml
  const sitemapContent = generateSitemap(routesToPrerender)
  fs.writeFileSync(toAbsolute('dist/sitemap.xml'), sitemapContent)
  console.log('Generated sitemap.xml with', routesToPrerender.length, 'routes')
  
  // Also update the source sitemap for development
  fs.writeFileSync(toAbsolute('public/sitemap.xml'), sitemapContent)
  console.log('Updated public/sitemap.xml')

  for (const url of routesToPrerender) {
    const { html: appHtml, helmet } = render(url);
    let html = template.replace(`<!--app-html-->`, appHtml)

    // Which route this file was rendered for. dist/index.html doubles as the SPA fallback, so
    // /workspace is served the HOMEPAGE markup; main.tsx hydrated it anyway and React threw it away
    // with "hydration failed" (#418/#423) — a flash of the marketing site and a page that looked
    // broken on a hard refresh (Veronica, 2026-11-06). With the route stamped here, the client
    // hydrates only its own page and mounts fresh for everything else.
    html = upsertHeadTag(
      html,
      `<meta name="prerendered-path" content="${url}">`,
      /<meta name="prerendered-path"[^>]*>/,
    )

    // dist/index.html is both the homepage and the SPA fallback for routes
    // that aren't prerendered (/workspace, /auth, unknown URLs). Every route
    // that should rank has its own prerendered file, so the homepage gets its
    // full Helmet head (canonical, JSON-LD) like the rest. All Helmet tags carry
    // data-rh="true", so on a fallback route react-helmet-async replaces them
    // with that route's own tags on hydration (NotFound adds noindex).
    if (helmet) {
      if (helmet.title) {
        html = html.replace(/<title[^>]*>.*?<\/title>/s, helmet.title.toString())
      }
      if (helmet.meta) {
        const metaString = helmet.meta.toString()
        const metaTags = metaString.match(/<meta[^>]*>/g) || []
        for (const tag of metaTags) {
          const nameMatch = tag.match(/\sname="([^"]+)"/i)
          const propertyMatch = tag.match(/\sproperty="([^"]+)"/i)
          const httpEquivMatch = tag.match(/\shttp-equiv="([^"]+)"/i)

          if (nameMatch) {
            const name = nameMatch[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
            html = upsertHeadTag(html, tag, new RegExp(`<meta[^>]*name="${name}"[^>]*>`, 'i'))
          } else if (propertyMatch) {
            const property = propertyMatch[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
            html = upsertHeadTag(html, tag, new RegExp(`<meta[^>]*property="${property}"[^>]*>`, 'i'))
          } else if (httpEquivMatch) {
            const httpEquiv = httpEquivMatch[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
            html = upsertHeadTag(html, tag, new RegExp(`<meta[^>]*http-equiv="${httpEquiv}"[^>]*>`, 'i'))
          } else {
            html = html.replace('</head>', `${tag}</head>`)
          }
        }
      }
      if (helmet.link) {
        const linkString = helmet.link.toString()
        const linkTags = linkString.match(/<link[^>]*>/g) || []
        for (const tag of linkTags) {
          const relMatch = tag.match(/\srel="([^"]+)"/i)
          const hrefLangMatch = tag.match(/\shreflang="([^"]+)"/i)
          if (relMatch?.[1] === 'canonical') {
            html = upsertHeadTag(html, tag, /<link[^>]*rel="canonical"[^>]*>/i)
          } else if (relMatch?.[1] === 'alternate' && hrefLangMatch) {
            const hrefLang = hrefLangMatch[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
            html = upsertHeadTag(html, tag, new RegExp(`<link[^>]*rel="alternate"[^>]*hreflang="${hrefLang}"[^>]*>`, 'i'))
          } else {
            html = html.replace('</head>', `${tag}</head>`)
          }
        }
      }
      // Inject Helmet scripts (JSON-LD structured data) into the static HTML.
      // Without this, Organization/LocalBusiness/FAQ/Service schemas only
      // exist after client-side hydration and are invisible to crawlers
      // that don't execute JavaScript.
      if (helmet.script) {
        const scriptString = helmet.script.toString()
        if (scriptString) {
          html = html.replace('</head>', `${scriptString}\n</head>`)
        }
      }
    }

    // Create directory structure for clean URLs
    // / -> /index.html
    // /about -> /about/index.html (so /about serves the HTML)
    let filePath
    if (url === '/') {
      filePath = 'dist/index.html'
    } else {
      filePath = `dist${url}/index.html`
    }
    
    const fileDir = path.dirname(toAbsolute(filePath))
    
    // Create directory if it doesn't exist
    if (!fs.existsSync(fileDir)) {
      fs.mkdirSync(fileDir, { recursive: true })
    }
    
    fs.writeFileSync(toAbsolute(filePath), html)
    console.log('pre-rendered:', filePath)
  }
})()
