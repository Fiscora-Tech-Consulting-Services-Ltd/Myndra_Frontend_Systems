"use client"; // ← MUST be first line

import { useState } from "react";
import { useRouter } from "next/navigation";
import { submitFirstPageSuggestion } from "../services/CourseSuggestionApi";
import { CourseCard } from "../home/CourseCards";
import { courses } from "@/datas/courses";
import "./CoursesSection.css";

export const CourseSection = () => {
  const router = useRouter(); // ✅ now works
  const [selectedCourses, setSelectedCourses] = useState<number[]>([]);

  const toggleCourseSelection = (id: number) => {
    setSelectedCourses((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleNext = async () => {
    const payload = {
      selected_courses: courses
        .filter((c) => selectedCourses.includes(c.id))
        .map((c) => ({ id: c.id, title: c.title, instructor: c.instructor })),
    };

    const token = localStorage.getItem("access_token");
    const result = await submitFirstPageSuggestion(payload, token!);

    if (result.success) {
      router.push("/course-suggestion/second");
    } else {
      console.error(result.errors);
    }
  };

  return (
    <section className="courses-section">
      <div className="courses-container">
        <h2 className="courses-title">Skills to transform your career</h2>

        <div className="courses-grid">
          {courses.map((course) => (
            <div
              key={course.id}
              onClick={() => toggleCourseSelection(course.id)}
              className={`course-wrapper ${
                selectedCourses.includes(course.id) ? "selected" : ""
              }`}
            >
              <CourseCard course={course} />
            </div>
          ))}
        </div>

        <div className="bottom-bar">
          <button className="next-btn" onClick={handleNext}>
            Next
          </button>
        </div>
      </div>
    </section>
  );
};