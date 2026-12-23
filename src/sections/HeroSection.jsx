import { useRef } from "react";
import { gsap } from "gsap";
import Navbar from "../components/Navbar";
import { usePortfolio } from "../context/PortfolioContext";
import { resolveImage } from "../data/portfolioData";
import { expandCursor, resetCursor } from "../animations/cursorHelpers";

export default function HeroSection({ onOpenMenu, onNavigate }) {
  const { portfolio } = usePortfolio();
  const { hero, theme } = portfolio;
  const heroH1Ref = useRef(null);
  const heroH2Ref = useRef(null);
  const chibiRef = useRef(null);

  const primaryText = theme?.textPrimary || "white";
  const secondaryAccent = theme?.accentSecondary || "blueviolet";

  const handleHeroH1Enter = () => {
    expandCursor(2);
    if (!heroH1Ref.current) return;
    gsap.to(heroH1Ref.current, {
      color: primaryText,
      webkitTextStroke: "0",
    });
  };

  const handleHeroH1Leave = () => {
    resetCursor();
    if (!heroH1Ref.current) return;
    gsap.to(heroH1Ref.current, {
      color: "transparent",
      webkitTextStroke: `2px ${primaryText}`,
    });
  };

  const handleHeroH2Enter = () => {
    if (!heroH2Ref.current) return;
    gsap.to(heroH2Ref.current, {
      color: "transparent",
      webkitTextStroke: `1px ${secondaryAccent}`,
    });
  };

  const handleHeroH2Leave = () => {
    if (!heroH2Ref.current) return;
    gsap.to(heroH2Ref.current, {
      color: secondaryAccent,
      webkitTextStroke: "0",
    });
  };

  const handleChibiEnter = () => {
    if (!chibiRef.current) return;
    gsap.to(chibiRef.current, {
      scale: 1.08,
      duration: 0.4,
      ease: "back.out(1.7)",
    });
  };

  const handleChibiLeave = () => {
    if (!chibiRef.current) return;
    gsap.to(chibiRef.current, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  return (
    <div className="page-1">
      <Navbar onOpenMenu={onOpenMenu} onNavigate={onNavigate} />

      <div className="hero">
        <div className="main-txt">
          <h1
            ref={heroH1Ref}
            className="hero-h1"
            onMouseEnter={handleHeroH1Enter}
            onMouseLeave={handleHeroH1Leave}
          >
            <span id="span-port">{hero.title || "PORTFOLIO"}</span>
          </h1>
          <h2
            ref={heroH2Ref}
            className="hero-h2"
            onMouseEnter={handleHeroH2Enter}
            onMouseLeave={handleHeroH2Leave}
          >
            <span id="span-web" className="span-webdev">
              {hero.subtitleFirst || "Web"}{" "}
            </span>
            <span className="span-webdev">
              {hero.subtitleSecond || "Developer"}
            </span>
          </h2>
        </div>
        <div
          ref={chibiRef}
          className="chibi-img"
          onMouseEnter={handleChibiEnter}
          onMouseLeave={handleChibiLeave}
        >
          <img
            src={resolveImage(hero.chibiImage, "chibi")}
            alt="Main-pic"
          />
        </div>
      </div>
    </div>
  );
}
