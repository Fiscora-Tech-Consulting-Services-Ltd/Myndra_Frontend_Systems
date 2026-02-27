import "./CertificationsSection.css";

export const CertificationsSection = () => {
  return (
    <section className="certifications-section">
      <div className="certifications-container">
        <h2 className="certifications-title">
          Get certified and get ahead in your career
        </h2>

        <p className="certifications-description">
          Prep for certifications with comprehensive courses,
          practice tests, and special offers.
        </p>

        <div className="certifications-grid">
          <div className="certification-card">CompTIA</div>
          <div className="certification-card">AWS</div>
          <div className="certification-card">PMI</div>
        </div>
      </div>
    </section>
  );
};