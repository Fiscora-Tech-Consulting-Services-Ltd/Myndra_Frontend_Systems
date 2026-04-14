"use client";

import { useState } from "react";
import Image from "next/image";
import "./TeacherLogin.css";
import { loginUser } from "../services/TeacherLoginApi";

export const TeacherLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    setLoading(true);

    const result = await loginUser({
      email,
      password,
    });

    setLoading(false);

    if (result.success) {
      const { access, refresh, user } = result.data;

      // 🔐 STORE TOKENS
      localStorage.setItem("accessToken", access);
      localStorage.setItem("refreshToken", refresh);
      localStorage.setItem("userEmail", user.email);
      localStorage.setItem("userRole", user.role);

      // 🚀 ROLE-BASED REDIRECT
      if (user.role === "instructor") {
        window.location.href = "/instructor/dashboard";
      } else {
        window.location.href = "/student/dashboard";
      }

    } else {
      alert(result.errors?.message || "Login failed. Check your credentials.");
    }
  };

  return (
    <section className="teacher-login">
      <div className="login-wrapper">
        
        {/* LEFT SIDE */}
        <div className="login-left">
          <h1 className="logo">myndra</h1>
          <Image
            src="/Studying-cuate.svg"
            alt="Login illustration"
            width={400}
            height={400}
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="login-form">
          <h2>Welcome Back 👋</h2>
          <p>Login to continue learning on Myndra.</p>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* PASSWORD */}
          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button className="btn" onClick={handleLogin} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

          <div className="extra-links">
            <a href="/instructor/forgot-password">Forgot Password?</a>
          </div>

          <div className="divider">Or continue with</div>

          <div className="social-buttons">
            <a href="#" className="social-btn">
              <img src="/google.svg" alt="Google login" />
            </a>
            <a href="#" className="social-btn">
              <img src="/facebook.png" alt="Facebook login" />
            </a>
            <a href="#" className="social-btn">
              <img src="/apple.png" alt="Apple login" />
            </a>
          </div>

          <p className="switch-auth">
            Don’t have an account?{" "}
            <a href="/signup">Sign up</a>
          </p>
        </div>
      </div>
    </section>
  );
};