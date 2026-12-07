function SectionTitle({ icon, eyebrow, title, description }) {
  return (
    <div className="section-title">
      <div className="section-icon">{icon}</div>
      <div>
        <p className="small-label">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default SectionTitle;