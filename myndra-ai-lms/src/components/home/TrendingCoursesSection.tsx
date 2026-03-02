import "./TrendingCoursesSection.css";

export const TrendingCoursesSection = () => {
  return (
    <section className="trending-section">
      <div className="container">
        <h2 className="section-title">Trending courses</h2>

        <div className="course-row">
          <div className="course-card">
            <img src="/images/ai-course.jpg" alt="AI Course" />
            <h4>AI Engineer Agentic Track</h4>
            <p>Ed Donner</p>
          </div>

          <div className="course-card">
            <img src="/images/python-course.jpg" alt="Python" />
            <h4>100 Days of Code Python</h4>
            <p>Dr. Angela Yu</p>
          </div>

          <div className="course-card">
            <img src="/images/aws1.jpg" alt="AWS" />
            <h4>AWS Solutions Architect 2026</h4>
            <p>Stephane Maarek</p>
          </div>

          <div className="course-card">
            <img src="/images/aws2.jpg" alt="AWS" />
            <h4>AWS Cloud Practitioner 2026</h4>
            <p>Stephane Maarek</p>
          </div>
        </div>
      </div>
    </section>
  );
};