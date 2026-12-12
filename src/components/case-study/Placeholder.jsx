function Placeholder({ className = "" }) {
  return <div class={`placeholder ${className}`.trim()} aria-hidden="true" />;
}

export default Placeholder;
