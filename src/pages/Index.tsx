import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/Navigation";
import Hero, { type EstimatorKey } from "@/components/Hero";
import Projects from "@/components/Projects";
import Packages from "@/components/Packages";
import StyleThemesBand from "@/components/StyleThemesBand";
import About from "@/components/About";
import HomeFaq from "@/components/HomeFaq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import { MultilingualSEO } from "@/components/MultilingualSEO";
import type { LayoutKey } from "@/data/brand";

const Index = () => {
  const { t } = useTranslation();
  // Synchronize the hero price ribbon and full packages matrix below (default Studio -> from AED 26,000)
  const [heroLayout, setHeroLayout] = useState<EstimatorKey>("studio");
  const packageLayout: LayoutKey = heroLayout === "villa" ? "3b" : heroLayout;

  return (
    <div className="min-h-[100svh] bg-background">
      <MultilingualSEO
        title={t("pages:home.title")}
        description={t("pages:home.description")}
        keywords={t("pages:home.keywords")}
        path="/"
      />
      <StructuredData />
      <Navigation />
      <main id="main-content">
        <Hero layout={heroLayout} onLayoutChange={setHeroLayout} />
        <Projects />
        <Packages selectedLayout={packageLayout} onLayoutChange={setHeroLayout} />
        <StyleThemesBand />
        <About />
        <HomeFaq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
