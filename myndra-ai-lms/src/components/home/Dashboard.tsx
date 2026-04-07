"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import { fetchDashboardData } from "../services/DashboardApi";
import "./Dashboard.css";

interface User {
  first_name: string;
  last_name: string;
  role: string;
}

interface Course {
  title: string;
  image: string;
  is_new?: boolean;
}

interface ApiResponse {
  data?: { courses: Course[] };
  courses?: Course[];
}

interface TokenPayload {
  first_name: string;
  last_name: string;
  role: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      router.replace("/login");
      return;
    }

    const load = async () => {
      try {
        const decoded: TokenPayload = jwtDecode(token);

        setUser({
          first_name: decoded.first_name,
          last_name: decoded.last_name,
          role: decoded.role,
        });

        const res: ApiResponse = await fetchDashboardData(token);
        setCourses(res?.data?.courses || res?.courses || []);

        setVerified(true);
      } catch (err) {
        router.replace("/login");
      }
    };

    load();
  }, [router]);

  if (!verified) return <p>Loading...</p>;

  const getInitials = () => {
    if (!user) return "";
    return user.first_name[0] + user.last_name[0];
  };

  return (
    <div className="container">

      {/* ✅ Welcome Section */}
      <div className="welcome">
        <div className="avatar large">{getInitials()}</div>
        <div>
          <h2>Welcome, {user?.first_name}</h2>
          <p>{user?.role}</p>
        </div>
      </div>

      {/* ✅ Hero */}
      <div className="hero">
        <div className="heroText">
          <h3>Save 15% on a year of learning</h3>
          <p>
            Personal Plan is your career companion for AI and more
            cutting-edge skills.
          </p>
          <button>Save now</button>
        </div>
        <img src="/hero.png" alt="hero" />
      </div>

      {/* ✅ Courses */}
      <div className="courses">
        <h2>What to learn next</h2>

        <div className="coursesHeader">
          <h3>Popular for Back End Web Developers</h3>
          <span>Edit occupation</span>
        </div>

        <div className="grid">
          {courses.map((course, i) => (
            <div className="card" key={i}>
              {course.is_new && <span className="badge">New</span>}
              <img src={course.image} alt={course.title} />
              <p>{course.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}