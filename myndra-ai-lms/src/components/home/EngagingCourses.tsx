"use client";

import { useRouter } from "next/navigation";
import "./EngagingCourses.css";

export const CoursePage = () => {
  const router = useRouter();

  return (
    <div className="page-container">
      <div className="content-card">
        <h1 className="title">Create an Engaging Course</h1>

        <p className="description">
          It's important to make sure your course is engaging for your students
          with a well-structured, practical, and rewarding learning experience.
          The most successful instructors plan their course content before they
          start recording.
        </p>

        <div className="step">
          <h2>Step 1: Choose your course topic</h2>
          <p>
            Pick something you're knowledgeable in and genuinely excited about
            teaching.
          </p>
        </div>

        <div className="step">
          <h2>Step 2: Define learners & objectives</h2>
          <p>
            Determine who you are teaching and what they should achieve by the
            end of your course.
          </p>
        </div>

        <div className="step">
          <h2>Step 3: Add practice activities</h2>
          <p>
            Include exercises, case studies, and activities to reinforce
            learning.
          </p>
        </div>

        <div className="step">
          <h2>Step 4: Create your course outline</h2>
          <p>
            Structure your course content clearly to guide your students through
            the material.
          </p>
        </div>

        <div className="step">
          <h2>Step 5: Script your course</h2>
          <p>
            Prepare lecture scripts or bullet points to improve delivery and
            reduce recording time.
          </p>
        </div>

        <div className="faq">
          <h2>FAQs</h2>

          <h3>What are the components of a course?</h3>
          <p>
            Courses can include videos, slides, text, quizzes, assignments, and
            additional resources like PDFs.
          </p>

          <h3>How long should my course be?</h3>
          <p>
            A course must be at least 30 minutes but should be long enough to
            fully teach your topic.
          </p>

          <h3>How much time does it take to create a course?</h3>
          <p>
            Most instructors complete their courses in 30–45 days depending on
            effort.
          </p>

          <h3>Do students want quizzes and assignments?</h3>
          <p>
            Yes, practice activities significantly improve learning outcomes.
          </p>
        </div>
      </div>

      {/* FOOTER */}
      <div className="footer">
        <button className="back-btn" onClick={() => router.back()}>
          Back
        </button>

        <button
          className="start-btn"
          onClick={() => router.push("/dashboard")}
        >
          Start Course
        </button>
      </div>
    </div>
  );
};