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
export const signupTeacher = async (data: SignupData) => {
  try {
    const response = await axios.post(
  `${process.env.NEXT_PUBLIC_API_URL}api/v1/instructor/signup`,
  data
);
    return { success: true, data: response.data };
  } catch (error: any) {
    const errors = error.response?.data;
    return { success: false, errors };
  }
};

