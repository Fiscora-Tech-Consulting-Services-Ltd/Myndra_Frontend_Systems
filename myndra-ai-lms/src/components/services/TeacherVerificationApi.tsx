// services/TeacherVerificationApi.ts
import axios from "axios";

interface VerifyOtpData {
  email: string;
  code: string;
}

// OTP verification function using axios directly
export const verifyInstructorOtp = async (data: VerifyOtpData) => {
  try {
    const payload = {
      email: data.email.trim(),
      otp: data.code.trim(),
    };

    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}api/v1/instructor/verify-otp`,
      payload
    );

    console.log("🔥 FULL AXIOS RESPONSE:", response);
    console.log("🔥 RESPONSE.DATA:", response.data);

    return { success: true, data: response.data };

  } catch (error: any) {
    console.error("OTP verification error:", error.response?.data || error);
    return { success: false, errors: error.response?.data };
  }
};