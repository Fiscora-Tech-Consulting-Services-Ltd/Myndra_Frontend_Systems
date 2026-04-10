"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { submitSecondStepSelection } from "../services/InstructorSecondStepApi";
import "./InstructorSecondStage.css";

const options = [
  "I'm a beginner",
  "I have some knowledge",
  "I'm experienced",
  "I have videos ready to upload",
];

export default function SecondStep() {
  const router = useRouter();

  const [selected, setSelected] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const storedToken = localStorage.getItem("access_token");

    if (!storedToken) {
      alert("Session expired. Please login again.");
      router.push("/login");
      return;
    }

    setToken(storedToken);
    setIsCheckingAuth(false);
  }, [router]);

  const handleNext = async () => {
    if (!selected) return alert("Please select an option");
    if (!token) return alert("Authentication token missing");

    setIsLoading(true);

    try {
      const result = await submitSecondStepSelection(
        { option: selected },
        token
      );

      if (result?.success) router.push("/instructor/step-3");
      else alert(result?.errors?.message || "Failed to save selection");
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isCheckingAuth) return <p>Loading...</p>;

  return (
    <div className="onboarding-page">

      {/* NAVBAR */}
      <div className="onboarding-navbar">
        <div className="brand">Myndra</div>
        <div className="step-indicator">Step 2 of 3</div>
        <div className="exit" onClick={() => router.push("/")}>
          Exit
        </div>
      </div>

      {/* PROGRESS */}
      <div className="progress-track">
        <div className="progress-fill" style={{ width: "66%" }} />
      </div>

      {/* MAIN */}
      <div className="onboarding-content">

        {/* LEFT */}
        <div className="text-side">
          <h1>Create a course</h1>

          <p className="subtitle">
            We’ll equip you with resources, tips, and support to help you succeed
            as a course creator.
          </p>

          <h3>How much of a video “pro” are you?</h3>

          <div className="option-list">
            {options.map((opt) => (
              <label
                key={opt}
                className={`option-card ${
                  selected === opt ? "active" : ""
                }`}
                onClick={() => setSelected(opt)}
              >
                <input
                  type="radio"
                  checked={selected === opt}
                  onChange={() => setSelected(opt)}
                />
                <span className="radio-ui" />
                <span className="label-text">{opt}</span>
              </label>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="image-side">
          <img src="/teach2.png" alt="teach step 2" />
        </div>
      </div>

      {/* FOOTER */}
      <div className="footer-actions">
        <button className="back-btn" onClick={() => router.back()}>
          Back
        </button>

        <button
          className="next-btn"
          onClick={handleNext}
          disabled={isLoading || !selected}
        >
          {isLoading ? "Continuing..." : "Continue"}
        </button>
      </div>
    </div>
  );
}