"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { submitCertSelection } from "../services/CertSelectionApi";
import "./CertSelection.css";

const certifications = [
  {
    id: 1,
    name: "AWS Certified Solutions Architect – Associate",
    organization: "Amazon Web Services Training and Certification",
    image: "/images/aws.png",
  },
  {
    id: 2,
    name: "CCNA",
    organization: "Cisco",
    image: "/images/ccna.png",
  },
  {
    id: 3,
    name: "Project Management Professional (PMP)®",
    organization: "Project Management Institute",
    image: "/images/pmp.png",
  },
  {
    id: 4,
    name: "AWS Certified Cloud Practitioner",
    organization: "Amazon Web Services Training and Certification",
    image: "/images/aws-cloud.png",
  },
];

export const CertSelection = () => {
  const router = useRouter();

  const [selectedCerts, setSelectedCerts] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // ✅ SAME AUTH STRUCTURE
  const [token, setToken] = useState<string | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem("access_token");

    console.log("🔑 Token on mount:", storedToken);

    if (!storedToken) {
      alert("Session expired. Please login again.");
      router.push("/login");
      return;
    }

    setToken(storedToken);
    setIsCheckingAuth(false);
  }, [router]);

  const toggleSelect = (id: number) => {
    setSelectedCerts((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : [...prev, id]
    );
  };

  const handleSubmit = async () => {
    if (selectedCerts.length === 0) {
      alert("Please select at least one certification");
      return;
    }

    if (!token) {
      alert("Authentication token missing. Please login again.");
      return;
    }

    const selectedObjects = certifications.filter((cert) =>
      selectedCerts.includes(cert.id)
    );

    const payload = {
      certifications: selectedObjects,
    };

    setIsLoading(true);

    try {
      const result = await submitCertSelection(payload, token);

      console.log("📦 API RESPONSE:", result);

      if (result?.success) {
        // ✅ VERY IMPORTANT
        localStorage.setItem("onboardingCompleted", "true");

        router.push("/student/dashboard");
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

  // ✅ SAME BLOCKING RENDER
  if (isCheckingAuth) {
    return <p>Loading...</p>;
  }

  return (
    <div className="page-container">
      <div className="content-card">
        <h1 className="title">
          Are you interested in any certifications?
        </h1>

        <input
          type="text"
          placeholder="Search for a certification"
          className="search-input"
        />

        <p className="subtitle">Popular with learners like you</p>

        <div className="cert-list">
          {certifications.map((cert) => (
            <div key={cert.id} className="cert-item">
              <div className="cert-left">
                <input
                  type="checkbox"
                  checked={selectedCerts.includes(cert.id)}
                  onChange={() => toggleSelect(cert.id)}
                />

                <div className="cert-text">
                  <h2>{cert.name}</h2>
                  <p>{cert.organization}</p>
                </div>
              </div>

              <img
                src={cert.image}
                alt={cert.name}
                className="cert-image"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="footer">
        <button className="back-btn" onClick={() => router.back()}>Back</button>

        <button
          className="start-btn"
          onClick={handleSubmit}
          disabled={isLoading}
        >
          {isLoading ? "Saving..." : "Start learning"}
        </button>
      </div>
    </div>
  );
};
