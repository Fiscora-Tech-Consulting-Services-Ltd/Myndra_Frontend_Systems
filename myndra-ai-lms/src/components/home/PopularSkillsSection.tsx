import "./PopularSkillsSection.css";

export const PopularSkillsSection = () => {
  return (
    <section className="skills-section">
      <div className="container skills-grid">
        <div>
          <h2>ChatGPT is a top skill</h2>
          <button className="outline-btn">
            Show all trending skills →
          </button>
        </div>

        <div>
          <h3>Development</h3>
          <ul>
            <li>Python</li>
            <li>Web Development</li>
            <li>Data Science</li>
          </ul>
        </div>

        <div>
          <h3>Design</h3>
          <ul>
            <li>Blender</li>
            <li>Graphic Design</li>
            <li>UX Design</li>
          </ul>
        </div>

        <div>
          <h3>Business</h3>
          <ul>
            <li>PMP</li>
            <li>Microsoft Power BI</li>
            <li>PMI CAPM</li>
          </ul>
        </div>
      </div>
    </section>
  );
};
