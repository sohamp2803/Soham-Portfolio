import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const BARS = Array.from({ length: 10 }, (_, idx) => idx);

export default function Preloader({ onComplete }) {
  const counterRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const counterElement = counterRef.current;
    const overlayElement = overlayRef.current;
    if (!counterElement || !overlayElement) return undefined;

    let currentValue = 0;
    let timeoutId = null;
    let cancelled = false;

    const ctx = gsap.context(() => {
      function updateCounter() {
        if (cancelled) return;

        if (currentValue === 100) {
          gsap.to(counterElement, {
            opacity: 0,
            duration: 0.3,
            onComplete: () => {
              counterElement.style.display = "none";
            },
          });

          gsap.to(overlayElement.querySelectorAll(".bar"), {
            height: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power4.inOut",
            onComplete: () => {
              overlayElement.style.display = "none";
            },
          });

          gsap.to(".page-1", {
            opacity: 1,
            duration: 0.5,
            delay: 0.4,
            onComplete: () => {
              if (onComplete) onComplete();
            },
          });

          return;
        }

        currentValue += Math.floor(Math.random() * 10) + 1;
        if (currentValue > 100) {
          currentValue = 100;
        }

        counterElement.textContent = `${currentValue}%`;
        const delay = Math.floor(Math.random() * 200) + 50;
        timeoutId = window.setTimeout(updateCounter, delay);
      }

      updateCounter();
    });

    return () => {
      cancelled = true;
      if (timeoutId) window.clearTimeout(timeoutId);
      ctx.revert();
    };
  }, [onComplete]);

  return (
    <>
      <h1 ref={counterRef} className="counter">
        0
      </h1>
      <div ref={overlayRef} className="overlay" aria-hidden="true">
        {BARS.map((barIndex) => (
          <div key={barIndex} className="bar" />
        ))}
      </div>
    </>
  );
}
