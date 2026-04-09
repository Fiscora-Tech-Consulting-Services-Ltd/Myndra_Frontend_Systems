"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import countryList from "react-select-country-list";
import "./TeacherSignup.css";
import { signupTeacher } from "../services/TeacherSignupApi";

export const TeacherSignup = () => {
  const countries = useMemo(() => countryList().getData(), []);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [country, setCountry] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [receiveTips, setReceiveTips] = useState(true);
  const [passwordErrors, setPasswordErrors] = useState<string[]>([]);

  const passwordRules = [
    { key: "length", text: "At least 6 characters" },
    { key: "uppercase", text: "At least one uppercase letter" },
    { key: "lowercase", text: "At least one lowercase letter" },
    { key: "number", text: "At least one number" },
    { key: "special", text: "At least one special character" },
  ];

  const checkPasswordRules = (pwd: string) => {
    const errors: string[] = [];
    if (pwd.length < 6) errors.push("length");
    if (!/[A-Z]/.test(pwd)) errors.push("uppercase");
    if (!/[a-z]/.test(pwd)) errors.push("lowercase");
    if (!/[0-9]/.test(pwd)) errors.push("number");
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) errors.push("special");
    setPasswordErrors(errors);
  };

  const handleSignup = async () => {
    if (!firstName || !lastName || !email || !password || !country) {
      alert("Please fill in all fields.");
      return;
    }
    if (passwordErrors.length > 0) {
      alert("Please fix your password errors before signing up.");
      return;
    }

    const data = {
      first_name: firstName,
      last_name: lastName,
      email,
      password,
      country,
      receive_tips: receiveTips,
    };

    const result = await signupTeacher(data);

    if (result.success) {
      localStorage.setItem("signupEmail", email);
      window.location.href = "/instructor/verify";
    } else {
      alert(result.message || "Signup failed. Please check your input.");
    }
  };

  return (
    <section className="teacher-signup">
      <div className="signup-wrapper">
        <div className="signup-left">
          <h1 className="logo">myndra</h1>
          <Image
            src="/Studying-cuate.svg"
            alt="Teacher signup illustration"
            width={400}
            height={400}
          />
        </div>

        <div className="signup-form">
          <h2>Become a Myndra Instructor</h2>
          <p>Start sharing your knowledge today.</p>

          <input
            type="text"
            placeholder="First name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />

          <select value={country} onChange={(e) => setCountry(e.target.value)}>
            <option value="">Select your country</option>
            {countries.map((c) => (
              <option key={c.value} value={c.label}>
                {c.label}
              </option>
            ))}
          </select>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              checkPasswordRules(e.target.value);
            }}
          />

          <ul className="password-rules">
            {passwordRules.map((rule) => (
              <li
                key={rule.key}
                style={{ color: passwordErrors.includes(rule.key) ? "red" : "green" }}
              >
                {rule.text}
              </li>
            ))}
          </ul>

          <button className="btn" onClick={handleSignup}>
            Continue
          </button>

          <div className="divider">Other sign up options</div>

          <div className="social-buttons">
            <a
              href="https://accounts.google.com/signin"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              <img src="/google.svg" alt="Google sign in" />
            </a>
            <a
              href="https://www.facebook.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              <img src="/facebook.png" alt="Facebook sign in" />
            </a>
            <a
              href="https://appleid.apple.com/sign-in"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              <img src="/apple.png" alt="Apple sign in" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};