import { Course } from "@/types/course";
import "./CourseCards.css";

export const CourseCard = ({ course }: { course: Course }) => {
  return (
    <div className="course-card">
      <img
        src={course.image}
        alt={course.title}
        className="course-image"
      />

      <h3 className="course-title">{course.title}</h3>

      <p className="course-instructor">{course.instructor}</p>

      <div className="course-rating">
        ⭐ {course.rating}
        <span className="course-students">({course.students})</span>
      </div>

      <p className="course-price">{course.price}</p>
    </div>
  );
};