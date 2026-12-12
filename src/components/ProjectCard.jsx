import { Link } from "react-router-dom";
import "../css/normalize.css";
import "../css/variables.css";
import "../css/main.css";

function ProjectCard({project_name, description, src, srcSet, sizes, alt, to}) {
  return (
    <Link to={to}>
      <div class="project-card flex column gap-1">
        <figure class="flex column gap-05">
          <img
              src={src}
              srcSet={srcSet}
              sizes={sizes}
              alt={alt}
            />
        </figure>

        <div class="project-details">
          <h3>{project_name}</h3>
          <p>
            {description}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default ProjectCard;
