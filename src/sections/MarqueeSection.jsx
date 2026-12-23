import { useRef } from "react";
import { gsap } from "gsap";
import { usePortfolio } from "../context/PortfolioContext";

export default function MarqueeSection() {
  const { portfolio } = usePortfolio();
  const items = portfolio.marquee?.items || [];
  const marqueeTextColor = portfolio.theme?.marqueeTextColor || "black";
  const trackRef = useRef(null);

  const handleEnter = () => {
    if (!trackRef.current) return;
    gsap.to(trackRef.current.querySelectorAll("span"), {
      color: marqueeTextColor,
      webkitTextStroke: "0",
      duration: 0.5,
      ease: "back.out(1.7)",
    });
  };

  const handleLeave = () => {
    if (!trackRef.current) return;
    gsap.to(trackRef.current.querySelectorAll("span"), {
      color: "transparent",
      webkitTextStroke: `2px ${marqueeTextColor}`,
      duration: 0.3,
      ease: "power3.in",
    });
  };

  return (
    <div
      className="marquee-section"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div ref={trackRef} className="marquee-track">
        {items.map((item, idx) => (
          <span key={idx}>{item}</span>
        ))}
      </div>
    </div>
  );
}
