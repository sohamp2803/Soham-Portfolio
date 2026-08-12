import "./style.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let cursor = document.querySelector(".cursor");
let nav = document.querySelector(".nav");
let btn = document.querySelector(".nav-btn");
let heroH1 = document.querySelector(".hero-h1");
let chibi = document.querySelector(".chibi-img");
let heroH2 = document.querySelector(".hero-h2");
let logoText = document.querySelectorAll(".logo-txt");
let navLinks = document.querySelector(".links");

let marquee = document.querySelector(".marquee-section");

window.addEventListener("beforeunload", function () {
  window.scrollTo(0, 0);
});

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);

//------------------------------------------------------------
// 1. GSAP Timeline Animation
//------------------------------------------------------------
let tl = gsap.timeline({ paused: true });

tl.from(logoText, {
  y: -15,
  opacity: 0,
  duration: 0.8,
  ease: "power3.out",
})

  .from(
    navLinks,
    {
      y: -15,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: "power3.out",
    },
    "-=0.4",
  )

  .from(
    btn,
    {
      scale: 0.8,
      opacity: 0,
      duration: 0.6,
      ease: "back.out(1.7)",
    },
    "-=0.3",
  )

  .from(
    heroH1,
    {
      y: 30,
      opacity: 0,
      duration: 1,
      ease: "power4.out",
    },
    "-=0.2",
  )

  .from(
    ".span-webdev",
    {
      y: 20,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    },
    "-=0.6",
  )

  .from(
    chibi,
    {
      scale: 0.9,
      y: 20,
      opacity: 0,
      duration: 1,
      ease: "back.out(1.5)",
    },
    "-=0.5",
  );

//------------------------------------------------------------
// 2. Preloader Counter Logic
//------------------------------------------------------------
function startLoader() {
  let counterElement = document.querySelector(".counter");
  let currentValue = 0;

  function updateCounter() {
    if (currentValue === 100) {
      gsap.to(counterElement, {
        opacity: 0,
        duration: 0.3,
        onComplete: function () {
          counterElement.style.display = "none";
        },
      });

      gsap.to(".bar", {
        height: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power4.inOut",
        onComplete: function () {
          document.querySelector(".overlay").style.display = "none";
        },
      });

      gsap.to(".page-1", {
        opacity: 1,
        duration: 0.5,
        delay: 0.4,
        onComplete: function () {
          tl.play();
        },
      });

      return;
    }

    currentValue += Math.floor(Math.random() * 10) + 1;

    if (currentValue > 100) {
      currentValue = 100;
    }

    counterElement.textContent = currentValue + "%";

    let delay = Math.floor(Math.random() * 200) + 50;
    setTimeout(updateCounter, delay);
  }

  updateCounter();
}

startLoader();

//------------------------------------------------------------
// 3. Custom Cursor Follower
//------------------------------------------------------------
document.addEventListener("mousemove", function (e) {
  gsap.to(cursor, {
    x: e.x,
    y: e.y,
    duration: 0.5,
    ease: "power3.out",
  });
});

//------------------------------------------------------------
// 4. Navigation Hover Effects
//------------------------------------------------------------
nav.addEventListener("mouseenter", function () {
  gsap.to(cursor, {
    scale: 2,
    background:
      "linear-gradient(135deg, #FAFAFA 0%, #C7EEFF 33%, #0077C0 66%, #1D242B 100%)",
    duration: 0.3,
  });
});

nav.addEventListener("mouseleave", function () {
  gsap.to(cursor, {
    scale: 1,
    duration: 0.3,
    background: "white",
  });
});

btn.addEventListener("click", function () {
  document.querySelector("#p5").scrollIntoView({
    behavior: "smooth",
  });
});

//------------------------------------------------------------
// 5. Button Interactive Animation
//------------------------------------------------------------
btn.addEventListener("mouseenter", function () {
  gsap.to(btn, {
    scale: 1.09,
    duration: 0.4,
    ease: "back.out(2)",
    backgroundColor: "blue",
    color: "white",
  });
});

btn.addEventListener("mouseleave", function () {
  gsap.to(btn, {
    scale: 1,
    duration: 0.3,
    ease: "power3.in",
    backgroundColor: "white",
    color: "black",
  });
});

