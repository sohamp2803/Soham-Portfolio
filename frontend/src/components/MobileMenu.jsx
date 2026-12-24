import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { usePortfolio } from "../context/PortfolioContext";

export default function MobileMenu({ isOpen, onClose, onNavigate }) {
  const { portfolio } = usePortfolio();
  const mobileLinks = portfolio.branding?.mobileLinks || [];
  const menuBoxRef = useRef(null);
  const closeBtnRef = useRef(null);
  const tlRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.to(menuBoxRef.current, {
        right: 0,
        duration: 0.6,
        ease: "power3.out",
      })
        .from(
          menuBoxRef.current.querySelectorAll("h3"),
          {
            x: 100,
            opacity: 0,
            stagger: 0.15,
            duration: 0.4,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          closeBtnRef.current,
          {
            opacity: 0,
            scale: 0.5,
            duration: 0.3,
            ease: "back.out(1.7)",
          },
          "-=0.2"
        );
      tlRef.current = tl;
    }, menuBoxRef);

    return () => {
      tlRef.current = null;
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (!tlRef.current) return;
    if (isOpen) {
      tlRef.current.play();
    } else {
      tlRef.current.reverse();
    }
  }, [isOpen]);

  const handleLinkClick = (target) => {
    onClose();
    onNavigate(target);
  };

  return (
    <div ref={menuBoxRef} className="menu-box">
      {mobileLinks.map((item, idx) => (
        <h3
          key={item.id || idx}
          id={item.id}
          onClick={() => handleLinkClick(item.target)}
        >
          {item.label}
        </h3>
      ))}
      <div ref={closeBtnRef} className="close-btn" onClick={onClose}>
        <span className="material-symbols-outlined"> close </span>
      </div>
    </div>
  );
}
