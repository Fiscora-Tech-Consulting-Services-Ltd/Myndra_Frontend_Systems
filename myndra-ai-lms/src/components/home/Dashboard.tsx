"use client";

import { jwtDecode } from "jwt-decode";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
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

interface DashboardData {
  courses: Course[];
}

interface ApiResponse {
  success?: boolean;
  data?: DashboardData;
  courses?: Course[];
  errors?: any;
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
  const [isLoading, setIsLoading] = useState(true);

  // 🔐 Decode JWT from localStorage and set user
  useEffect(() => {
    const storedToken = localStorage.getItem("access_token");

    if (!storedToken) {
      router.push("/login");
      return;
    }

    try {
      const decoded: TokenPayload = jwtDecode(storedToken);
      setUser({
        first_name: decoded.first_name,
        last_name: decoded.last_name,
        role: decoded.role,
      });

      // Fetch courses after setting user
      const loadCourses = async () => {
        try {
          const res: ApiResponse = await fetchDashboardData(storedToken);
          if (res?.data?.courses) setCourses(res.data.courses);
          else if (res?.courses) setCourses(res.courses);
        } catch (err) {
          console.error("Fetch error:", err);
        } finally {
          setIsLoading(false);
        }
      };

      loadCourses();
    } catch (err) {
      console.error("Invalid token:", err);
      router.push("/login");
    }
  }, [router]);

  const getInitials = () => {
    if (!user) return "";
    return `${user.first_name[0]}${user.last_name[0]}`.toUpperCase();
  };

  if (isLoading) return <p>Loading dashboard...</p>;

  // ✅ Dashboard UI
  return (
    <div className="student-dashboard-page">
      {/* Navbar */}
      <header className="navbar">
        <div className="leftNav">
          <h1 className="logo">Myndra</h1>
          <span>Explore</span>
        </div>

        <input className="searchBar" placeholder="Search for anything" />

        <div className="rightNav">
          <span>Myndra Business</span>
          <span>Teach on Myndra</span>
          <span>My learning</span>
          <span>♡</span>
          <span>🛒</span>
          <span>🔔</span>
          <div className="avatar">{getInitials()}</div>
        </div>
      </header>

      {/* Categories */}
      <section className="categories">
        {[
          "Development",
          "Business",
          "Finance & Accounting",
          "IT & Software",
          "Office Productivity",
          "Personal Development",
          "Design",
          "Marketing",
          "Health & Fitness",
          "Music",
        ].map((cat, i) => (
          <span key={i}>{cat}</span>
        ))}
      </section>

      {/* Main Content */}
      <main className="container">
        <div className="welcome">
          <div className="avatar large">{getInitials()}</div>
          <div>
            <h2>Welcome, {user?.first_name}</h2>
            <p>{user?.role}</p>
          </div>
        </div>

        {/* Hero */}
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

        {/* Courses */}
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
      </main>
    </div>
  );
}