import { usePortfolio } from "../context/PortfolioContext";
import { expandCursor, resetCursor } from "../animations/cursorHelpers";

export default function SkillsSection() {
  const { portfolio } = usePortfolio();
  const { skills } = portfolio;

  return (
    <>
      <div
        className="page-3-title"
        onMouseEnter={() => expandCursor(2)}
        onMouseLeave={resetCursor}
      >
        <div className="right-bg" />
        <div className="skillDiv">
          <h1>{skills.sectionTitle || "Tech & Skills"}</h1>
        </div>
      </div>

      <div className="page-3" id="p3">
        <div className="header-txt">
          <h1 onMouseEnter={() => expandCursor(2)} onMouseLeave={resetCursor}>
            {skills.headerTitle || "Skills & Tech Stack"}{" "}
            <span className="underline" />
          </h1>
        </div>

        <div
          className="devicons"
          onMouseEnter={() => expandCursor(2)}
          onMouseLeave={resetCursor}
        >
          {(skills.techIcons || []).map((item, idx) => (
            <div key={idx} className="icon-wrapper">
              {item.type === "icon" ? (
                <i className={item.className} />
              ) : (
                <img src={item.src} alt={item.alt || "tech"} />
              )}
            </div>
          ))}
        </div>

        <div className="p3-mid-txt">
          <h1 onMouseEnter={() => expandCursor(2)} onMouseLeave={resetCursor}>
            {skills.midTitle || "Creative Skills"}{" "}
            <span className="underline" />
          </h1>
        </div>

        <div
          className="skills-grid"
          onMouseEnter={() => expandCursor(2)}
          onMouseLeave={resetCursor}
        >
          {(skills.categories || []).map((category, idx) => (
            <div key={`${category.title}-${idx}`} className="skill-box">
              <h3>{category.title}</h3>
              <ul>
                {(category.items || []).map((item, itemIdx) => (
                  <li key={`${item}-${itemIdx}`}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
