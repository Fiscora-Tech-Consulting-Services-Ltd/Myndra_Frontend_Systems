"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import { fetchInstructorDashboard } from "../services/InstructorDashboard";
import "./InstructorDashboard.css";

interface User {
  first_name: string;
  last_name: string;
  role: string;
}

interface TokenPayload {
  first_name: string;
  last_name: string;
  role: string;
}

interface DashboardResponse {
  data?: any;
}

export default function InstructorDashboard() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [verified, setVerified] = useState(false);
  const [dashboardData, setDashboardData] =
    useState<DashboardResponse | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      router.replace("/login");
      return;
    }

    const loadDashboard = async () => {
      try {
        const decoded: TokenPayload = jwtDecode(token);

        setUser({
          first_name: decoded.first_name,
          last_name: decoded.last_name,
          role: decoded.role,
        });

        const res = await fetchInstructorDashboard(token);
        setDashboardData(res);

        setVerified(true);
      } catch (error) {
        console.error("Dashboard fetch failed:", error);
        router.replace("/login");
      }
    };

    loadDashboard();
  }, [router]);

  if (!verified) return <p className="loading">Loading...</p>;

  const getInitials = () => {
    if (!user) return "";
    return `${user.first_name[0]}${user.last_name[0]}`;
  };

  return (
    <div className="dashboardWrapper">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">M</div>
        <div className="menuItem">📺</div>
        <div className="menuItem">💬</div>
        <div className="menuItem">📊</div>
        <div className="menuItem">🔧</div>
        <div className="menuItem">❓</div>
      </aside>

      {/* Main Content */}
      <main className="mainContent">
        {/* Top Header */}
        <header className="topBar">
          <span>{user?.role || "Instructor"}</span>
          <div className="avatar">{getInitials()}</div>
        </header>

        {/* Title */}
        <h1 className="pageTitle">Courses</h1>

        {/* Tabs */}
        <div className="tabs">
          <span className="active">Courses</span>
          <span>Course bundles</span>
          <span>Course cloning</span>
        </div>

        {/* Hero CTA */}
        <section className="heroBox">
          <p>Jump Into Course Creation</p>
          <button>Create Your Course</button>
        </section>

        {/* Helper Text */}
        <p className="helperText">
          Based on your experience, we think these resources will be helpful.
        </p>

        {/* Large Resource Card */}
        <section className="resourceCard large">
          <div className="imageBox">🖥️</div>
          <div>
            <h2>Create an Engaging Course</h2>
            <p>
              Whether you've been teaching for years or are teaching for the
              first time, you can make an engaging course. We've compiled
              resources and best practices to help you get to the next level.
            </p>
            <Link href="/course-engaging" className="link-btn">
              Get Started
            </Link>
          </div>
        </section>

        {/* Two Grid Cards */}
        <div className="twoGrid">
          <section className="resourceCard">
            <div className="imageBox">🎥</div>
            <div>
              <h3>Get Started with Video</h3>
              <p>Quality video lectures can set your course apart.</p>
            </div>
          </section>

          <section className="resourceCard">
            <div className="imageBox">👥</div>
            <div>
              <h3>Build Your Audience</h3>
              <p>Set your course up for success by building your audience.</p>
            </div>
          </section>
        </div>

        {/* Challenge Card */}
        <section className="resourceCard large">
          <div className="imageBox">💻</div>
          <div>
            <h2>Join the New Instructor Challenge!</h2>
            <p>
              Get exclusive tips and resources designed to help you launch your
              first course faster.
            </p>
            <a href="#">Get Started</a>
          </div>
        </section>

        {/* Support Section */}
        <section className="supportSection">
          <p>Have questions? Here are our most popular instructor resources.</p>

          <div className="supportGrid">
            <div>Test Video</div>
            <div>Instructor Community</div>
            <div>Teaching Center</div>
            <div>Marketplace Insights</div>
            <div>Help and Support</div>
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="bottomCTA">
          <p>Are You Ready to Begin?</p>
          <button>Create Your Course</button>
        </div>
      </main>
    </div>
  );
}
