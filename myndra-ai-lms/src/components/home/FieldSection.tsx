"use client";

const leftFields = [
  "Design",
  "Finance & Accounting",
  "Product & Project Management",
  "Business Operations",
  "Sales & Business Development",
];

const rightFields = [
  "Human Resources",
  "Education & Training",
  "Customer Support",
  "Health & Wellness",
  "Writing",
  "Legal",
  "Art",
  "None of the above",
];

export const FieldSection = () => {
  return (
    <section className="field-wrapper">
      <div className="top-banner">
        Answer a few questions to improve your content recommendations
      </div>

      <div className="field-container">
        <h2 className="field-title">What field are you learning for?</h2>

        <div className="field-grid">
          <div>
            {leftFields.map((item) => (
              <label key={item} className="radio-item">
                <input type="radio" name="field" />
                {item}
              </label>
            ))}
          </div>

          <div>
            {rightFields.map((item) => (
              <label key={item} className="radio-item">
                <input type="radio" name="field" />
                {item}
              </label>
            ))}
          </div>
        </div>

        <div className="manager-section">
          <p>Do you currently manage people?</p>

          <div className="manager-options">
            <label>
              <input type="radio" name="manage" /> Yes
            </label>
            <label>
              <input type="radio" name="manage" /> No
            </label>
          </div>
        </div>
      </div>

      <div className="bottom-bar">
        <button className="next-btn">Next</button>
      </div>
    </section>
  );
};