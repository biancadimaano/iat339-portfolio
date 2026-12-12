import CaseStudyImage from "./CaseStudyImage";
import Placeholder from "./Placeholder";

function Insight({ body, src, alt = "" }) {
  return (
    <div class="insight flex column gap-1">
      {src ? (
        <CaseStudyImage src={src} alt={alt} />
      ) : (
        <Placeholder className="placeholder-md" />
      )}
      <p class="paragraph">{body}</p>
    </div>
  );
}

export default Insight;
