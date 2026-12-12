function CaseStudyImage({ src, alt = "", className = "" }) {
  return (
    <img
      class={`case-study-image ${className}`.trim()}
      src={src}
      alt={alt}
    />
  );
}

export default CaseStudyImage;
