import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import Navigation from "@/components/Navigation";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import StructuredData from "@/components/StructuredData";
import Footer from "@/components/Footer";
import { MultilingualSEO } from "@/components/MultilingualSEO";
import { BLOG_POSTS, type BlogCategory } from "@/data/blogPosts";
import { highPriorityImgProps } from "@/lib/whatsapp";

const CATEGORIES: Array<"All" | BlogCategory> = [
  "All",
  "Investment Guide",
  "Home Furnishing",
  "Interior Design",
];

const Blog = () => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<"All" | BlogCategory>("All");

  const featuredPost = BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0];
  const filteredPosts =
    activeCategory === "All"
      ? BLOG_POSTS.filter((p) => p.slug !== featuredPost.slug)
      : BLOG_POSTS.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-[100svh] bg-background">
      <MultilingualSEO
        title={t("pages:blog.title")}
        description={t("pages:blog.description")}
        keywords={t("pages:blog.keywords")}
        path="/blog"
        image="https://www.azizahomes.com/blog-top-agencies.jpg"
      />
      <StructuredData />

      <Navigation />

      <main id="main-content" className="pt-[72px]">
        {/* Architectural Masthead */}
        <section className="py-10 md:py-16 border-b border-foreground/10">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
            <BreadcrumbNav items={[{ label: "Journal" }]} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-2">
              <div className="lg:col-span-7 space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-heading font-semibold text-foreground leading-[0.98] tracking-[-0.025em]">
                  Dubai Furnishing Journal
                </h1>
                <p className="text-base md:text-lg text-foreground/85 leading-relaxed max-w-[54ch]">
                  Practical guides on apartment furnishing costs, rental yield benchmarks, tower logistics and Japandi interiors across Dubai.
                </p>
              </div>

              <div className="lg:col-span-5 lg:justify-self-end">
                <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by topic">
                  {CATEGORIES.map((category) => {
                    const active = activeCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setActiveCategory(category)}
                        aria-pressed={active}
                        className={`px-4 py-2 min-h-[44px] text-sm font-medium transition-colors border ${
                          active
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-transparent text-foreground border-foreground/20 hover:border-foreground"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Guide (shown in All view) */}
        {activeCategory === "All" && (
          <section className="py-14 md:py-20 bg-secondary/50 border-b border-foreground/10">
            <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
              <Link
                to={`/blog/${featuredPost.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className="lg:col-span-7 overflow-hidden bg-muted">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.imageAlt}
                    width={featuredPost.imageWidth}
                    height={featuredPost.imageHeight}
                    {...highPriorityImgProps}
                    decoding="async"
                    className="w-full h-[280px] sm:h-[400px] lg:h-[460px] object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                    <span className="font-medium text-primary">{featuredPost.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {featuredPost.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {featuredPost.readTime}
                    </span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground leading-[1.08] tracking-[-0.02em] group-hover:text-primary transition-colors">
                    {featuredPost.title}
                  </h2>

                  <p className="text-base text-foreground/85 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>

                  <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline underline-offset-4 group-hover:text-primary transition-colors pt-1">
                    Read the 2026 guide
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </div>
          </section>
        )}

        {/* Editorial Grid */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
              {filteredPosts.map((article) => (
                <article key={article.slug} className="group flex flex-col">
                  <Link to={`/blog/${article.slug}`} className="flex flex-col flex-1">
                    <div className="overflow-hidden bg-muted mb-5">
                      <img
                        src={article.image}
                        alt={article.imageAlt}
                        width={article.imageWidth}
                        height={article.imageHeight}
                        loading="lazy"
                        decoding="async"
                        className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-muted-foreground mb-3">
                      <span className="font-medium text-primary">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h2 className="text-2xl font-heading font-semibold text-foreground leading-[1.15] mb-3 group-hover:text-primary transition-colors">
                      {article.title}
                    </h2>

                    <p className="text-sm sm:text-base text-foreground/80 leading-relaxed mb-5 flex-1">
                      {article.excerpt}
                    </p>

                    <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline underline-offset-4 group-hover:text-primary transition-colors">
                      Read article
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Internal Link Architecture Strip */}
        <section className="py-14 md:py-16 bg-secondary border-t border-foreground/10">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-2">
                <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-foreground">
                  Explore studio guides & pricing
                </h2>
                <p className="text-sm sm:text-base text-foreground/80">
                  Compare fixed-scope packages, delivered apartments and Dubai area guides directly.
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { label: "Furnishing Packages (AED 26,000+)", href: "/packages" },
                  { label: "Turnkey vs Interior Designer (2026)", href: "/turnkey-vs-interior-designer-dubai" },
                  { label: "Investor Furnishing Solutions", href: "/investors-furnishing-dubai" },
                  { label: "Palace, Emaar Beachfront Case Study", href: "/portfolio/palace-emaar-beachfront" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="flex items-center justify-between gap-3 bg-background px-5 py-4 text-sm font-medium text-foreground hover:text-primary transition-colors border border-foreground/10"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
