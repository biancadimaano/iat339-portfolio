import Placeholder from "./Placeholder";

function Insight({ body, placeholderClass = "placeholder-md" }) {
  return (
    <div class="insight flex column gap-1">
      <Placeholder className={placeholderClass} />
      <p class="paragraph">{body}</p>
    </div>
  );
}

export default Insight;
