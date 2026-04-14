// services/TeacherLoginApi.ts
import axios from "axios";

interface LoginData {
  email: string;
  password: string;
}

export const loginUser = async (data: LoginData) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}api/v1/login`,
      data
    );

    return {
      success: true,
      data: response.data, // 👈 contains access, refresh, user
    };

  } catch (error: any) {
    return {
      success: false,
      errors: error.response?.data || {
        message: "Network error",
      },
    };
  }
};