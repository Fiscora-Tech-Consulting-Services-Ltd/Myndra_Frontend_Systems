// "use client";

// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { submitFirstStepSelection } from "../services/InstructorFirstStepApi";
// import "./TeacherFirstStep.css";

// export default function FirstStep() {
//   const router = useRouter();

//   const [selectedOption, setSelectedOption] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   // ✅ SAME AUTH STRUCTURE
//   const [token, setToken] = useState<string | null>(null);
//   const [isCheckingAuth, setIsCheckingAuth] = useState(true);

//   const options = [
//     "In person, informally",
//     "In person, professionally",
//     "Online",
//     "Other",
//   ];

//   useEffect(() => {
//     const storedToken = localStorage.getItem("access_token");

//     if (!storedToken) {
//       alert("Session expired. Please login again.");
//       router.push("/login");
//       return;
//     }

//     setToken(storedToken);
//     setIsCheckingAuth(false);
//   }, [router]);

//   const handleSubmit = async () => {
//     if (!selectedOption) {
//       alert("Please select an option");
//       return;
//     }

//     if (!token) {
//       alert("Authentication token missing.");
//       return;
//     }

//     setIsLoading(true);

//     try {
//       const result = await submitFirstStepSelection(
//         { option: selectedOption },
//         token
//       );

//       if (result?.success) {
//         router.push("/next-step");
//       } else {
//         alert(result?.errors?.message || "Failed to save selection.");
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Something went wrong.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   if (isCheckingAuth) return <p>Loading...</p>;

//   return (
//     <div className="page">
//       {/* TOP NAV */}
//       <div className="udemy-navbar">
//         <div className="logo">udemy</div>
//         <div className="step">Step 1 of 3</div>
//         <div className="exit" onClick={() => router.push("/")}>
//           Exit
//         </div>
//       </div>

//       {/* PROGRESS BAR */}
//       <div className="progress-bar">
//         <div className="progress-fill" />
//       </div>

//       {/* CONTENT */}
//       <div className="content">
//         <div className="left">
//           <h1>Share your knowledge</h1>
//           <p className="subtitle">
//             Udemy courses are video-based experiences that give students the
//             chance to learn actionable skills. Whether you have experience
//             teaching, or it’s your first time, we’ll help you package your
//             knowledge into an online course that improves student lives.
//           </p>

//           <h3>What kind of teaching have you done before?</h3>

//           <div className="options-container">
//             {options.map((option) => (
//               <div
//                 key={option}
//                 className={`option ${
//                   selectedOption === option ? "selected" : ""
//                 }`}
//                 onClick={() => setSelectedOption(option)}
//               >
//                 <span className="radio" />
//                 {option}
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* RIGHT ILLUSTRATION */}
//         <div className="right">
//           <img src="/teaching-illustration.png" alt="illustration" />
//         </div>
//       </div>

//       {/* ✅ FIXED BUTTONS (same pattern as CertSelection) */}
//       <button
//         className="back-btn"
//         onClick={() => router.back()}
//       >
//         Back
//       </button>

//       <button
//         className="next-btn"
//         onClick={handleSubmit}
//         disabled={isLoading}
//       >
//         {isLoading ? "Continuing..." : "Continue"}
//       </button>
//     </div>
//   );
// }

"use client";

import { useRouter } from "next/navigation";
import "./Instructor.css";

export default function InstructorLayout({
  children,
  step,
  progress,
  onNext,
  onBack,
  disableNext,
  loading
}: any) {
  const router = useRouter();

  return (
    <div className="page">
      {/* NAVBAR */}
      <div className="udemy-navbar">
        <div className="logo">Myndra</div>

        <div className="step">Step {step} of 3</div>

        <div className="exit" onClick={() => router.push("/")}>
          Exit
        </div>
      </div>

      {/* PROGRESS */}
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: progress }}
        />
      </div>

      {/* CONTENT */}
      {children}

      {/* FOOTER BUTTONS */}
      <div className="bottom-bar">
        {step > 1 ? (
          <button className="prev-btn" onClick={onBack}>
            Previous
          </button>
        ) : <div />}

        <button
          className="continue-btn"
          onClick={onNext}
          disabled={disableNext || loading}
        >
          {loading ? "Continuing..." : "Continue"}
        </button>
      </div>
    </div>
  );
}