import ProjectCard from "../components/ProjectCard";
import { usePortfolio } from "../context/PortfolioContext";
import { expandCursor, resetCursor } from "../animations/cursorHelpers";

export default function ProjectsSection() {
  const { portfolio } = usePortfolio();
  const { projects } = portfolio;

  return (
    <>
      <div
        className="page-4-title"
        onMouseEnter={() => expandCursor(2)}
        onMouseLeave={resetCursor}
      >
        <div className="right-bg-p4" />
        <div className="projectDiv">
          <h1>{projects.sectionTitle || "Projects"}</h1>
        </div>
      </div>

      <div className="page-4" id="p4">
        <div className="p4-upper-txt">
          <h1>
            <span id="p4-headertxt">{projects.upperTitle || "My Works"}</span>
          </h1>
        </div>

        {(projects.items || []).map((project, idx) => (
          <ProjectCard key={project.id || idx} project={project} />
        ))}
      </div>
    </>
  );
}
