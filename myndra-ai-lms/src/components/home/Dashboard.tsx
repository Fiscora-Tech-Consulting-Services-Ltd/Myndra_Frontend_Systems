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
  <div className="dashboard">

    {/* 🔹 Welcome */}
    <div className="welcome">
      <div className="avatar large">{getInitials()}</div>
      <div>
        <h2>Welcome back, {user?.first_name}</h2>
        <a className="link">Add occupation and interests</a>
      </div>
    </div>

    {/* 🔹 Hero Banner */}
    <div className="hero">
      <div className="heroText">
        <h3>Accelerate your career from ₦9,900</h3>
        <p>Don't miss your chance to level up. Savings end tonight.</p>
      </div>
      <img src="/hero.png" alt="hero" />
    </div>

    {/* 🔹 Courses */}
    <div className="courses">
      <h2>What to learn next</h2>
      <p className="sub">Recommended for you</p>

      <div className="grid">
        {courses.map((course, i) => (
          <div className="card" key={i}>
            <img src={course.image} alt={course.title} />
            <p className="title">{course.title}</p>
            <div className="meta">
              <span className="rating">4.5 ⭐</span>
              <span className="price">₦9,900</span>
            </div>
          </div>
        ))}
      </div>
    </div>

  </div>
);
}


// <span>Myndra Business</span>
//             <span>Teach on Myndra</span>
//             <span>My learning</span>
