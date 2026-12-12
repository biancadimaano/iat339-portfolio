function SectionHeading({ label, title, children }) {
  return (
    <div class="content-block flex column gap-1">
      {label && <p class="section-label">{label}</p>}
      {title && <h2 class="heading">{title}</h2>}
      {children && (
        <div class="paragraphs container flex column gap-1">{children}</div>
      )}
    </div>
  );
}

export default SectionHeading;