//------------------------------------------------------------
// 6. Hero Heading Hover Effects
//------------------------------------------------------------
heroH1.addEventListener("mouseenter", function () {
  gsap.to(cursor, {
    scale: 2,
    background:
      "linear-gradient(135deg, #FAFAFA 0%, #C7EEFF 33%, #0077C0 66%, #1D242B 100%)",
  });
  gsap.to(heroH1, {
    color: "white",
    webkitTextStroke: "0",
  });
});

heroH1.addEventListener("mouseleave", function () {
  gsap.to(cursor, {
    scale: 1,
    duration: 0.3,
    background: "white",
  });
  gsap.to(heroH1, {
    color: "transparent",
    webkitTextStroke: "2px white",
  });
});

//------------------------------------------------------------
// 7. Chibi Image Animation
//------------------------------------------------------------
chibi.addEventListener("mouseenter", function () {
  gsap.to(chibi, {
    scale: 1.08,
    duration: 0.4,
    ease: "back.out(1.7)",
  });
});

chibi.addEventListener("mouseleave", function () {
  gsap.to(chibi, {
    scale: 1,
    duration: 0.3,
    ease: "power2.out",
  });
});

//------------------------------------------------------------
// 8. Subheading Hover Effects
//------------------------------------------------------------
heroH2.addEventListener("mouseenter", function () {
  gsap.to(heroH2, {
    color: "transparent",
    webkitTextStroke: "1px blueviolet",
  });
});

heroH2.addEventListener("mouseleave", function () {
  gsap.to(heroH2, {
    color: "blueviolet",
    webkitTextStroke: "0",
  });
});

marquee.addEventListener("mouseenter", function () {
  gsap.to(".marquee-track span", {
    color: "black",
    webkitTextStroke: "0",
    duration: 0.5,
    ease: "back.out(1.7)",
  });
});
marquee.addEventListener("mouseleave", function () {
  gsap.to(".marquee-track span", {
    color: "transparent",
    webkitTextStroke: "2px black",
    duration: 0.3,
    ease: "power3.in",
  });
});

//------------------------------------------------------------
// 9. About Me Section
//------------------------------------------------------------
let p2Title = document.querySelector(".page-2-title");
let p2Img = document.querySelector(".img-page2 img");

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

let page2Timeline = gsap.timeline({
  scrollTrigger: {
    trigger: ".page-2",
    start: "top 60%",
    end: "bottom 80%",
    scrub: 2,
  },
});

page2Timeline
  .from(".img-page2", {
    scale: 1.15,
    opacity: 0,
  })
  .from(
    ".text-content p",
    {
      y: 40,
      opacity: 0,
      stagger: 0.3,
    },
    "-=0.5",
  );

gsap.from("#style-upper-about", {
  y: 30,
  opacity: 0,
  filter: "blur(12px)",
  scale: 0.95,
  duration: 1.5,
  ease: "power4.out",
  scrollTrigger: {
    trigger: ".p2-upper-txt",
    start: "top 85%",
    toggleActions: "play none none reverse",
    scrub: true,
  },
});

p2Img.addEventListener("mouseenter", function () {
  gsap.to(cursor, {
    scale: 2,
    background:
      "linear-gradient(135deg, #FAFAFA 0%, #C7EEFF 33%, #0077C0 66%, #1D242B 100%)",
    duration: 0.3,
  });
});

p2Img.addEventListener("mouseleave", function () {
  gsap.to(cursor, {
    scale: 1,
    duration: 0.3,
    background: "white",
  });
});

p2Title.addEventListener("mouseenter", function () {
  gsap.to(cursor, {
    scale: 2,
    background:
      "linear-gradient(135deg, #FAFAFA 0%, #C7EEFF 33%, #0077C0 66%, #1D242B 100%)",
    duration: 0.3,
  });
});

p2Title.addEventListener("mouseleave", function () {
  gsap.to(cursor, {
    scale: 1,
    duration: 0.3,
    background: "white",
  });
});

//------------------------------------------------------------
// 10. Skills & Tech Stack Section Animation
//------------------------------------------------------------
let p3Title = document.querySelector(".page-3-title");
let p3Header = document.querySelector(".header-txt h1");
let devIconsDiv = document.querySelector(".devicons");
let p3Mid = document.querySelector(".p3-mid-txt h1");
let skillBox = document.querySelector(".skills-grid");

