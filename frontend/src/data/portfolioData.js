import { mediaUrl } from "../config/api";
import chibiImg from "../assets/photos/chibi.png";
import aboutImg from "../assets/photos/2.png";
import pikachuImg from "../assets/photos/Pikachu.png";
import aetherOsImg from "../assets/photos/AetherOS (2).png";
import finTrackProImg from "../assets/photos/FinTrackPro.png";
import teaLeavesImg from "../assets/photos/tealeavestea.png";

export const VITE_ICON_URL =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg";

export const FALLBACK_IMAGES = {
  chibi: chibiImg,
  about: aboutImg,
  pikachu: pikachuImg,
  aetheros: aetherOsImg,
  fintrackpro: finTrackProImg,
  tealeaves: teaLeavesImg,
};

export const FONT_OPTIONS = [
  { value: "font1", label: "Gilroy Light" },
  { value: "font2", label: "Aeonik Regular" },
  { value: "font3", label: "Media Sans SemiCondensed" },
  { value: "font4", label: "Dancing Script" },
  { value: "font5", label: "Alan Sans" },
  { value: "font6", label: "Inter" },
  { value: "font7", label: "Assistant" },
  { value: "font8", label: "Brittany Signature" },
  { value: "font9", label: "Great Vibes" },
  { value: "system-ui, sans-serif", label: "System Sans" },
  { value: "Georgia, serif", label: "Georgia Serif" },
  { value: "monospace", label: "Monospace" },
];

