import axios from "axios";

interface ResendOtpData {
  email: string;
}

// Resend OTP function
export const resendOtp = async (data: ResendOtpData) => {
  try {
    const payload = { email: data.email.trim() };
    const response = await axios.post(
      "https://myndra-backend-system-qyrq.onrender.com/api/v1/student/resend-otp",
      payload
    );

    return { success: true, data: response.data };
  } catch (error: any) {
    console.error("Resend OTP error:", error.response?.data || error);
    return { success: false, errors: error.response?.data };
  }
};