let page3TlTitle = gsap.timeline({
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
    0,
  );

let page3Tl = gsap.timeline({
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
    "-=1.0",
  )
  .from(
    ".p3-mid-txt h1",
    {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    },
    "-=0.3",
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
    "-=0.4",
  );

p3Title.addEventListener("mouseenter", function () {
  gsap.to(cursor, {
    scale: 2,
    background:
      "linear-gradient(135deg, #FAFAFA 0%, #C7EEFF 33%, #0077C0 66%, #1D242B 100%)",
    duration: 0.3,
  });
});

p3Title.addEventListener("mouseleave", function () {
  gsap.to(cursor, {
    scale: 1,
    duration: 0.3,
    background: "white",
  });
});

p3Header.addEventListener("mouseenter", function () {
  gsap.to(cursor, {
    scale: 2,
    background:
      "linear-gradient(135deg, #FAFAFA 0%, #C7EEFF 33%, #0077C0 66%, #1D242B 100%)",
    duration: 0.3,
  });
});

p3Header.addEventListener("mouseleave", function () {
  gsap.to(cursor, {
    scale: 1,
    duration: 0.3,
    background: "white",
  });
});

devIconsDiv.addEventListener("mouseenter", function () {
  gsap.to(cursor, {
    scale: 2,
    background:
      "linear-gradient(135deg, #FAFAFA 0%, #C7EEFF 33%, #0077C0 66%, #1D242B 100%)",
    duration: 0.3,
  });
});

devIconsDiv.addEventListener("mouseleave", function () {
  gsap.to(cursor, {
    scale: 1,
    duration: 0.3,
    background: "white",
  });
});

p3Mid.addEventListener("mouseenter", function () {
  gsap.to(cursor, {
    scale: 2,
    background:
      "linear-gradient(135deg, #FAFAFA 0%, #C7EEFF 33%, #0077C0 66%, #1D242B 100%)",
    duration: 0.3,
  });
});

p3Mid.addEventListener("mouseleave", function () {
  gsap.to(cursor, {
    scale: 1,
    duration: 0.3,
    background: "white",
  });
});

skillBox.addEventListener("mouseenter", function () {
  gsap.to(cursor, {
    scale: 2,
    background:
      "linear-gradient(135deg, #FAFAFA 0%, #C7EEFF 33%, #0077C0 66%, #1D242B 100%)",
    duration: 0.3,
  });
});

skillBox.addEventListener("mouseleave", function () {
  gsap.to(cursor, {
    scale: 1,
    duration: 0.3,
    background: "white",
  });
});

//------------------------------------------------------------
// 11. Menu-Box Animation (Mobile Menu)
//------------------------------------------------------------
let menuBox = document.querySelector(".menu-box");
let closeBtn = document.querySelector(".close-btn");
let menu = document.querySelector(".menu");

let menuTl = gsap.timeline({ paused: true });

menuTl
  .to(menuBox, {
    right: 0,
    duration: 0.6,
    ease: "power3.out",
  })
  .from(
    ".menu-box h3",
    {
      x: 100,
      opacity: 0,
      stagger: 0.15,
      duration: 0.4,
      ease: "power3.out",
    },
    "-=0.2",
  )
  .from(
    closeBtn,
    {
      opacity: 0,
      scale: 0.5,
      duration: 0.3,
      ease: "back.out(1.7)",
    },
    "-=0.2",
  );

menu.addEventListener("click", function () {
  menuTl.play();
});

closeBtn.addEventListener("click", function () {
  menuTl.reverse();
});

let mobileAboutme = document.querySelector("#mobile-about");
let mobileSkills = document.querySelector("#mobile-skills");
let mobileProjects = document.querySelector("#mobile-projects");
let mobileContactme = document.querySelector("#mobile-contact");

mobileAboutme.addEventListener("click", function () {
  menuTl.reverse();
  document.querySelector("#p2").scrollIntoView({
    behavior: "smooth",
  });
});

mobileSkills.addEventListener("click", function () {
  menuTl.reverse();
  document.querySelector("#p3").scrollIntoView({
    behavior: "smooth",
  });
});

mobileProjects.addEventListener("click", function () {
  menuTl.reverse();
  document.querySelector("#p4").scrollIntoView({
    behavior: "smooth",
  });
});

mobileContactme.addEventListener("click", function () {
  menuTl.reverse();
  document.querySelector("#p5").scrollIntoView({
    behavior: "smooth",
  });
});

let page4TlTitle = gsap.timeline({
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
    0,
  );

let p4Title = document.querySelector(".page-4-title");

p4Title.addEventListener("mouseenter", function () {
  gsap.to(cursor, {
    scale: 2,
    background:
      "linear-gradient(135deg, #FAFAFA 0%, #C7EEFF 33%, #0077C0 66%, #1D242B 100%)",
    duration: 0.3,
  });
});

p4Title.addEventListener("mouseleave", function () {
  gsap.to(cursor, {
    scale: 1,
    duration: 0.3,
    background: "white",
  });
});

//------------------------------------------------------------
// 12. Page 4 Projects Stacking & Scrubbing Animation
//------------------------------------------------------------
let projectCards = document.querySelectorAll(".pro-1");

projectCards.forEach((card) => {
  let cardImg = card.querySelector(".pro-1-img img");

  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 85%",
      end: "top 30%",
      scrub: 0.5,
      anticipatePin: 1,
      toggleActions: "play none none reverse",
    },
    y: 100,
    opacity: 0,
    scale: 0.95,
    ease: "power2.out",
  });

  card.addEventListener("mouseenter", function () {
    gsap.to(cursor, {
      scale: 2.5,
      background:
        "linear-gradient(135deg, #FAFAFA 0%, #C7EEFF 33%, #0077C0 66%, #1D242B 100%)",
      duration: 0.3,
    });

    gsap.to(card, {
      y: -10,
      boxShadow: "0 25px 50px rgba(0, 0, 0, 0.8)",
      duration: 0.3,
      ease: "power2.out",
    });
  });

  card.addEventListener("mouseleave", function () {
    gsap.to(cursor, {
      scale: 1,
      duration: 0.3,
      background: "white",
    });

    gsap.to(card, {
      y: 0,
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.6)",
      duration: 0.3,
      ease: "power2.in",
    });
  });

  cardImg.addEventListener("mouseenter", function () {
    gsap.to(cardImg, {
      scale: 1.08,
      duration: 0.4,
      ease: "power2.out",
    });
  });

  cardImg.addEventListener("mouseleave", function () {
    gsap.to(cardImg, {
      scale: 1,
      duration: 0.4,
      ease: "power2.out",
    });
  });
});