export const DEFAULT_PORTFOLIO = {
  theme: {
    primaryBg: "#000000",
    pageBg: "#0b0b0b",
    surfaceBg: "#1a1a1a",
    accentPrimary: "#9ad872",
    accentSecondary: "#8a2be2",
    accentBlue: "#0000ff",
    marqueeBg: "#ffffff",
    marqueeTextColor: "#000000",
    textPrimary: "#ffffff",
    textSecondary: "#cccccc",
    displayFont: "font3",
    headingFont: "font2",
    bodyFont: "font5",
    scriptFont: "font4",
    signatureFont: "font8",
    footerScriptFont: "font9",
  },
  branding: {
    pageTitle: "Soham Parmar | Portfolio",
    logoText: "SOHAM PARMAR",
    ctaText: "Get in Touch",
    navLinks: [
      { label: "About Me", href: "#p2" },
      { label: "Skills", href: "#p3" },
      { label: "Projects", href: "#p4" },
    ],
    mobileLinks: [
      { id: "mobile-about", label: "About Me", target: "#p2" },
      { id: "mobile-skills", label: "Skills", target: "#p3" },
      { id: "mobile-projects", label: "Projects", target: "#p4" },
      { id: "mobile-contact", label: "Contact me", target: "#p5" },
    ],
  },
  hero: {
    title: "PORTFOLIO",
    subtitleFirst: "Web",
    subtitleSecond: "Developer",
    chibiImage: "",
  },
  marquee: {
    items: [
      "FRONT-END DEVELOPER",
      "WEB DEVELOPER",
      "UI/UX DESIGNER",
      "FRONT-END DEVELOPER",
      "WEB DEVELOPER",
      "UI/UX DESIGNER",
    ],
  },
  about: {
    sectionTitle: "About Me",
    upperTitle: "About Me",
    image: "",
    paragraphs: [
      "I'm Soham Parmar, a passionate Frontend Developer and B.Tech CSE student focused on creating engaging, responsive, and visually compelling digital experiences. With a strong sense of layout, modern design, and clean code, I love experimenting with animations—using tools like GSAP—and creative UI to make websites truly come alive.",
      "I bring consistency, creativity, and a detail-oriented approach to every project, transforming complex ideas into impactful websites that capture attention and connect with the audience. Constantly exploring new technologies, I am dedicated to continuous learning and delivering modern, memorable web experiences that stand out.",
    ],
  },
  skills: {
    sectionTitle: "Tech & Skills",
    headerTitle: "Skills & Tech Stack",
    midTitle: "Creative Skills",
    techIcons: [
      {
        type: "icon",
        className: "devicon-html5-plain-wordmark colored",
        alt: "HTML5",
      },
      {
        type: "icon",
        className: "devicon-css3-plain-wordmark colored",
        alt: "CSS3",
      },
      {
        type: "icon",
        className: "devicon-javascript-plain colored",
        alt: "JavaScript",
      },
      {
        type: "icon",
        className: "devicon-git-plain-wordmark colored",
        alt: "Git",
      },
      {
        type: "icon",
        className: "devicon-github-original-wordmark",
        alt: "GitHub",
      },
      { type: "img", src: VITE_ICON_URL, alt: "vite" },
    ],
    categories: [
      {
        title: "Frontend Development",
        items: [
          "HTML5 & CSS3 Architecture",
          "JavaScript (ES6+)",
          "Responsive Web Design",
          "DOM Manipulation",
        ],
      },
      {
        title: "Animation & UI/UX",
        items: [
          "GSAP & ScrollTrigger",
          "Smooth Scroll & Preloaders",
          "Tailwind / Custom CSS",
          "Interactive UI Elements",
        ],
      },
      {
        title: "Tools & Databases",
        items: [
          "Git & GitHub",
          "Vite & Modern Bundlers",
          "NoSQL / Databases",
          "Vercel Deployment",
        ],
      },
    ],
  },
  projects: {
    sectionTitle: "Projects",
    upperTitle: "My Works",
    items: [
      {
        id: "pikachu",
        title: "Pikachu Landing",
        description:
          "An interactive and playful Pikachu-themed landing page featuring vibrant animations, engaging UI elements, and a responsive design tailored for Pokémon fans.",
        image: "",
        imageAlt: "Pikachu Landing Page Project",
        imageClassName: "",
        cardBg: "#b2d959",
        liveUrl: "https://pikachu-landing-page-ui.vercel.app/",
        repoUrl: "https://github.com/sohamp2803/Pikachu-LandingPage-UI",
        tech: [
          { type: "icon", className: "devicon-html5-plain colored", alt: "HTML5" },
          { type: "icon", className: "devicon-css3-plain colored", alt: "CSS3" },
          { type: "icon", className: "devicon-git-plain colored", alt: "Git" },
        ],
      },
      {
        id: "aetheros",
        title: "AetherOS",
        description:
          "AetherOS is a modern, responsive, and feature-rich personal command center dashboard designed to help you manage your daily productivity, tasks, schedule, focus sessions, and goals all in one place.",
        image: "",
        imageAlt: "AetherOS Project",
        imageClassName: "fit-contain-img",
        cardBg: "#b5baff",
        liveUrl: "https://aether-os-liart.vercel.app/",
        repoUrl: "https://github.com/sohamp2803/AetherOS",
        tech: [
          { type: "icon", className: "devicon-html5-plain colored", alt: "HTML5" },
          { type: "icon", className: "devicon-css3-plain colored", alt: "CSS3" },
          {
            type: "icon",
            className: "devicon-javascript-plain colored",
            alt: "JavaScript",
          },
          { type: "img", src: VITE_ICON_URL, alt: "vite" },
          { type: "icon", className: "devicon-git-plain colored", alt: "Git" },
        ],
      },
      {
        id: "fintrackpro",
        title: "FinTrack Pro",
        description:
          "A powerful Personal Finance Analytics Web App that helps users track income, manage expenses, and visualize financial growth with intuitive charts, transaction breakdowns, and local storage support.",
        image: "",
        imageAlt: "FinTrack Pro Project",
        imageClassName: "",
        cardBg: "#ffea6c",
        liveUrl: "https://fintract-pro-cohort3.vercel.app/",
        repoUrl: "https://github.com/sohamp2803/FintractPro-Cohort3",
        tech: [
          { type: "icon", className: "devicon-html5-plain colored", alt: "HTML5" },
          { type: "icon", className: "devicon-css3-plain colored", alt: "CSS3" },
          {
            type: "icon",
            className: "devicon-javascript-plain colored",
            alt: "JavaScript",
          },
          { type: "icon", className: "devicon-git-plain colored", alt: "Git" },
        ],
      },
      {
        id: "tealeaves",
        title: "Tea Leaves Clone",
        description:
          "An elegant and responsive tea brand landing page designed to offer a soothing visual experience. Features smooth layouts, fine typography, and a clean modern aesthetic for tea lovers.",
        image: "",
        imageAlt: "Tea Leaves Project",
        imageClassName: "",
        cardBg: "#9ad872",
        liveUrl: "https://two-leaves-tea-landing-responsive.vercel.app/",
        repoUrl:
          "https://github.com/sohamp2803/two-leaves-tea-landing-responsive",
        tech: [
          { type: "icon", className: "devicon-html5-plain colored", alt: "HTML5" },
          { type: "icon", className: "devicon-css3-plain colored", alt: "CSS3" },
          { type: "icon", className: "devicon-git-plain colored", alt: "Git" },
        ],
      },
    ],
  },
  contact: {
    sectionTitle: "Contact & Social",
    mainHeading: "Contact",
    workTogetherLine1: "Let's Work",
    workTogetherLine2: "Together",
    resumeViewUrl: "/resume.pdf",
    resumeDownloadUrl: "/resume.pdf",
    items: [
      {
        label: "Phone Number",
        value: "7573022803",
        href: "tel:7573022803",
        external: false,
      },
      {
        label: "E-mail",
        value: "sparmar2803@gmail.com",
        href: "mailto:sparmar2803@gmail.com",
        external: false,
      },
      {
        label: "Social Media",
        value: "linkedin.com/in/sohamparmar28",
        href: "https://www.linkedin.com/in/sohamparmar28",
        external: true,
      },
      {
        label: "Address",
        value: "Vrundavan Nagar Laskana,\nSurat, Gujarat",
        href: "https://maps.app.goo.gl/pgkYvXUX8p3tSHqb7?g_st=ac",
        external: true,
      },
    ],
    socialLinks: [
      {
        href: "https://www.linkedin.com/in/sohamparmar28",
        external: true,
        type: "icon",
        className: "devicon-linkedin-plain",
        ariaLabel: "LinkedIn",
      },
      {
        href: "https://github.com/sohamp2803",
        external: true,
        type: "icon",
        className: "devicon-github-original",
        ariaLabel: "GitHub",
      },
      {
        href: "mailto:sparmar2803@gmail.com",
        external: false,
        type: "material",
        icon: "mail",
        ariaLabel: "Email",
      },
    ],
  },
  footer: {
    upperText: "Thank",
    lowerText: "You",
  },
};

