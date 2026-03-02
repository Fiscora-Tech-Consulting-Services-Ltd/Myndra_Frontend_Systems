import "./PlansSection.css";

export const PlansSection = () => {
  return (
    <section className="plans-section">
      <div className="container">
        <h2 className="section-title">
          Grow your team's skills and your business
        </h2>

        <div className="plans-grid">
          <div className="plan-card">
            <h3>Team Plan</h3>
            <p className="price">₦18,000/month per user</p>
            <ul>
              <li>Access to 13,000+ courses</li>
              <li>Certification prep</li>
              <li>AI-powered coaching</li>
            </ul>
            <button>Try it free</button>
          </div>

          <div className="plan-card">
            <h3>Enterprise Plan</h3>
            <p className="price">Contact sales</p>
            <ul>
              <li>30,000+ courses</li>
              <li>Advanced analytics</li>
              <li>Dedicated success team</li>
            </ul>
            <button>Request Demo</button>
          </div>

          <div className="plan-card">
            <h3>AI Fluency</h3>
            <p className="price">Custom pricing</p>
            <ul>
              <li>AI Readiness collection</li>
              <li>AI Growth collection</li>
            </ul>
            <button>Contact Us</button>
          </div>
        </div>
      </div>
    </section>
  );
};