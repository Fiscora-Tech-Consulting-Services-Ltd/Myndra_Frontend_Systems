"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { submitFirstPageSuggestion } from "../services/CourseSuggestionApi";
import "./FieldSection.css";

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
  const router = useRouter();

  const [selectedField, setSelectedField] = useState<string>("");
  const [managesPeople, setManagesPeople] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // ✅ STORE TOKEN IN STATE
  const [token, setToken] = useState<string | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // ✅ LOAD TOKEN ON MOUNT
  useEffect(() => {
    const storedToken = localStorage.getItem("access_token");

    console.log("🔑 Token on mount:", storedToken);

    if (!storedToken) {
      alert("Session expired. Please login again.");
      router.push("/login"); // adjust route if needed
      return;
    }

    setToken(storedToken);
    setIsCheckingAuth(false);
  }, [router]);

  const handleNext = async () => {
    if (!selectedField || managesPeople === null) {
      alert("Please select a field and whether you manage people");
      return;
    }

    if (!token) {
      alert("Authentication token missing. Please login again.");
      return;
    }

    const payload = {
      field_of_interest: selectedField,
      manages_people: managesPeople,
    };

    setIsLoading(true);

    try {
      const result = await submitFirstPageSuggestion(payload, token);

      console.log("📦 API RESPONSE:", result);

      if (result?.success) {
        router.push("/course-suggestion/role");
      } else {
        console.error(result?.errors);
        alert(
          result?.errors?.message ||
            "Failed to save your selection. Please try again."
        );
      }
    } catch (err) {
      console.error("❌ Error:", err);
      alert("An unexpected error occurred. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ PREVENT RENDER UNTIL TOKEN IS CHECKED
  if (isCheckingAuth) {
    return <p>Loading...</p>;
  }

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
                <input
                  type="radio"
                  name="field"
                  checked={selectedField === item}
                  onChange={() => setSelectedField(item)}
                />
                {item}
              </label>
            ))}
          </div>

          <div>
            {rightFields.map((item) => (
              <label key={item} className="radio-item">
                <input
                  type="radio"
                  name="field"
                  checked={selectedField === item}
                  onChange={() => setSelectedField(item)}
                />
                {item}
              </label>
            ))}
          </div>
        </div>

        <div className="manager-section">
          <p>Do you currently manage people?</p>

          <div className="manager-options">
            <label>
              <input
                type="radio"
                checked={managesPeople === true}
                onChange={() => setManagesPeople(true)}
              />
              Yes
            </label>

            <label>
              <input
                type="radio"
                checked={managesPeople === false}
                onChange={() => setManagesPeople(false)}
              />
              No
            </label>
          </div>
        </div>
      </div>

      <div className="bottom-bar">
        <button className="back-btn">Back</button>

        <button
          className="next-btn"
          onClick={handleNext}
          disabled={isLoading}
        >
          {isLoading ? "Saving..." : "Next"}
        </button>
      </div>
    </section>
  );
};