import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Cursor from "../components/Cursor";
import MobileMenu from "../components/MobileMenu";
import Preloader from "../components/Preloader";
import Footer from "../components/Footer";
import HeroSection from "../sections/HeroSection";
import MarqueeSection from "../sections/MarqueeSection";
import AboutSection from "../sections/AboutSection";
import SkillsSection from "../sections/SkillsSection";
import ProjectsSection from "../sections/ProjectsSection";
import ContactSection from "../sections/ContactSection";
import { useLenis } from "../hooks/useLenis";
import { usePortfolio } from "../context/PortfolioContext";
import {
  createHeroTimeline,
  initPortfolioScrollAnimations,
} from "../animations/gsapAnimations";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function PortfolioPage() {
  const { portfolio, loading } = usePortfolio();
  const appRef = useRef(null);
  const heroTlRef = useRef(null);
  const preloaderDoneRef = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollToTarget } = useLenis();

  // Re-bind GSAP animations whenever dynamic CMS lists change
  const dynamicSignature = useMemo(() => {
    const techCount = portfolio.skills?.techIcons?.length || 0;
    const catCount = portfolio.skills?.categories?.length || 0;
    const projectOrder = (portfolio.projects?.items || [])
      .map((p, i) => p.id || i)
      .join(",");
    const contactCount = portfolio.contact?.items?.length || 0;
    const socialCount = portfolio.contact?.socialLinks?.length || 0;
    const aboutParaCount = portfolio.about?.paragraphs?.length || 0;
    const marqueeCount = portfolio.marquee?.items?.length || 0;
    return [
      loading ? "loading" : "ready",
      techCount,
      catCount,
      projectOrder,
      contactCount,
      socialCount,
      aboutParaCount,
      marqueeCount,
    ].join("-");
  }, [portfolio, loading]);

  useEffect(() => {
    const handleBeforeUnload = () => {
      window.scrollTo(0, 0);
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  // Hero entrance timeline — runs once
  useGSAP(
    () => {
      heroTlRef.current = createHeroTimeline();
      if (preloaderDoneRef.current) {
        gsap.set(".page-1", { opacity: 1 });
        heroTlRef.current.progress(1);
      }
    },
    { scope: appRef }
  );

  // ScrollTrigger & section animations — re-binds cleanly when dynamic content finishes loading or changes
  useGSAP(
    () => {
      if (loading) return;
      initPortfolioScrollAnimations();
      ScrollTrigger.refresh();
    },
    { scope: appRef, dependencies: [dynamicSignature], revertOnUpdate: true }
  );

  const handlePreloaderComplete = useCallback(() => {
    preloaderDoneRef.current = true;
    if (heroTlRef.current) {
      heroTlRef.current.play();
    }
  }, []);

  return (
    <div id="app" ref={appRef}>
      <Cursor />
      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={scrollToTarget}
      />
      <Preloader onComplete={handlePreloaderComplete} />

      <HeroSection
        onOpenMenu={() => setMenuOpen(true)}
        onNavigate={scrollToTarget}
      />
      <MarqueeSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
