import CaseStudyImage from "./CaseStudyImage";
import Placeholder from "./Placeholder";

function Finding({ title, body, src, alt = "" }) {
  return (
    <div class="finding flex column gap-1">
      <div class="finding-text flex column gap-05">
        <h3 class="heading finding-title">{title}</h3>
        <p class="paragraph">{body}</p>
      </div>
      {src ? (
        <CaseStudyImage src={src} alt={alt} />
      ) : (
        <Placeholder className="placeholder-sm" />
      )}
    </div>
  );
}

export default Finding;
