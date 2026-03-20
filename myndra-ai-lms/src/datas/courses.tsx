"use client"

import { Course } from "@/types/course";

export const courses: Course[] = [
  {
    id: 1,
    title: "Complete React Developer Course",
    instructor: "John Smith",
    rating: 4.8,
    students: 12450,
    price: "$49.99",
    image: "/images/react-course.jpg",
  },
  {
    id: 2,
    title: "Full Stack Django & React",
    instructor: "Sarah Johnson",
    rating: 4.7,
    students: 9800,
    price: "$59.99",
    image: "/images/django-course.jpg",
  },
  {
    id: 3,
    title: "AI & Machine Learning Bootcamp",
    instructor: "David Lee",
    rating: 4.9,
    students: 15400,
    price: "$79.99",
    image: "/images/ai-course.jpg",
  },
  {
    id: 4,
    title: "AWS Cloud Practitioner Prep",
    instructor: "Maria Gomez",
    rating: 4.6,
    students: 8700,
    price: "$39.99",
    image: "/images/aws-course.jpg",
  },
];
