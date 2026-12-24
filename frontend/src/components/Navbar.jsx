import { useRef } from "react";
import { gsap } from "gsap";
import { usePortfolio } from "../context/PortfolioContext";
import { expandCursor, resetCursor } from "../animations/cursorHelpers";

export default function Navbar({ onOpenMenu, onNavigate }) {
  const { portfolio } = usePortfolio();
  const { branding } = portfolio;
  const btnRef = useRef(null);

  const handleBtnEnter = () => {
    if (!btnRef.current) return;
    gsap.to(btnRef.current, {
      scale: 1.09,
      duration: 0.4,
      ease: "back.out(2)",
      backgroundColor: portfolio.theme?.accentBlue || "blue",
      color: "white",
    });
  };

  const handleBtnLeave = () => {
    if (!btnRef.current) return;
    gsap.to(btnRef.current, {
      scale: 1,
      duration: 0.3,
      ease: "power3.in",
      backgroundColor: "white",
      color: "black",
    });
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    onNavigate(href);
  };

  const logoLetters = (branding.logoText || "SOHAM PARMAR").split("");

  return (
    <div
      className="nav"
      onMouseEnter={() => expandCursor(2)}
      onMouseLeave={resetCursor}
    >
      <div className="logo">
        <h1 className="logo-txt">
          {logoLetters.map((char, idx) =>
            char === " " ? " " : <span key={idx}>{char}</span>
          )}
        </h1>
      </div>

      <div className="links">
        {(branding.navLinks || []).map((link, idx) => (
          <a
            key={`${link.href}-${idx}`}
            className="nav-links"
            href={link.href}
            onClick={(e) => handleLinkClick(e, link.href)}
          >
            <span>{link.label}</span>
            <div className="underline" />
          </a>
        ))}
      </div>

      <button
        ref={btnRef}
        type="button"
        className="nav-btn"
        onMouseEnter={handleBtnEnter}
        onMouseLeave={handleBtnLeave}
        onClick={() => onNavigate("#p5")}
      >
        <span className="material-symbols-outlined"> arrow_outward </span>
        {branding.ctaText || "Get in Touch"}
      </button>

      <div className="menu" onClick={onOpenMenu}>
        <span className="material-symbols-outlined"> dehaze </span>
      </div>
    </div>
  );
}