export function resolveImage(url, fallbackKey) {
  if (url && typeof url === "string" && url.trim().length > 0) {
    return mediaUrl(url);
  }
  return FALLBACK_IMAGES[fallbackKey] || "";
}

export function isDarkColor(color) {
  if (!color || typeof color !== "string") return false;
  const c = color.trim().toLowerCase();

  let r, g, b;
  if (c.startsWith("#")) {
    const hex = c.slice(1);
    if (hex.length === 3) {
      r = parseInt(hex[0] + hex[0], 16);
      g = parseInt(hex[1] + hex[1], 16);
      b = parseInt(hex[2] + hex[2], 16);
    } else if (hex.length >= 6) {
      r = parseInt(hex.slice(0, 2), 16);
      g = parseInt(hex.slice(2, 4), 16);
      b = parseInt(hex.slice(4, 6), 16);
    }
  } else {
    const match = c.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/);
    if (match) {
      r = Number(match[1]);
      g = Number(match[2]);
      b = Number(match[3]);
    }
  }

  if (r === undefined || g === undefined || b === undefined) return false;
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness < 140;
}

export function getAutoTextColor(cardBg) {
  return isDarkColor(cardBg) ? "#f5f5f5" : "#111111";
}

export function mergePortfolio(remote) {
  if (!remote || typeof remote !== "object") return DEFAULT_PORTFOLIO;

  return {
    theme: { ...DEFAULT_PORTFOLIO.theme, ...(remote.theme || {}) },
    branding: { ...DEFAULT_PORTFOLIO.branding, ...(remote.branding || {}) },
    hero: { ...DEFAULT_PORTFOLIO.hero, ...(remote.hero || {}) },
    marquee: { ...DEFAULT_PORTFOLIO.marquee, ...(remote.marquee || {}) },
    about: { ...DEFAULT_PORTFOLIO.about, ...(remote.about || {}) },
    skills: { ...DEFAULT_PORTFOLIO.skills, ...(remote.skills || {}) },
    projects: { ...DEFAULT_PORTFOLIO.projects, ...(remote.projects || {}) },
    contact: { ...DEFAULT_PORTFOLIO.contact, ...(remote.contact || {}) },
    footer: { ...DEFAULT_PORTFOLIO.footer, ...(remote.footer || {}) },
  };
}
