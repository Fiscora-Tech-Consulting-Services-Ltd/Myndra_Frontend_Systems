// // import Image from "next/image";
// // import "./SignupSection.css";

// // export const SignupSection = () => {
// //   return (
// //     <section id="signup" className="signup-container">

// //       {/* Illustration */}
// //       <div className="signup-image">
// //         <Image
// //           src="/Studying-cuate.svg"
// //           alt="Signup illustration"
// //           width={400}
// //           height={400}
// //         />
// //       </div>

// //       {/* Signup Form */}
// //       <div className="signup-form">

// //         <h2>Sign up with email</h2>

// //         <input type="text" placeholder="Full name" />
// //         <input type="email" placeholder="Email" />

// //         <label className="checkbox">
// //           <input type="checkbox" defaultChecked />
// //           Send me special offers, personalized recommendations, and learning tips.
// //         </label>

// //         <button className="continue-btn">
// //           Continue
// //         </button>

// //         {/* Divider */}
// //         <div className="divider">
// //           Other sign up options
// //         </div>

// //         {/* Social Signup */}
// //         <div className="social-buttons">

// //           {/* Google */}
// //           <a
// //             href="https://accounts.google.com/signin"
// //             target="_blank"
// //             rel="noopener noreferrer"
// //             className="social-btn"
// //           >
// //             <img src="/google.svg" alt="Google sign in" />
// //           </a>

// //           {/* Facebook */}
// //           <a
// //             href="https://www.facebook.com/login"
// //             target="_blank"
// //             rel="noopener noreferrer"
// //             className="social-btn"
// //           >
// //             <img src="/facebook.png" alt="Facebook sign in" />
// //           </a>

// //           {/* Apple */}
// //           <a
// //             href="https://appleid.apple.com/sign-in"
// //             target="_blank"
// //             rel="noopener noreferrer"
// //             className="social-btn"
// //           >
// //             <img src="/apple.png" alt="Apple sign in" />
// //           </a>

// //         </div>

// //       </div> {/* ✅ Missing closing div fixed */}

// //     </section>
// //   );
// // };

// "use client";

// import { useState, useMemo } from "react";
// import { validatePassword } from "../../../utils/validatePassword";
// import Image from "next/image";
// import "./SignupSection.css";
// import countryList from "react-select-country-list";
// import { signupStudent } from "../services/StudentSignupApi";

// export const SignupSection = () => {
//   const countries = useMemo(() => countryList().getData(), []);

//   const [firstName, setFirstName] = useState("");
//   const [lastName, setLastName] = useState("");
//   const [country, setCountry] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const [passwordErrors, setPasswordErrors] = useState<string[]>([]);

//   // Define all rules for display
//   const passwordRules = [
//     { key: "length", text: "At least 6 characters" },
//     { key: "uppercase", text: "At least one uppercase letter" },
//     { key: "lowercase", text: "At least one lowercase letter" },
//     { key: "number", text: "At least one number" },
//     { key: "special", text: "At least one special character" },
//   ];

//   const checkPasswordRules = (pwd: string) => {
//     const errors: string[] = [];
//     if (pwd.length < 6) errors.push("length");
//     if (!/[A-Z]/.test(pwd)) errors.push("uppercase");
//     if (!/[a-z]/.test(pwd)) errors.push("lowercase");
//     if (!/[0-9]/.test(pwd)) errors.push("number");
//     if (!/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) errors.push("special");
//     setPasswordErrors(errors);
//   };

//   const handleSignup = async () => {
//     if (passwordErrors.length > 0) {
//       alert("Please fix your password errors before signing up.");
//       return;
//     }

//     const data = { email, first_name: firstName, last_name: lastName, password, country };
//     const result = await signupStudent(data);


//     if (result.success) {
//       // ✅ Store email in localStorage for OTP verification page
//       localStorage.setItem("signupEmail", email);

//     if (result.success) {
//       window.location.href = "/verify";
//     } else {
//       if (result.errors.email) {
//         alert(result.errors.email[0]);
//       } else if (result.errors.password) {
//         alert(result.errors.password[0]);
//       } else {
//         alert("Signup failed. Please check your input.");
//       }
//     }
//   };

//   return (
//     <section id="signup" className="signup-container">
//       <div className="signup-image">
//         <Image
//           src="/Studying-cuate.svg"
//           alt="Signup illustration"
//           width={400}
//           height={400}
//         />
//       </div>

//       <div className="signup-form">
//         <h2>Sign up with email</h2>

//         <input
//           type="text"
//           placeholder="First name"
//           value={firstName}
//           onChange={(e) => setFirstName(e.target.value)}
//         />

//         <input
//           type="text"
//           placeholder="Last name"
//           value={lastName}
//           onChange={(e) => setLastName(e.target.value)}
//         />

//         <select value={country} onChange={(e) => setCountry(e.target.value)}>
//           <option value="">Select your country</option>
//           {countries.map((c) => (
//             <option key={c.value} value={c.label}>
//               {c.label}
//             </option>
//           ))}
//         </select>

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => {
//             setPassword(e.target.value);
//             checkPasswordRules(e.target.value);
//           }}
//         />

//         {/* Real-time password rules */}
//         <ul className="password-rules">
//           {passwordRules.map((rule) => (
//             <li
//               key={rule.key}
//               style={{ color: passwordErrors.includes(rule.key) ? "red" : "green" }}
//             >
//               {rule.text}
//             </li>
//           ))}
//         </ul>

//         <label className="checkbox">
//           <input type="checkbox" defaultChecked />
//           Send me special offers, personalized recommendations, and learning tips.
//         </label>

//         <button className="continue-btn" onClick={handleSignup}>
//           Continue
//         </button>

//         <div className="divider">Other sign up options</div>

//         <div className="social-buttons">
//           <a
//             href="https://accounts.google.com/signin"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="social-btn"
//           >
//             <img src="/google.svg" alt="Google sign in" />
//           </a>
//           <a
//             href="https://www.facebook.com/login"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="social-btn"
//           >
//             <img src="/facebook.png" alt="Facebook sign in" />
//           </a>
//           <a
//             href="https://appleid.apple.com/sign-in"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="social-btn"
//           >
//             <img src="/apple.png" alt="Apple sign in" />
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// };

"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import "./SignupSection.css";
import countryList from "react-select-country-list";
import { signupStudent } from "../services/StudentSignupApi";

export const SignupSection = () => {
  const countries = useMemo(() => countryList().getData(), []);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [country, setCountry] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
    if (passwordErrors.length > 0) {
      alert("Please fix your password errors before signing up.");
      return;
    }

    const data = { email, first_name: firstName, last_name: lastName, password, country };
    const result = await signupStudent(data);

    if (result.success) {
      localStorage.setItem("signupEmail", email); // store email for OTP page
      window.location.href = "/verify";
    } else {
      if (result.errors?.email) alert(result.errors.email[0]);
      else if (result.errors?.password) alert(result.errors.password[0]);
      else alert("Signup failed. Please check your input.");
    }
  };

  return (
    <section id="signup" className="signup-container">
      <div className="signup-image">
        <Image
          src="/Studying-cuate.svg"
          alt="Signup illustration"
          width={400}
          height={400}
        />
      </div>

      <div className="signup-form">
        <h2>Sign up with email</h2>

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

        <label className="checkbox">
          <input type="checkbox" defaultChecked />
          Send me special offers, personalized recommendations, and learning tips.
        </label>

        <button className="continue-btn" onClick={handleSignup}>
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
    </section>
  );
};