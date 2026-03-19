// "use client";

// import "./VerificationSection.css";
// import { useRouter } from "next/navigation";
// import { useState, useEffect } from "react";
// import { verifyOtp } from "../services/StudentVerificationApi";

// export function VerificationSection() {
//   const router = useRouter();

//   const [email, setEmail] = useState<string>("");
//   const [code, setCode] = useState<string>("");
//   const [statusMessage, setStatusMessage] = useState<string>("");
//   const [statusColor, setStatusColor] = useState<string>("");
//   const [isLoading, setIsLoading] = useState<boolean>(false);

//   // Load email from localStorage when component mounts
//   useEffect(() => {
//     const storedEmail = localStorage.getItem("signupEmail");
//     if (storedEmail) {
//       setEmail(storedEmail);
//     } else {
//       setStatusMessage("Email not found. Please signup again.");
//       setStatusColor("red");
//     }
//   }, []);

//   const handleVerify = async (): Promise<void> => {
//     const trimmedCode = code.trim();

//     if (!email) {
//       setStatusMessage("Email is missing. Please signup again.");
//       setStatusColor("red");
//       return;
//     }

//     if (trimmedCode.length !== 6) {
//       setStatusMessage("Enter a valid 6-digit code");
//       setStatusColor("red");
//       return;
//     }

//     setIsLoading(true);
//     setStatusMessage("");

//     try {
//       const result = await verifyOtp({ email, code: trimmedCode });

//       if (result.success) {
//         setStatusMessage("Email verified successfully!");
//         setStatusColor("green");

//         // Clear the stored email once verified
//         localStorage.removeItem("signupEmail");

//         setTimeout(() => router.push("/onboarding/field"), 2000);
//       } else {
//         setStatusMessage(result.message || "Failed to verify OTP. Please try again.");
//         setStatusColor("red");
//       }
//     } catch (err) {
//       console.error(err);
//       setStatusMessage("An unexpected error occurred. Try again later.");
//       setStatusColor("red");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="verify-container">
//       <h1>Check your inbox</h1>

//       {email ? (
//         <p>
//           An OTP has been sent to this email: <strong>{email}</strong>. Kindly verify to continue.
//         </p>
//       ) : (
//         <p style={{ color: "gray" }}>Loading your email...</p>
//       )}

//       <input
//         type="text"
//         placeholder="6-digit code"
//         maxLength={6}
//         value={code}
//         onChange={(e) => setCode(e.target.value)}
//         disabled={isLoading || !email}
//       />

//       {statusMessage && (
//         <p style={{ color: statusColor, marginBottom: "15px" }}>{statusMessage}</p>
//       )}

//       <button onClick={handleVerify} disabled={isLoading || !email}>
//         {isLoading ? "Verifying..." : "Verify"}
//       </button>

//       <p>
//         Didn’t receive the code?{" "}
//         <span style={{ cursor: "not-allowed", opacity: 0.5 }}>Resend code</span>
//       </p>
//     </div>
//   );
// }

"use client";

import "./VerificationSection.css";
import { resendOtp } from "../services/StudentResendApi";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { verifyOtp } from "../services/StudentVerificationApi";

export function VerificationSection() {
  const router = useRouter();

  const [email, setEmail] = useState<string>("");
  const [code, setCode] = useState<string>("");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [statusColor, setStatusColor] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Load email from localStorage when component mounts
  useEffect(() => {
    const storedEmail = localStorage.getItem("signupEmail");
    if (storedEmail) {
      setEmail(storedEmail);
    } else {
      setStatusMessage("Email not found. Please signup again.");
      setStatusColor("red");
    }
  }, []);

  const handleVerify = async (): Promise<void> => {
    const trimmedCode = code.trim();

    if (!email) {
      setStatusMessage("Email is missing. Please signup again.");
      setStatusColor("red");
      return;
    }

    if (trimmedCode.length !== 6) {
      setStatusMessage("Enter a valid 6-digit code");
      setStatusColor("red");
      return;
    }

    setIsLoading(true);
    setStatusMessage("");

    try {
      const result = await verifyOtp({ email, code: trimmedCode });

      if (result.success) {
        setStatusMessage("Email verified successfully!");
        setStatusColor("green");

        // Clear stored email after verification
        localStorage.removeItem("signupEmail");

        setTimeout(() => router.push("/onboarding/field"), 2000);
      } else {
        // Use the error message from the axios-based service
        const message =
          result.errors?.message || "Failed to verify OTP. Please try again.";
        setStatusMessage(message);
        setStatusColor("red");
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      setStatusMessage("An unexpected error occurred. Try again later.");
      setStatusColor("red");
    } finally {
      setIsLoading(false);
    }
  };

  // Inside your component
const handleResend = async () => {
  if (!email) return;

  setIsLoading(true);
  setStatusMessage("");
  try {
    const result = await resendOtp({ email });
    if (result.success) {
      setStatusMessage("A new OTP has been sent to your email.");
      setStatusColor("green");
    } else {
      setStatusMessage(result.errors?.message || "Failed to resend OTP. Try again.");
      setStatusColor("red");
    }
  } catch (err) {
    console.error(err);
    setStatusMessage("An unexpected error occurred. Try again later.");
    setStatusColor("red");
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="verify-container">
      <h1>Check your inbox</h1>

      {email ? (
        <p>
          An OTP has been sent to this email: <strong>{email}</strong>. Kindly verify to continue.
        </p>
      ) : (
        <p style={{ color: "gray" }}>Loading your email...</p>
      )}

      <input
        type="text"
        placeholder="6-digit code"
        maxLength={6}
        value={code}
        onChange={(e) => setCode(e.target.value)}
        disabled={isLoading || !email}
      />

      {statusMessage && (
        <p style={{ color: statusColor, marginBottom: "15px" }}>{statusMessage}</p>
      )}

      <button onClick={handleVerify} disabled={isLoading || !email}>
        {isLoading ? "Verifying..." : "Verify"}
      </button>

      <p>
        Didn’t receive the code?{" "}
        <span
          className="resend-link"
          style={{ cursor: isLoading ? "not-allowed" : "pointer", color: "blue" }}
          onClick={handleResend}
        >
         Resend code
        </span>
      </p>
    </div>
  );
}