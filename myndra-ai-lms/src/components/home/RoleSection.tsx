"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { submitRoleSelection } from "../services/RoleSectionApi";   
import "./RoleSection.css";

const leftRoles = [
  "Android Developer",
  "Back End Web Developer",
  "Data Engineer",
  "DevOps Engineer",
  "Front End Web Developer",
  "Full Stack Web Developer",
  "Game Developer",
  "iOS Developer",
  "Java Developer",
  "JavaScript Developer",
];

const rightRoles = [
  "Machine Learning Engineer",
  "Mobile Application Developer",
  ".NET Developer",
  "PHP Developer",
  "Python Developer",
  "Software Architect",
  "Software Developer",
  "Software QA Engineer",
  "Software Tester",
  "Web Developer",
  "WordPress Developer",
];

export const RoleSection = () => {
  const router = useRouter();

  const [selectedRole, setSelectedRole] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const [token, setToken] = useState<string | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // ✅ CHECK AUTH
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
    if (!selectedRole) {
      alert("Please select an occupation");
      return;
    }

    if (!token) {
      alert("Authentication token missing.");
      return;
    }

    const payload = {
      occupation: selectedRole,
    };

    setIsLoading(true);

    try {
      const result = await submitRoleSelection(payload, token);

      if (result?.success) {
        router.push("/skills"); // adjust route
      } else {
        alert(
          result?.errors?.message ||
            "You are unauthorized to access this page, kindly return to the signup page"
        );
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isCheckingAuth) {
    return <p>Loading...</p>;
  }

  return (
    <section className="role-wrapper">
      <div className="top-banner">
        Answer a few questions to improve your content recommendations
      </div>

      <div className="role-container">
        <h2 className="role-title">
          Which occupation are you learning for?
        </h2>

        <div className="role-grid">
          <div>
            {leftRoles.map((role) => (
              <label key={role} className="radio-item">
                <input
                  type="radio"
                  name="role"
                  checked={selectedRole === role}
                  onChange={() => setSelectedRole(role)}
                />
                {role}
              </label>
            ))}
          </div>

          <div>
            {rightRoles.map((role) => (
              <label key={role} className="radio-item">
                <input
                  type="radio"
                  name="role"
                  checked={selectedRole === role}
                  onChange={() => setSelectedRole(role)}
                />
                {role}
              </label>
            ))}
          </div>
        </div>

        <p className="not-found">I can't find my occupation</p>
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