import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function createHeroTimeline() {
  const tl = gsap.timeline({ paused: true });

  tl.from(".logo-txt", {
    y: -15,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
  })
    .from(
      ".links",
      {
        y: -15,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power3.out",
      },
      "-=0.4"
    )
    .from(
      ".nav-btn",
      {
        scale: 0.8,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(1.7)",
      },
      "-=0.3"
    )
    .from(
      ".hero-h1",
      {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
      },
      "-=0.2"
    )
    .from(
      ".span-webdev",
      {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.6"
    )
    .from(
      ".chibi-img",
      {
        scale: 0.9,
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "back.out(1.5)",
      },
      "-=0.5"
    );

  return tl;
}

export function initPortfolioScrollAnimations() {
  // Page 2 Title Pin & Sweep
  gsap.to(".left-bg", {
    scaleX: 1,
    scrollTrigger: {
      trigger: ".page-2-title",
      start: "top top",
      end: "+=100%",
      pin: true,
      scrub: true,
    },
  });

  // Page 2 About Me Content
  const page2Timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".page-2",
      start: "top 70%",
      end: "bottom 85%",
      scrub: true,
    },
  });

  page2Timeline
    .from(".img-page2", {
      scale: 1.12,
      opacity: 0,
      force3D: true,
    })
    .from(
      ".text-content p",
      {
        y: 35,
        opacity: 0,
        stagger: 0.2,
        force3D: true,
      },
      "-=0.4"
    );

  gsap.from("#style-upper-about", {
    y: 30,
    opacity: 0,
    scale: 0.95,
    force3D: true,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".p2-upper-txt",
      start: "top 85%",
      end: "top 55%",
      scrub: true,
    },
  });

  // Page 3 Title Pin & Sweep
  const page3TlTitle = gsap.timeline({
    scrollTrigger: {
      trigger: ".page-3-title",
      start: "top top",
      end: "+=100%",
      pin: true,
      scrub: true,
    },
  });

  page3TlTitle
    .to(".right-bg", {
      scaleX: 1,
      ease: "none",
    })
    .to(
      ".skillDiv h1",
      {
        color: "black",
        ease: "none",
      },
      0
    );

  // Page 3 Skills Content
  const page3Tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".page-3",
      start: "top 75%",
      end: "bottom 20%",
      toggleActions: "play none none reverse",
    },
  });

  page3Tl
    .from(".header-txt h1", {
      y: 50,
      opacity: 0,
      duration: 1.2,
      ease: "power2.inOut",
    })
    .from(
      ".devicons i, .devicons img",
      {
        y: 30,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
      },
      "-=1.0"
    )
    .from(
      ".p3-mid-txt h1",
      {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.3"
    )
    .from(
      ".skill-box",
      {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
      },
      "-=0.4"
    );

  // Page 4 Title Pin & Sweep
  const page4TlTitle = gsap.timeline({
    scrollTrigger: {
      trigger: ".page-4-title",
      start: "top top",
      end: "+=100%",
      pin: true,
      scrub: true,
    },
  });

  page4TlTitle
    .to(".right-bg-p4", {
      scaleX: 1,
      ease: "none",
    })
    .to(
      ".projectDiv h1",
      {
        color: "#0A192F",
        ease: "none",
      },
      0
    );

  // Page 4 Project Cards Stacking & Scrub
  const projectCards = gsap.utils.toArray(".pro-1");
  projectCards.forEach((card) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 90%",
        end: "top 40%",
        scrub: true,
      },
      y: 80,
      opacity: 0,
      scale: 0.96,
      force3D: true,
      ease: "power2.out",
    });
  });

  // Page 5 Title Pin & Sweep
  const page5TlTitle = gsap.timeline({
    scrollTrigger: {
      trigger: ".page-5-title",
      start: "top top",
      end: "+=100%",
      pin: true,
      scrub: true,
    },
  });

  page5TlTitle
    .to(".right-bg-p5", {
      scaleX: 1,
      ease: "none",
    })
    .to(
      ".socialDiv h1",
      {
        color: "#0A192F",
        ease: "none",
      },
      0
    );

  // Page 5 Contact Elements Timeline
  const page5Tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".page-5",
      start: "top 75%",
      end: "+=45%",
      scrub: true,
    },
  });

  page5Tl
    .fromTo(
      ".contact-main-heading",
      {
        y: 40,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      }
    )
    .fromTo(
      ".contact-item",
      {
        y: 30,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
      },
      "-=0.4"
    )
    .fromTo(
      ".social-icon-box",
      { scale: 0.5, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: "back.out(1.7)",
      },
      "-=0.3"
    )
    .fromTo(
      ".resume-btn",
      {
        y: 20,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: "power3.out",
      },
      "-=0.3"
    )
    .fromTo(
      ".work-together-txt",
      {
        x: 40,
        opacity: 0,
      },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.6"
    );

  // Footer Scrub Animation
  const footerTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".footer",
      start: "top 85%",
      end: "bottom bottom",
      scrub: true,
    },
  });

  footerTl
    .fromTo(
      ".last-upper-txt h1",
      {
        y: 150,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        ease: "power2.out",
      }
    )
    .fromTo(
      ".last-lower-txt h1",
      {
        y: 100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        ease: "power2.out",
      },
      "-=0.3"
    );
}
