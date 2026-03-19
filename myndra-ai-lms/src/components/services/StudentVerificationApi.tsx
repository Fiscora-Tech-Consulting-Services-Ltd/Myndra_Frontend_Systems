// services/StudentVerificationApi.ts
import axios from "axios";

interface VerifyOtpData {
  email: string;
  code: string;
}

// OTP verification function using axios directly
export const verifyOtp = async (data: VerifyOtpData) => {
  try {
    const payload = { email: data.email.trim(), otp: data.code.trim() }; // note 'otp' instead of 'code'
    const response = await axios.post(
      "https://myndra-backend-system-qyrq.onrender.com/api/v1/student/verify-otp",
      payload
    );
    return { success: true, data: response.data };
  } catch (error: any) {
    console.error("OTP verification error:", error.response?.data || error);
    return { success: false, errors: error.response?.data };
  }
};