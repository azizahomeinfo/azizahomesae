import fs from 'node:fs'
import path from 'node:path'
import url from 'node:url'
import { execFileSync } from 'node:child_process'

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

// lastmod is the date the page's own content last changed, read from git. It used to be the build
// date on every URL, so each deploy told crawlers all 33 pages had just changed; search and AI
// engines learn to ignore such a sitemap and kept serving old copies (prices, address, delivery
// times) months after the site changed (AEO audit, 2026-12-21). Shared chrome (navigation, footer)
// is deliberately not counted: a menu edit is not new content. Pages built with useTranslation keep
// much of their copy in src/i18n/locales, so those routes count that folder too.
const PAGE_SOURCES = {
  '/': ['src/i18n/locales', 'src/pages/Index.tsx', 'src/components/Hero.tsx', 'src/components/Projects.tsx', 'src/components/Packages.tsx', 'src/components/StyleThemesBand.tsx', 'src/components/About.tsx', 'src/components/HomeFaq.tsx', 'src/data/homeFaqs.ts', 'src/data/brand.ts'],
  '/about': ['src/i18n/locales', 'src/pages/AboutUs.tsx'],
  '/services': ['src/i18n/locales', 'src/pages/Services.tsx'],
  '/packages': ['src/i18n/locales', 'src/pages/PackagesOverview.tsx'],
  '/portfolio': ['src/i18n/locales', 'src/pages/ProjectGallery.tsx', 'src/data/caseStudies.ts'],
  '/contact': ['src/i18n/locales', 'src/pages/ContactPage.tsx'],
  '/blog': ['src/i18n/locales', 'src/pages/Blog.tsx', 'src/data/blogPosts.ts'],
  '/minimalist-apartment-furnishing-dubai': ['src/pages/MinimalistApartmentDubai.tsx'],
  '/investors-furnishing-dubai': ['src/pages/InvestorsFurnishingDubai.tsx'],
  '/turnkey-vs-interior-designer-dubai': ['src/pages/TurnkeyVsInteriorDesigner.tsx'],
  '/holiday-home-furnishing-dubai': ['src/pages/IntentFurnishing.tsx', 'src/data/intentPages.ts'],
  '/villa-furnishing-dubai': ['src/pages/IntentFurnishing.tsx', 'src/data/intentPages.ts'],
}
const pageSources = (route) => {
  if (PAGE_SOURCES[route]) return PAGE_SOURCES[route]
  if (route.startsWith('/blog/')) return ['src/pages/BlogPost.tsx', 'src/data/blogPosts.ts']
  if (route.startsWith('/furnishing/')) return ['src/pages/LocationFurnishing.tsx', 'src/data/locationPages.ts']
  if (route.startsWith('/portfolio/')) return ['src/pages/CaseStudy.tsx', 'src/data/caseStudies.ts']
  return null
}

const git = (args) => {
  try {
    return execFileSync('git', args, { cwd: __dirname, encoding: 'utf-8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
  } catch {
    return null
  }
}

// In a shallow clone every file unchanged since the cut-off gets the cut-off commit's date, so a
// short history (say --depth 1 to 20) puts one recent date on most URLs again. Git dates are used only
// when the history is full or at least MIN_SHALLOW_COMMITS deep (this checkout is shallow at ~200
// commits, cut off in early Oct 2026).
const MIN_SHALLOW_COMMITS = 100
const commitCount = Number(git(['rev-list', '--count', 'HEAD']) ?? 0)
const shallow = git(['rev-parse', '--is-shallow-repository']) !== 'false'
const gitUsable = commitCount > 1 && (!shallow || commitCount >= MIN_SHALLOW_COMMITS)

// Lovable's build is such a short clone (the live sitemap came out with no lastmod, 2026-12-21). So
// the dates travel in git instead: every build here rewrites public/sitemap.xml with git dates, that
// file is committed, and a build without usable history reuses its dates. Commit public/sitemap.xml
// after a local build whenever page content changes, or the live dates fall behind (older, never
// newer than the truth).
const committedLastmods = (() => {
  const file = toAbsolute('public/sitemap.xml')
  if (!fs.existsSync(file)) return new Map()
  const xml = fs.readFileSync(file, 'utf-8')
  const map = new Map()
  for (const m of xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) {
    map.set(m[1].trim(), m[2].trim())
  }
  return map
})()
if (!gitUsable) {
  console.warn(`WARNING sitemap: git history missing or too short (${commitCount} commits, shallow=${shallow}); using the ${committedLastmods.size} dates in the committed public/sitemap.xml`)
}

function lastmodFor(route) {
  if (!gitUsable) {
    const date = committedLastmods.get(`${SITE_URL}${route}`)
    if (!date) console.warn(`WARNING sitemap: ${route} has no date in public/sitemap.xml; no lastmod written`)
    return date ?? null
  }
  const files = pageSources(route)
  if (!files) {
    console.warn(`WARNING sitemap: no source files mapped for ${route}; add it to PAGE_SOURCES (no lastmod written)`)
    return null
  }
  const date = git(['log', '-1', '--format=%cI', '--', ...files])
  if (!date) {
    console.warn(`WARNING sitemap: no commit found for ${route} (${files.join(', ')}); no lastmod written`)
    return null
  }
  return date
}

function generateSitemap(routes) {
  const urls = routes.map(route => {
    const config = routePriorities[route] || defaultConfig
    const lastmod = lastmodFor(route)
    return `  <url>
    <loc>${SITE_URL}${route}</loc>${lastmod ? `
    <lastmod>${lastmod}</lastmod>` : ''}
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
  // Location x intent landing pages (src/data/locationPages.ts) - keep in sync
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
  // Case studies (src/data/caseStudies.ts) - keep in sync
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
    // with "hydration failed" (#418/#423) - a flash of the marketing site and a page that looked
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

    // dist/index.html is also what the host serves, with status 200, for every URL that has no
    // file of its own: /workspace, /auth, and any mistyped or retired address. Raw, that is the
    // homepage saying "index, follow" with canonical "/" - a soft 404 Google may index under the
    // wrong URL (audit 2026-12-21: /this-does-not-exist, /projects, /blog/not-a-real-post all did).
    // The host cannot be told to answer 404 (it ignores _redirects status codes and _headers), so
    // before anything else runs, a non-root address turns that copy into noindex with no canonical.
    // NotFound's own noindex then takes over once React mounts. Must stay the LAST tag in <head>,
    // after the robots and canonical tags it edits.
    if (url === '/') {
      html = html.replace(
        '</head>',
        `<script>(function(){if(location.pathname.replace(/\\/+$/,'')==='')return;` +
          `document.querySelectorAll('meta[name="robots"],meta[name="googlebot"]').forEach(function(r){r.setAttribute('content','noindex, follow')});` +
          `var c=document.querySelector('link[rel="canonical"]');if(c)c.parentNode.removeChild(c);})()</script>\n</head>`,
      )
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
