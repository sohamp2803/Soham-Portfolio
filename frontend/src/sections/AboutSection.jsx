import { Fragment } from "react";
import { usePortfolio } from "../context/PortfolioContext";
import { resolveImage } from "../data/portfolioData";
import { expandCursor, resetCursor } from "../animations/cursorHelpers";

export default function AboutSection() {
  const { portfolio } = usePortfolio();
  const { about } = portfolio;
  const paragraphs = about.paragraphs || [];

  return (
    <>
      <div
        className="page-2-title"
        id="p2-title"
        onMouseEnter={() => expandCursor(2)}
        onMouseLeave={resetCursor}
      >
        <div className="left-bg" />
        <div className="right-bg" />
        <div className="aboutDiv">
          <h1>{about.sectionTitle || "About Me"}</h1>
        </div>
      </div>

      <div className="page-2" id="p2">
        <main>
          <div className="img-page2">
            <img
              src={resolveImage(about.image, "about")}
              alt=""
              loading="lazy"
              onMouseEnter={() => expandCursor(2)}
              onMouseLeave={resetCursor}
            />
          </div>

          <div className="p2-upper-txt">
            <h1>
              <span id="style-upper-about">
                {about.upperTitle || "About Me"}
              </span>
            </h1>
          </div>
          <div className="text-content">
            <p className="about-text">
              {paragraphs.map((text, idx) => (
                <Fragment key={idx}>
                  {text}
                  {idx < paragraphs.length - 1 && (
                    <>
                      <br />
                      <br />
                    </>
                  )}
                </Fragment>
              ))}
            </p>
          </div>
        </main>
      </div>
    </>
  );
}
