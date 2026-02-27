"use strict";
exports.__esModule = true;
exports.CourseCard = void 0;
require("./CourseSection.css");
exports.CourseCard = function (_a) {
    var course = _a.course;
    return (React.createElement("div", { className: "course-card" },
        React.createElement("img", { src: course.image, alt: course.title, className: "course-image" }),
        React.createElement("h3", { className: "course-title" }, course.title),
        React.createElement("p", { className: "course-instructor" }, course.instructor),
        React.createElement("div", { className: "course-rating" },
            "\u2B50 ",
            course.rating,
            React.createElement("span", { className: "course-students" },
                "(",
                course.students,
                ")")),
        React.createElement("p", { className: "course-price" }, course.price)));
};
