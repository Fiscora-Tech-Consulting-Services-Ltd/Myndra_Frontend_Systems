import "./HeroSection.css";

export const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-text-box">
          <h2 className="hero-title">Build in-demand skills</h2>
          <p className="hero-description">
            Get access to thousands of courses from real-world experts
            with one subscription.
          </p>
          <div className="hero-buttons">
            <button className="hero-btn-primary">Get Personal Plan</button>
            <button className="hero-btn-secondary">Learn AI</button>
          </div>
        </div>

        <div className="hero-image">
          {/* Add hero image later */}
        </div>
      </div>
    </section>
  );
};