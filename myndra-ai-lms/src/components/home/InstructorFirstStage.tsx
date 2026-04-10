"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { submitFirstStepSelection } from "../services/InstructorFirstStepApi";
import "./InstructorFirstStage.css";

const options = [
  "In person, informally",
  "In person, professionally",
  "Online",
  "Other",
];

export default function FirstStep() {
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
      const result = await submitFirstStepSelection(
        { option: selected },
        token
      );

      if (result?.success) router.push("/instructor/step-2");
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
        <div className="step-indicator">Step 1 of 3</div>
        <div className="exit" onClick={() => router.push("/")}>
          Exit
        </div>
      </div>

      {/* PROGRESS */}
      <div className="progress-track">
        <div className="progress-fill" style={{ width: "33%" }} />
      </div>

      {/* MAIN */}
      <div className="onboarding-content">
        {/* LEFT */}
        <div className="text-side">
          <h1>Share your knowledge</h1>

          <p className="subtitle">
            Myndra courses are video-based experiences that help students learn
            actionable skills and build real-world expertise.
          </p>

          <h3>What kind of teaching have you done before?</h3>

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
          <img src="/teach1.png" alt="teach illustration" />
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