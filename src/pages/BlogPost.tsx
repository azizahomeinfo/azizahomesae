import { Helmet } from "react-helmet-async";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, Clock, MessageCircle } from "lucide-react";
import Navigation from "@/components/Navigation";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import StructuredData from "@/components/StructuredData";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BLOG_POSTS, getBlogPost, type BlogArticle } from "@/data/blogPosts";
import { highPriorityImgProps, trackWhatsAppClick, whatsappUrl } from "@/lib/whatsapp";

const toIsoDate = (date: string) => {
  const d = new Date(`${date} 00:00:00 UTC`);
  return isNaN(d.getTime()) ? date : d.toISOString().slice(0, 10);
};

const generateBlogStructuredData = (article: BlogArticle) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: article.title,
  image: article.ogImage,
  datePublished: toIsoDate(article.date),
  dateModified: toIsoDate(article.updated ?? article.date),
  author: {
    "@type": "Organization",
    name: "Aziza Home",
    url: "https://www.azizahomes.com",
  },
  publisher: {
    "@type": "Organization",
    name: "Aziza Home",
    logo: {
      "@type": "ImageObject",
      url: "https://www.azizahomes.com/aziza-logo.png",
    },
  },
  description: article.description,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `https://www.azizahomes.com/blog/${article.slug}`,
  },
});

