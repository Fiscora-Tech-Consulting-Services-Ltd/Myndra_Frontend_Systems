"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { verifyInstructorOtp } from "../services/TeacherVerificationApi";
import { resendInstructorOtp } from "../services/TeacherResendApi";
import "./TeacherVerification.css";

export function InstructorVerificationSection() {
  const router = useRouter();

  const [email, setEmail] = useState<string>("");
  const [code, setCode] = useState<string>("");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [statusColor, setStatusColor] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [token, setToken] = useState<string | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // ✅ Load email from localStorage
  useEffect(() => {
    const storedEmail = localStorage.getItem("signupEmail");
    if (storedEmail) {
      setEmail(storedEmail);
    } else {
      setStatusMessage("Email not found. Please signup again.");
      setStatusColor("red");
    }
  }, []);

  // ✅ Check if token already exists (optional)
  useEffect(() => {
    const storedToken = localStorage.getItem("access_token");
    if (storedToken) {
      setToken(storedToken);
    }
    setIsCheckingAuth(false);
  }, []);

  const handleVerify = async (): Promise<void> => {
    if (!email) {
      setStatusMessage("Email is missing. Please signup again.");
      setStatusColor("red");
      return;
    }

    const trimmedCode = code.trim();
    if (trimmedCode.length !== 6) {
      setStatusMessage("Enter a valid 6-digit code");
      setStatusColor("red");
      return;
    }

    setIsLoading(true);
    setStatusMessage("");

    try {
      const result = await verifyInstructorOtp({ email, code: trimmedCode });
      console.log("🔍 VERIFY RESPONSE:", result);

      if (!result?.success) {
        setStatusMessage(result?.errors?.message || "Failed to verify OTP.");
        setStatusColor("red");
        return;
      }

      // ✅ Store tokens in localStorage
      const accessToken = result?.data?.access || result?.data?.access_token;
      const refreshToken = result?.data?.refresh || result?.data?.refresh_token;

      if (!accessToken) {
        setStatusMessage("Authentication failed. Please try again.");
        setStatusColor("red");
        return;
      }

      localStorage.setItem("access_token", accessToken);
      if (refreshToken) localStorage.setItem("refresh_token", refreshToken);

      // ✅ Update token state
      setToken(accessToken);

      // Cleanup
      localStorage.removeItem("signupEmail");
      setStatusMessage("Email verified successfully!");
      setStatusColor("green");

      router.push("/instructor/step-1"); // redirect after success
    } catch (err) {
      console.error("Unexpected error:", err);
      setStatusMessage("An unexpected error occurred. Try again later.");
      setStatusColor("red");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email) return;

    setIsLoading(true);
    setStatusMessage("");

    try {
      const result = await resendInstructorOtp({ email });
      if (result.success) {
        setStatusMessage("A new OTP has been sent to your email.");
        setStatusColor("green");
      } else {
        setStatusMessage(result.errors?.message || "Failed to resend OTP.");
        setStatusColor("red");
      }
    } catch (err) {
      console.error(err);
      setStatusMessage("An unexpected error occurred.");
      setStatusColor("red");
    } finally {
      setIsLoading(false);
    }
  };

  if (isCheckingAuth) {
    return <p>Loading...</p>;
  }

  return (
    <div className="verify-container">
      <h1>Check your inbox</h1>
      {email ? (
        <p>An OTP has been sent to <strong>{email}</strong>.</p>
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
          style={{ cursor: isLoading ? "not-allowed" : "pointer", color: "blue" }}
          onClick={handleResend}
        >
          Resend code
        </span>
      </p>
    </div>
  );
}