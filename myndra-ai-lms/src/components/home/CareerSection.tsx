import "./CareerSection.css";

export const CareerSection = () => {
  return (
    <section className="career-section">
      <div className="container">
        <h2 className="section-title">
          Ready to reimagine your career?
        </h2>
        <p className="section-subtitle">
          Get the skills and real-world experience employers want.
        </p>

        <div className="career-grid">
          <div className="career-card">
            <img src="/images/fullstack.jpg" alt="Full Stack" />
            <h3>Full Stack Web Developer</h3>
            <div className="meta">
              <span>⭐ 4.7</span>
              <span>471K ratings</span>
              <span>88 total hours</span>
            </div>
          </div>

          <div className="career-card">
            <img src="/images/marketing.jpg" alt="Marketing" />
            <h3>Digital Marketer</h3>
            <div className="meta">
              <span>⭐ 4.4</span>
              <span>3.8K ratings</span>
              <span>28 total hours</span>
            </div>
          </div>

          <div className="career-card">
            <img src="/images/datascience.jpg" alt="Data" />
            <h3>Data Scientist</h3>
            <div className="meta">
              <span>⭐ 4.6</span>
              <span>225K ratings</span>
              <span>47 total hours</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};