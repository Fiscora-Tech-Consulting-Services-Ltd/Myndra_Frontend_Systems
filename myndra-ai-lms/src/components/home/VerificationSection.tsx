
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

  // Load email from localStorage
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

      console.log("🔍 FULL VERIFY RESPONSE:", result);

      if (!result?.success) {
        const message =
          result?.errors?.message ||
          "Failed to verify OTP. Please try again.";
        setStatusMessage(message);
        setStatusColor("red");
        return;
      }

      // Handle tokens correctly for your Django backend
      const accessToken = result?.data?.access || result?.data?.access_token;
      const refreshToken = result?.data?.refresh || result?.data?.refresh_token;

      if (!accessToken) {
        console.error("❌ No access token in response:", result);
        setStatusMessage("Authentication failed. Please try again.");
        setStatusColor("red");
        return;
      }

      // Store tokens
      localStorage.setItem("access_token", accessToken);
      if (refreshToken) localStorage.setItem("refresh_token", refreshToken);

      // Cleanup & redirect
      localStorage.removeItem("signupEmail");
      setStatusMessage("Email verified successfully!");
      setStatusColor("green");

      router.push("/onboarding/field");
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
      const result = await resendOtp({ email });

      if (result.success) {
        setStatusMessage("A new OTP has been sent to your email.");
        setStatusColor("green");
      } else {
        setStatusMessage(
          result.errors?.message ||
          "Failed to resend OTP. Try again."
        );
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

  return (
    <div className="verify-container">
      <h1>Check your inbox</h1>

      {email ? (
        <p>
          An OTP has been sent to <strong>{email}</strong>.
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
        <p style={{ color: statusColor, marginBottom: "15px" }}>
          {statusMessage}
        </p>
      )}

      <button onClick={handleVerify} disabled={isLoading || !email}>
        {isLoading ? "Verifying..." : "Verify"}
      </button>

      <p>
        Didn’t receive the code?{" "}
        <span
          style={{
            cursor: isLoading ? "not-allowed" : "pointer",
            color: "blue",
          }}
          onClick={handleResend}
        >
          Resend code
        </span>
      </p>
    </div>
  );
}