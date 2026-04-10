"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import { submitFirstStepSelection } from "../services/InstructorFirstStepApi";
import "./InstructorFirstStage.css";

const options = [
  "In person, informally",
  "In person, professionally",
  "Online",
  "Other",
];

interface DecodedToken {
  first_name?: string;
  last_name?: string;
}

export default function FirstStep() {
  const router = useRouter();

  const [selected, setSelected] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const [bio, setBio] = useState("");
  const [expertise, setExpertise] = useState("");
  const [yearsExperience, setYearsExperience] = useState("");
  const [headline, setHeadline] = useState("");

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

    try {
      const decoded = jwtDecode<DecodedToken>(storedToken);

      if (decoded?.first_name) setFirstName(decoded.first_name);
      if (decoded?.last_name) setLastName(decoded.last_name);
    } catch (err) {
      console.error("Token decode failed", err);
    }

    setIsCheckingAuth(false);
  }, [router]);

  const handleNext = async () => {
    if (!selected) return alert("Please select teaching experience");
    if (!token) return alert("Authentication token missing");

    setIsLoading(true);

    try {
      const payload = {
        first_name: firstName,
        last_name: lastName,
        bio,
        expertise,
        years_of_experience: yearsExperience,
        professional_headline: headline,
        teaching_type: selected,
      };

      const result = await submitFirstStepSelection(payload, token);

      if (result?.success) router.push("/instructor/step-2");
      else alert(result?.errors?.message || "Failed to save step 1");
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
        <div className="progress-fill" style={{ width: "20%" }} />
      </div>

      {/* MAIN */}
      <div className="onboarding-content">
        {/* LEFT */}
        <div className="text-side">
          <h1>Tell us about yourself</h1>

          <p className="subtitle">
            Help students trust you by sharing your teaching background and expertise.
          </p>

          {/* NAME (AUTO-FILLED, READONLY) */}
          <div className="form-group">
            <input value={firstName} disabled placeholder="First name" />
            <input value={lastName} disabled placeholder="Last name" />
          </div>

          {/* HEADLINE */}
          <input
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            placeholder="Professional headline (e.g. Senior Software Engineer & Instructor)"
          />

          {/* BIO */}
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Short bio about yourself"
          />

          {/* EXPERTISE */}
          <input
            value={expertise}
            onChange={(e) => setExpertise(e.target.value)}
            placeholder="Your expertise (e.g. React, Python, UI/UX)"
          />

          {/* YEARS EXPERIENCE */}
          <input
            value={yearsExperience}
            onChange={(e) => setYearsExperience(e.target.value)}
            placeholder="Years of experience"
            type="number"
          />

          <h3>What kind of teaching have you done before?</h3>

          <div className="option-list">
            {options.map((opt) => (
              <label
                key={opt}
                className={`option-card ${selected === opt ? "active" : ""}`}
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
        

        <button
          className="next-btn"
          onClick={handleNext}
          disabled={isLoading || !selected}
        >
          {isLoading ? "Saving..." : "Next"}
        </button>
      </div>
    </div>
  );
}
