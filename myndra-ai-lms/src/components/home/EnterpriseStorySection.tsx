import "./EnterpriseStorySection.css";

export const EnterpriseStorySection = () => {
  return (
    <section className="enterprise-section">
      <div className="container enterprise-grid">
        <div>
          <h2>
            Booz Allen Hamilton Unlocks Talent Retention
            and Productivity Through Upskilling
          </h2>

          <div className="stats">
            <div>
              <h1>93%</h1>
              <p>Retention rate</p>
            </div>
            <div>
              <h1>65%</h1>
              <p>Productivity increase</p>
            </div>
          </div>

          <button>Read full story →</button>
        </div>

        <div>
          <img src="/images/business.jpg" alt="Enterprise" />
        </div>
      </div>
    </section>
  );
};