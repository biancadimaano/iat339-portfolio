function MetaField({ label, children }) {
  return (
    <div class="meta-field flex column gap-05">
      <p class="eyebrow">{label}</p>
      <div class="meta-value">{children}</div>
    </div>
  );
}

export default MetaField;