const BlogPost = () => {
  const { slug } = useParams();
  const article = getBlogPost(slug);

  if (!article) {
    return (
      <div className="min-h-[100svh] bg-background flex flex-col">
        <Helmet>
          <title>Article Not Found | Aziza Home</title>
          <meta name="robots" content="noindex, follow" />
        </Helmet>
        <Navigation />
        <main id="main-content" className="pt-[72px] flex-1 flex items-center justify-center py-24 px-5">
          <div className="max-w-lg text-center space-y-6">
            <h1 className="text-4xl font-heading font-semibold text-foreground">
              Article not found
            </h1>
            <p className="text-base text-muted-foreground">
              The guide you requested is unavailable. Browse our latest Dubai furnishing guides and 2026 pricing breakdowns below.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 min-h-[44px] text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                Back to Journal
              </Link>
              <Link
                to="/packages"
                className="inline-flex items-center gap-2 border border-foreground/25 text-foreground px-6 py-3 min-h-[44px] text-sm font-medium hover:border-foreground transition-colors"
              >
                View Packages
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const waHref = whatsappUrl(article.whatsappMessage);
  const articleFaqs = article.sections.flatMap((s) => s.faqs ?? []);
  const faqSchema =
    articleFaqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: articleFaqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  const relatedArticles = article.relatedSlugs
    .map((s) => BLOG_POSTS.find((p) => p.slug === s))
    .filter((p): p is BlogArticle => Boolean(p));

  return (
    <div className="min-h-[100svh] bg-background">
      <Helmet>
        <title>{`${article.title} | Aziza Home`}</title>
        <meta name="description" content={article.description} />
        <meta
          name="keywords"
          content={`${article.category}, Dubai interior design, apartment furnishing Dubai, property investment Dubai, Aziza Home`}
        />
        <link rel="canonical" href={`https://www.azizahomes.com/blog/${article.slug}`} />
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta name="googlebot" content="index, follow" />

        <meta property="og:type" content="article" />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.description} />
        <meta property="og:url" content={`https://www.azizahomes.com/blog/${article.slug}`} />
        <meta property="og:image" content={article.ogImage} />
        <meta property="og:site_name" content="Aziza Home" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={article.description} />
        <meta name="twitter:image" content={article.ogImage} />

        <script type="application/ld+json">
          {JSON.stringify(generateBlogStructuredData(article))}
        </script>
        {faqSchema && (
          <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        )}
      </Helmet>
      <StructuredData />
      <Navigation />

      <main id="main-content" className="pt-[72px]">
        <article>
          {/* Editorial Monograph Header */}
          <header className="py-10 md:py-16 border-b border-foreground/10">
            <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
              <BreadcrumbNav
                items={[
                  { label: "Journal", href: "/blog" },
                  { label: article.shortTitle },
                ]}
              />

              <div className="max-w-4xl space-y-5 pt-2">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="font-medium text-primary">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {article.date}
                  </span>
                  {article.updated && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Updated {article.updated}</span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-heading font-semibold text-foreground leading-[1.02] tracking-[-0.025em]">
                  {article.title}
                </h1>

                <p className="text-base sm:text-lg md:text-xl text-foreground/85 leading-relaxed max-w-[62ch]">
                  {article.excerpt}
                </p>

                {article.leadNote && (
                  <p className="text-sm text-muted-foreground">{article.leadNote}</p>
                )}
              </div>

              <figure className="mt-10 bg-secondary">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  width={article.imageWidth}
                  height={article.imageHeight}
                  {...highPriorityImgProps}
                  decoding="async"
                  className="w-full h-[260px] sm:h-[420px] lg:h-[520px] object-cover"
                />
                <figcaption className="px-5 py-3 text-sm text-muted-foreground border-t border-foreground/10">
                  {article.imageCaption}
                </figcaption>
              </figure>
            </div>
          </header>

          {/* Reading Body + Sticky Table of Contents Rail */}
          <div className="py-12 md:py-20">
            <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Sticky Navigation & Studio Note */}
              <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-8 order-2 lg:order-1">
                <nav aria-label="On this page" className="border-t border-foreground/15 pt-4">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground mb-3">
                    Contents
                  </p>
                  <ul className="space-y-2.5 text-sm">
                    {article.sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="text-foreground/80 hover:text-primary transition-colors block leading-snug"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="bg-secondary p-5 space-y-4">
                  <p className="font-heading text-xl font-semibold text-foreground leading-snug">
                    Need exact numbers for your unit?
                  </p>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    Send your tower name and layout for a fixed-scope package guide (Studio to 3BR, AED 26,000-115,000).
                  </p>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick(
                        `blog_${article.slug}_rail`,
                        "Ask on WhatsApp",
                        `/blog/${article.slug}`
                      )
                    }
                    className="inline-flex w-full items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-3 min-h-[44px] text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Ask on WhatsApp
                  </a>
                </div>
              </aside>

              {/* Main Reading Column (64ch editorial rhythm) */}
              <div className="lg:col-span-8 lg:col-start-5 space-y-14 order-1 lg:order-2 max-w-[68ch]">
                {article.sections.map((section) => (
                  <section key={section.id} id={section.id} className="scroll-mt-24 space-y-5">
                    <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-foreground leading-[1.12] tracking-[-0.015em]">
                      {section.heading}
                    </h2>

                    {section.disclosure && (
                      <p className="text-sm text-muted-foreground bg-secondary px-5 py-4 border-s-2 border-primary leading-relaxed">
                        {section.disclosure}
                      </p>
                    )}

                    {section.paragraphs?.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-base md:text-[1.0625rem] text-foreground/90 leading-[1.72]"
                      >
                        {paragraph}
                      </p>
                    ))}

                    {section.bullets && (
                      <ul className="space-y-3.5 pt-1">
                        {section.bullets.map((item, idx) => (
                          <li
                            key={idx}
                            className="border-t border-foreground/10 pt-3.5 text-base text-foreground/85 leading-[1.65]"
                          >
                            {item.label && (
                              <strong className="font-semibold text-foreground">
                                {item.label}:{" "}
                              </strong>
                            )}
                            {item.text}
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.table && (
                      <div className="pt-2">
                        <div
                          className="overflow-x-auto bg-secondary p-5 sm:p-6"
                          tabIndex={0}
                          role="region"
                          aria-label={section.table.caption}
                        >
                          <table className="w-full min-w-[460px] border-collapse text-sm sm:text-base">
                            <caption className="text-start text-sm font-medium text-muted-foreground pb-3">
                              {section.table.caption}
                            </caption>
                            <thead>
                              <tr className="border-b-2 border-foreground/20">
                                {section.table.headers.map((header, i) => (
                                  <th
                                    key={header}
                                    scope="col"
                                    className={`py-3 font-semibold text-foreground ${
                                      i === 0 ? "text-start pe-4" : "text-end px-3"
                                    }`}
                                  >
                                    {header}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {section.table.rows.map((row) => (
                                <tr key={row[0]} className="border-b border-foreground/10">
                                  {row.map((cell, i) => (
                                    <td
                                      key={i}
                                      className={`py-3.5 tabular-nums lining-nums ${
                                        i === 0
                                          ? "text-start pe-4 font-medium text-foreground"
                                          : "text-end px-3 text-foreground/85"
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        {section.table.footnote && (
                          <p className="text-sm text-muted-foreground mt-3">
                            {section.table.footnote}
                          </p>
                        )}
                      </div>
                    )}

                    {section.benchmarks && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                        {section.benchmarks.map((bench) => (
                          <div
                            key={bench.title}
                            className="bg-secondary p-6 space-y-4 border-t-2 border-primary"
                          >
                            <div>
                              <h3 className="text-xl font-heading font-semibold text-foreground">
                                {bench.title}
                              </h3>
                              <p className="text-sm text-muted-foreground">{bench.subtitle}</p>
                            </div>
                            <dl className="space-y-3 text-sm border-t border-foreground/10 pt-3">
                              <div className="space-y-0.5">
                                <dt className="text-muted-foreground">{bench.beforeLabel}</dt>
                                <dd className="text-base font-medium text-foreground tabular-nums lining-nums">
                                  {bench.beforeValue}
                                </dd>
                              </div>
                              <div className="space-y-0.5">
                                <dt className="text-muted-foreground">{bench.afterLabel}</dt>
                                <dd className="text-base font-semibold text-primary tabular-nums lining-nums">
                                  {bench.afterValue}
                                </dd>
                              </div>
                            </dl>
                            <p className="text-sm text-foreground/80 border-t border-foreground/10 pt-3">
                              {bench.note}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {section.faqs && (
                      <Accordion type="single" collapsible className="border-t border-foreground/15">
                        {section.faqs.map((faq, idx) => (
                          <AccordionItem
                            key={faq.q}
                            value={`faq-${idx}`}
                            className="border-b border-foreground/15"
                          >
                            <AccordionTrigger className="text-start text-base sm:text-lg font-medium text-foreground hover:no-underline py-5">
                              {faq.q}
                            </AccordionTrigger>
                            <AccordionContent className="text-base text-foreground/80 leading-relaxed pb-5">
                              {faq.a}
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    )}

                    {section.calloutLink && (
                      <p className="text-base text-foreground/85 bg-secondary/70 px-5 py-4">
                        {section.calloutLink.prefix}
                        <Link
                          to={section.calloutLink.href}
                          className="font-medium text-primary underline underline-offset-4 hover:text-foreground transition-colors"
                        >
                          {section.calloutLink.linkLabel}
                        </Link>
                        {section.calloutLink.suffix ?? ""}
                      </p>
                    )}
                  </section>
                ))}

                {/* Studio Consultation CTA Block */}
                <section className="bg-secondary p-7 sm:p-9 space-y-5 border-t-2 border-primary">
                  <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-foreground">
                    Get a fixed-scope quote for your Dubai property
                  </h2>
                  <p className="text-base text-foreground/85 leading-relaxed">
                    Share your building name, unit layout and target handover date. Our Dubai studio will recommend the right tier and send the full package breakdown.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWhatsAppClick(
                          `blog_${article.slug}_bottom`,
                          "Request consultation on WhatsApp",
                          `/blog/${article.slug}`
                        )
                      }
                      className="inline-flex items-center gap-2.5 bg-primary text-primary-foreground px-6 py-3.5 min-h-[44px] text-sm font-medium hover:bg-primary/90 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Request consultation on WhatsApp
                    </a>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 border border-foreground/25 text-foreground px-6 py-3.5 min-h-[44px] text-sm font-medium hover:border-foreground transition-colors"
                    >
                      Send inquiry form
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                  </div>
                </section>

                {/* Related Guides (Dubai Areas & Core Pages) */}
                <section className="space-y-4 pt-4 border-t border-foreground/15">
                  <h2 className="text-2xl font-heading font-semibold text-foreground">
                    Related Dubai guides
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {article.relatedGuides.map((guide) => (
                      <Link
                        key={guide.href}
                        to={guide.href}
                        className="group bg-secondary/70 hover:bg-secondary p-5 flex flex-col justify-between gap-3 transition-colors"
                      >
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">{guide.meta}</p>
                          <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                            {guide.label}
                          </p>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </section>

                {/* Curated Related Articles */}
                <section className="space-y-5 pt-4 border-t border-foreground/15">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-2xl font-heading font-semibold text-foreground">
                      Continue reading
                    </h2>
                    <Link
                      to="/blog"
                      className="inline-flex items-center min-h-[44px] text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                    >
                      All articles
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {relatedArticles.map((related) => (
                      <Link
                        key={related.slug}
                        to={`/blog/${related.slug}`}
                        className="group space-y-3"
                      >
                        <div className="overflow-hidden bg-muted">
                          <img
                            src={related.image}
                            alt={related.imageAlt}
                            width={related.imageWidth}
                            height={related.imageHeight}
                            loading="lazy"
                            decoding="async"
                            className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                        <p className="text-xs text-primary font-medium">{related.category}</p>
                        <h3 className="text-xl font-heading font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
                          {related.title}
                        </h3>
                      </Link>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPost;
