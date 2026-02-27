import { CourseCard } from "./CourseCards";
import { courses } from "@/datas/courses";
import "./CoursesSection.css";

export const CoursesSection = () => {
  return (
    <section className="courses-section">
      <div className="courses-container">
        <h2 className="courses-title">
          Skills to transform your career
        </h2>

        <div className="courses-grid">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
};