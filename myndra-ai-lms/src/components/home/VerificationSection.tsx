"use client";

import "./VerificationSection.css";
import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import { verifyOtp, resendOtp } from "../services/StudentVerificationApi";

export function VerificationSection() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams?.get("email") || "";

  const [code, setCode] = useState<string>("");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [statusColor, setStatusColor] = useState<string>(""); // "red", "green", "blue"
  const [isResending, setIsResending] = useState(false);

  // Verify OTP
  const handleVerify = async (): Promise<void> => {
    if (code.length !== 6) {
      setStatusMessage("Enter a valid 6-digit code");
      setStatusColor("red");
      return;
    }

    try {
      const result = await verifyOtp({ email, code });

      if (result.success) {
        setStatusMessage("Email verified successfully!");
        setStatusColor("green");

        setTimeout(() => router.push("/onboarding/field"), 2000);
      } else {
        setStatusMessage(result.message || "Failed to verify OTP. Please try again.");
        setStatusColor("red");
      }
    } catch (err) {
      setStatusMessage("Error verifying OTP. Please try again.");
      setStatusColor("red");
    }
  };

  // Resend OTP
  const handleResend = async (): Promise<void> => {
    if (!email || isResending) return;

    setIsResending(true);
    setStatusMessage("Resending OTP...");
    setStatusColor("blue");

    try {
      const result = await resendOtp({ email });

      if (result.success) {
        setStatusMessage("A new OTP has been sent to your email!");
        setStatusColor("green");
      } else {
        setStatusMessage(result.message || "Failed to resend OTP. Please try again.");
        setStatusColor("red");
      }
    } catch (err) {
      setStatusMessage("Failed to resend OTP. Please try again.");
      setStatusColor("red");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="verify-container">
      <h1>Check your inbox</h1>
      <p>
        Enter the 6-digit code we sent to <strong>{email}</strong>
      </p>

      <input
        type="text"
        placeholder="6-digit code"
        maxLength={6}
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      {statusMessage && (
        <p style={{ color: statusColor, marginBottom: "15px" }}>{statusMessage}</p>
      )}

      <button onClick={handleVerify}>Verify</button>

      <p>
        Didn’t receive the code?{" "}
        <span
          style={{
            color: "#2563eb",
            cursor: isResending ? "not-allowed" : "pointer",
            pointerEvents: isResending ? "none" : "auto",
          }}
          onClick={handleResend}
        >
          {isResending ? "Resending..." : "Resend code"}
        </span>
      </p>
    </div>
  );
}