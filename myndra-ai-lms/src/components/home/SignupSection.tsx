// import Image from "next/image";
// import "./SignupSection.css";

// export const SignupSection = () => {
//   return (
//     <section id="signup" className="signup-container">

//       {/* Illustration */}
//       <div className="signup-image">
//         <Image
//           src="/Studying-cuate.svg"
//           alt="Signup illustration"
//           width={400}
//           height={400}
//         />
//       </div>

//       {/* Signup Form */}
//       <div className="signup-form">

//         <h2>Sign up with email</h2>

//         <input type="text" placeholder="Full name" />
//         <input type="email" placeholder="Email" />

//         <label className="checkbox">
//           <input type="checkbox" defaultChecked />
//           Send me special offers, personalized recommendations, and learning tips.
//         </label>

//         <button className="continue-btn">
//           Continue
//         </button>

//         {/* Divider */}
//         <div className="divider">
//           Other sign up options
//         </div>

//         {/* Social Signup */}
//         <div className="social-buttons">

//           {/* Google */}
//           <a
//             href="https://accounts.google.com/signin"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="social-btn"
//           >
//             <img src="/google.svg" alt="Google sign in" />
//           </a>

//           {/* Facebook */}
//           <a
//             href="https://www.facebook.com/login"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="social-btn"
//           >
//             <img src="/facebook.png" alt="Facebook sign in" />
//           </a>

//           {/* Apple */}
//           <a
//             href="https://appleid.apple.com/sign-in"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="social-btn"
//           >
//             <img src="/apple.png" alt="Apple sign in" />
//           </a>

//         </div>

//       </div> {/* ✅ Missing closing div fixed */}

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

  const handleSignup = async () => {
    try {

      await signupStudent({
        email,
        first_name: firstName,
        last_name: lastName,
        password,
        country
      });

      window.location.href = "/verify";

    } catch (error) {
      console.error(error);
      alert("Signup failed");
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

        {/* Country dropdown */}
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        >
          <option value="">Select your country</option>

          {countries.map((country) => (
            <option key={country.value} value={country.label}>
              {country.label}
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
          onChange={(e) => setPassword(e.target.value)}
        />

        <label className="checkbox">
          <input type="checkbox" defaultChecked />
          Send me special offers, personalized recommendations, and learning tips.
        </label>

        <button className="continue-btn" onClick={handleSignup}>
          Continue
        </button>

        <div className="divider">
          Other sign up options
        </div>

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
