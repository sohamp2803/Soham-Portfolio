import { Fragment } from "react";
import { mediaUrl } from "../config/api";
import { usePortfolio } from "../context/PortfolioContext";
import { expandCursor, resetCursor } from "../animations/cursorHelpers";

export default function ContactSection() {
  const { portfolio } = usePortfolio();
  const { contact } = portfolio;

  return (
    <>
      <div
        className="page-5-title"
        onMouseEnter={() => expandCursor(2)}
        onMouseLeave={resetCursor}
      >
        <div className="right-bg-p5" />
        <div className="socialDiv">
          <h1>{contact.sectionTitle || "Contact & Social"}</h1>
        </div>
      </div>

      <div className="page-5" id="p5">
        <i className="ri-shining-fill sparkle s1" data-speed="6" />
        <i className="ri-shining-fill sparkle s2" data-speed="4" />
        <i className="ri-shining-fill sparkle s3" data-speed="8" />
        <i className="ri-shining-fill sparkle s4" data-speed="5" />

        <div className="contact-container">
          <div className="contact-left">
            <h2 className="contact-main-heading">
              {contact.mainHeading || "Contact"}
            </h2>

            {(contact.items || []).map((item, idx) => {
              const lines = (item.value || "").split("\n");
              return (
                <a
                  key={`${item.label}-${idx}`}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="contact-item"
                >
                  <span className="material-symbols-outlined arrow-icon">
                    arrow_outward
                  </span>
                  <div className="contact-text">
                    <h3>{item.label}</h3>
                    <p>
                      {lines.map((line, lineIdx) => (
                        <Fragment key={lineIdx}>
                          {line}
                          {lineIdx < lines.length - 1 && <br />}
                        </Fragment>
                      ))}
                    </p>
                  </div>
                </a>
              );
            })}

            <div className="social-icons-row">
              {(contact.socialLinks || []).map((link, idx) => (
                <a
                  key={`${link.href}-${idx}`}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noreferrer" : undefined}
                  className="social-icon-box"
                  aria-label={link.ariaLabel}
                >
                  {link.type === "icon" ? (
                    <i className={link.className} />
                  ) : (
                    <span className="material-symbols-outlined">
                      {link.icon}
                    </span>
                  )}
                </a>
              ))}
            </div>

            <div className="resume-buttons">
              <a
                href={mediaUrl(contact.resumeViewUrl || "/resume.pdf")}
                target="_blank"
                rel="noreferrer"
                className="resume-btn"
              >
                View Resume
              </a>
              <a
                href={mediaUrl(contact.resumeDownloadUrl || "/resume.pdf")}
                download
                className="resume-btn"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="contact-right">
            <h1 className="work-together-txt">
              {contact.workTogetherLine1 || "Let's Work"}
              <br />
              {contact.workTogetherLine2 || "Together"}
            </h1>
          </div>
        </div>
      </div>
    </>
  );
}
