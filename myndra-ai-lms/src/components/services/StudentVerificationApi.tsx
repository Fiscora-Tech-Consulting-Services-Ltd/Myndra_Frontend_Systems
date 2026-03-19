import api from "../../../lib/api";
import axios from "axios";

interface VerifyOtpData {
  email: string;
  code: string;
}

interface  OtpRequest{
  email: string;
}

export const verifyOtp = async (data: VerifyOtpData) => {
  try {
    const response = await api.post("/api/v1/student/verify-otp", data);
    return response.data; // { success: true/false, message: "..." }
  } catch (error: any) {
    console.error(error);
    return { success: false, message: "Error verifying OTP" };
  }
};


export const resendOtp = async (data: OtpRequest) => {
  try {
    const response = await axios.post(
      "http://127.0.0.1:8000/api/v1/student/resend-otp/",
      data
    );
    return { success: true, message: response.data.message };
  } catch (error: any) {
    return { success: false, message: error.response?.data?.message };
  }
};