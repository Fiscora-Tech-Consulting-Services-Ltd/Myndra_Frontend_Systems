// services/StudentSignupApi.ts
import axios from "axios";

interface SignupData {
  email: string;
  first_name: string;
  last_name: string;
  password: string;
  country: string;
}



// Signup function
export const signupStudent = async (data: SignupData) => {
  try {
    const response = await axios.post("https://myndra-backend-system-qyrq.onrender.com/api/v1/student/signup", data);
    return { success: true, data: response.data };
  } catch (error: any) {
    const errors = error.response?.data;
    return { success: false, errors };
  }
};

