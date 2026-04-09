// services/TeacherResendApi.ts
import axios from "axios";

interface ResendOtpData {
  email: string;
}

// Resend OTP function
export const resendInstructorOtp = async (data: ResendOtpData) => {
  try {
    const payload = {
      email: data.email.trim(),
    };

    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}api/v1/instructor/resend-otp`,
      payload
    );

    console.log("🔥 FULL AXIOS RESPONSE:", response);
    console.log("🔥 RESPONSE.DATA:", response.data);

    return { success: true, data: response.data };

  } catch (error: any) {
    console.error("Resend OTP error:", error.response?.data || error);
    return { success: false, errors: error.response?.data };
  }
};