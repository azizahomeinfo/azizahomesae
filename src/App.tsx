import { Toaster as Sonner } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route, matchRoutes, useLocation } from "react-router-dom";
import { Component, lazy, Suspense, useEffect, type ComponentType, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { freshChunk, lazyPage, type LazyPage } from "./lazyPage";

/**
 * Every marketing page except the homepage and NotFound is its own chunk, so a visitor downloads the
 * page they opened rather than all twenty: the single bundle was 1.1 MB (~320 KB gzipped) and on a
 * phone it held the hero photo back. The homepage stays in the main bundle because it is the most
 * visited page and should not wait for a second request before it becomes interactive.
 * Pages are preloaded before hydration and before prerender (`preloadPage`), see lazyPage.tsx.
 */
const IntentFurnishing = lazyPage("IntentFurnishing", () => import("./pages/IntentFurnishing")); // two URLs, one chunk
const pageRoutes: { path: string; Page: ComponentType | LazyPage }[] = [
  { path: "/", Page: Index },
  { path: "/auth", Page: lazyPage("Auth", () => import("./pages/Auth")) },
  { path: "/services", Page: lazyPage("Services", () => import("./pages/Services")) },
  { path: "/about", Page: lazyPage("AboutUs", () => import("./pages/AboutUs")) },
  { path: "/contact", Page: lazyPage("ContactPage", () => import("./pages/ContactPage")) },
  { path: "/blog", Page: lazyPage("Blog", () => import("./pages/Blog")) },
  { path: "/blog/:slug", Page: lazyPage("BlogPost", () => import("./pages/BlogPost")) },
  { path: "/portfolio", Page: lazyPage("ProjectGallery", () => import("./pages/ProjectGallery")) },
  { path: "/portfolio/:slug", Page: lazyPage("CaseStudy", () => import("./pages/CaseStudy")) },
  { path: "/packages", Page: lazyPage("PackagesOverview", () => import("./pages/PackagesOverview")) },
  { path: "/product/:handle", Page: lazyPage("ProductDetail", () => import("./pages/ProductDetail")) },
  { path: "/seo-status", Page: lazyPage("SeoStatus", () => import("./pages/SeoStatus")) },
  { path: "/minimalist-apartment-furnishing-dubai", Page: lazyPage("MinimalistApartmentDubai", () => import("./pages/MinimalistApartmentDubai")) },
  { path: "/investors-furnishing-dubai", Page: lazyPage("InvestorsFurnishingDubai", () => import("./pages/InvestorsFurnishingDubai")) },
  { path: "/furnishing/:slug", Page: lazyPage("LocationFurnishing", () => import("./pages/LocationFurnishing")) },
  { path: "/holiday-home-furnishing-dubai", Page: IntentFurnishing },
  { path: "/villa-furnishing-dubai", Page: IntentFurnishing },
  { path: "/turnkey-vs-interior-designer-dubai", Page: lazyPage("TurnkeyVsInteriorDesigner", () => import("./pages/TurnkeyVsInteriorDesigner")) },
];

const isLazy = (p: ComponentType | LazyPage): p is LazyPage => "preload" in p;

/** Load the page for this path before its first render. False only when its chunk could not load. */
export const preloadPage = async (pathname: string): Promise<boolean> => {
  const Page = matchRoutes(pageRoutes, pathname)?.[0]?.route.Page;
  return Page && isLazy(Page) ? Page.preload() : true;
};

/** src/pages/<file>.tsx for this path, for the modulepreload hint (entry-server). Homepage/unknown: none. */
export const pageFileFor = (pathname: string) => {
  const Page = matchRoutes(pageRoutes, pathname)?.[0]?.route.Page;
  return Page && isLazy(Page) ? Page.file : undefined;
};

/** Fetch one page in the background (link hovered or pressed). Never reloads, unlike preloadPage. */
export const prefetchPage = (pathname: string) => {
  const Page = matchRoutes(pageRoutes, pathname)?.[0]?.route.Page;
  if (Page && isLazy(Page)) Page.prefetch();
};

/** Once the visible page is done, fetch the other pages quietly so the next click is instant. */
export const prefetchPages = () => {
  for (const { path, Page } of pageRoutes) {
    if (path === "/product/:handle" || path === "/seo-status" || path === "/auth") continue;
    if (isLazy(Page)) Page.prefetch();
  }
};

/**
 * A page chunk that still fails after freshChunk's one reload (offline, broken deploy) would
 * otherwise unmount the whole app to a white screen. Say so instead; the URL is already the new one.
 */
class PageLoadError extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-center">
        <p>Something went wrong loading this page. Please check your connection and try again.</p>
        <button className="underline" onClick={() => window.location.reload()}>Try again</button>
      </div>
    );
  }
}

const Workspace = lazy(() => freshChunk(() => import("./workspace/WorkspaceApp")));

const queryClient = new QueryClient();

/** Keeps RTL scoped strictly to translated homepage (/); never leaks dir="rtl" into English inner pages, /auth or /workspace. */
const RouteDirectionGuard = () => {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();

  useEffect(() => {
    if (typeof document === "undefined") return;
    const isWorkspaceOrAuth = pathname.startsWith("/workspace") || pathname.startsWith("/auth");
    const isHome = pathname === "/" || pathname === "";
    if (isWorkspaceOrAuth) {
      document.documentElement.dir = "ltr";
      document.documentElement.lang = "en";
    } else if (isHome) {
      const lang = i18n.language || "en";
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = lang;
    } else {
      // Non-home editorial pages are authored in English; keep LTR so punctuation, tables and prose never flip backwards
      document.documentElement.dir = "ltr";
      document.documentElement.lang = "en";
    }
  }, [pathname, i18n.language]);

  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <RouteDirectionGuard />
    <Sonner />
    <PageLoadError>
    <Suspense fallback={null}>
      <Routes>
        {pageRoutes.map(({ path, Page }) => (
          <Route key={path} path={path} element={<Page />} />
        ))}
        <Route path="/workspace/*" element={
          <div className="az-workspace-tokens">
            <Suspense fallback={null}><Workspace /></Suspense>
          </div>
        } />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
    </PageLoadError>
  </QueryClientProvider>
);

export default App;
