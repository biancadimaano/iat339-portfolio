import Placeholder from "./Placeholder";

function Finding({ title, body, placeholderClass = "placeholder-sm" }) {
  return (
    <div class="finding flex column gap-1">
      <div class="finding-text flex column gap-05">
        <h3 class="heading finding-title">{title}</h3>
        <p class="paragraph">{body}</p>
      </div>
      <Placeholder className={placeholderClass} />
    </div>
  );
}

export default Finding;
