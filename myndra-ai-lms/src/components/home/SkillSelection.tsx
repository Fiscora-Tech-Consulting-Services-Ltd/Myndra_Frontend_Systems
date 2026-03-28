"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { submitSkills } from "../services/SkillApi";
import "./SkillSelection.css";

const skillsData = {
  frameworks: ["Express Framework", "Django"],
  libraries: ["NodeJs"],
  languages: ["Go (programming language)", "Typescript"],
  others: [
    "NestJS",
    "RESTful Web Services",
    "FastAPI",
    "REST API",
    "Full Stack Web Development",
    "Web App Development",
    "Performance Testing",
    "Microservices",
    "gRPC",
    "Real-Time Communication (RTC)",
  ],
};

export const SkillSelection = () => {
  const router = useRouter();

  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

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

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill]
    );
  };

  const filteredSkills = (skills: string[]) =>
    skills.filter((s) => s.toLowerCase().includes(search.toLowerCase()));

  const handleNext = async () => {
    if (selectedSkills.length === 0) {
      alert("Select at least one skill");
      return;
    }
    if (!token) {
      alert("Authentication token missing.");
      return;
    }
    setIsLoading(true);
    try {
      const res = await submitSkills({ skills: selectedSkills }, token);
      if (res?.success) {
        router.push("/cert");
      } else {
        alert("Failed to save");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isCheckingAuth) return <p>Loading...</p>;

  return (
    <section className="skills-wrapper">
      <div className="top-banner">
        Answer a few questions to improve your recommendations
      </div>

      {/* Scrollable content */}
      <div className="scroll-container">
        <div className="skills-container">
          <h2 className="skills-title">What skills are you interested in?</h2>
          <div className="info-box">
            Select the skills you want to learn
          </div>

          <input
            className="search"
            placeholder="Search skills..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <SkillGroup
            title="Frameworks"
            skills={filteredSkills(skillsData.frameworks)}
            selected={selectedSkills}
            toggle={toggleSkill}
          />
          <SkillGroup
            title="Libraries"
            skills={filteredSkills(skillsData.libraries)}
            selected={selectedSkills}
            toggle={toggleSkill}
          />
          <SkillGroup
            title="Languages"
            skills={filteredSkills(skillsData.languages)}
            selected={selectedSkills}
            toggle={toggleSkill}
          />
          <SkillGroup
            title="Other Skills"
            skills={filteredSkills(skillsData.others)}
            selected={selectedSkills}
            toggle={toggleSkill}
          />
        </div>
      </div>

      {/* Fixed Bottom Bar */}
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

function SkillGroup({ title, skills, selected, toggle }: any) {
  return (
    <div className="group">
      <h4>{title}</h4>
      <div className="chips">
        {skills.map((skill: string) => (
          <button
            key={skill}
            className={`chip ${selected.includes(skill) ? "active" : ""}`}
            onClick={() => toggle(skill)}
          >
            {skill}
          </button>
        ))}
      </div>
    </div>
  );
}