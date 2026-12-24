import { useRef } from "react";
import { gsap } from "gsap";
import {
  getAutoTextColor,
  isDarkColor,
  resolveImage,
} from "../data/portfolioData";
import { expandCursor, resetCursor } from "../animations/cursorHelpers";

export default function ProjectCard({ project }) {
  const cardRef = useRef(null);
  const imgRef = useRef(null);

  const isDarkBg = isDarkColor(project.cardBg);
  const autoColor = getAutoTextColor(project.cardBg);
  const hasCustomTextColor =
    typeof project.textColor === "string" && project.textColor.trim().length > 0;

  const titleColor = hasCustomTextColor ? project.textColor : autoColor;

  const descColor = hasCustomTextColor
    ? project.textColor
    : isDarkBg
      ? "rgba(245, 245, 245, 0.82)"
      : "#222222";

  const surfaceStyle = isDarkBg
    ? {
        background: "rgba(255, 255, 255, 0.08)",
        borderColor: "rgba(255, 255, 255, 0.22)",
        color: titleColor,
      }
    : {
        color: titleColor,
      };

  const btnStyle = isDarkBg
    ? {
        background: "rgba(255, 255, 255, 0.1)",
        borderColor: "rgba(255, 255, 255, 0.28)",
        color: titleColor,
      }
    : {
        color: titleColor,
      };

  const handleCardEnter = () => {
    expandCursor(2.5);
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      y: -10,
      boxShadow: "0 25px 50px rgba(0, 0, 0, 0.8)",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleCardLeave = () => {
    resetCursor();
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      y: 0,
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.6)",
      duration: 0.3,
      ease: "power2.in",
    });
  };

  const handleImgEnter = () => {
    if (!imgRef.current) return;
    gsap.to(imgRef.current, {
      scale: 1.08,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleImgLeave = () => {
    if (!imgRef.current) return;
    gsap.to(imgRef.current, {
      scale: 1,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const imageSrc = resolveImage(project.image, project.id);

  return (
    <main
      ref={cardRef}
      className="pro-1"
      style={
        project.cardBg
          ? {
              background: project.cardBg,
              borderColor: isDarkBg ? "rgba(255, 255, 255, 0.14)" : undefined,
            }
          : undefined
      }
      onMouseEnter={handleCardEnter}
      onMouseLeave={handleCardLeave}
    >
      <div className="pro-1-img">
        {imageSrc ? (
          <img
            ref={imgRef}
            src={imageSrc}
            alt={project.imageAlt || project.title}
            className={project.imageClassName || ""}
            loading="lazy"
            onMouseEnter={handleImgEnter}
            onMouseLeave={handleImgLeave}
          />
        ) : (
          <div
            ref={imgRef}
            className="w-full h-full rounded-[20px] flex items-center justify-center border border-dashed text-sm opacity-60"
            style={{
              borderColor: isDarkBg
                ? "rgba(255,255,255,0.2)"
                : "rgba(0,0,0,0.2)",
              color: titleColor,
            }}
          >
            No screenshot uploaded
          </div>
        )}
      </div>
      <div className="pro-1-content" style={{ color: titleColor }}>
        <div className="project-title-box" style={surfaceStyle}>
          {project.title}
        </div>
        <p className="project-desc" style={{ color: descColor }}>
          {project.description}
        </p>
        <div className="project-buttons">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-live"
            style={btnStyle}
          >
            Live Demo
          </a>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-repo"
            style={btnStyle}
          >
            GitHub Repo
          </a>
        </div>
        <div className="project-tech-icons" style={{ color: titleColor }}>
          {(project.tech || []).map((item, idx) =>
            item.type === "icon" ? (
              <i
                key={idx}
                className={item.className}
                style={
                  item.className?.includes("colored")
                    ? undefined
                    : { color: titleColor }
                }
              />
            ) : (
              <img key={idx} src={item.src} alt={item.alt || "tech"} />
            )
          )}
        </div>
      </div>
    </main>
  );
}