//------------------------------------------------------------
// Page 5 Title Left-to-Right Animation & Pinning
//------------------------------------------------------------
let page5TlTitle = gsap.timeline({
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
    0,
  );

let p5Title = document.querySelector(".page-5-title");

p5Title.addEventListener("mouseenter", function () {
  gsap.to(cursor, {
    scale: 2,
    background:
      "linear-gradient(135deg, #FAFAFA 0%, #C7EEFF 33%, #0077C0 66%, #1D242B 100%)",
    duration: 0.3,
  });
});

p5Title.addEventListener("mouseleave", function () {
  gsap.to(cursor, {
    scale: 1,
    duration: 0.3,
    background: "white",
  });
});
//------------------------------------------------------------
// Page 5 Content & Contact Elements Timeline Animation
//------------------------------------------------------------
let page5Tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".page-5",
    start: "top 60%",
    end: "+=50%",
    scrub: 1,
    toggleActions: "play none none none",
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
    },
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
    "-=0.4",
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
    "-=0.3",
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
    "-=0.3",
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
    "-=0.6",
  );

//------------------------------------------------------------
// Footer Animation (Fixed & Debug Ready)
//------------------------------------------------------------
let footerTl = gsap.timeline({
  scrollTrigger: {
    trigger: ".footer",
    start: "top top",
    end: "bottom bottom",
    toggleActions: "play none none reverse",
    // markers: true,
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
      duration: 1.2,
      ease: "power4.out",
    },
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
      duration: 1.2,
      ease: "power4.out",
    },
    "-=0.8",
  );
