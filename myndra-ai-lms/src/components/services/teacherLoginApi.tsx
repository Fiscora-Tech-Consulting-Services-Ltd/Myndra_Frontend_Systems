// services/TeacherLoginApi.ts
import axios from "axios";

interface LoginData {
  email: string;
  password: string;
}

export const loginTeacher = async (data: LoginData) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}api/v1/instructor/login`,
      data
    );

    return { success: true, data: response.data };
  } catch (error: any) {
    const errors = error.response?.data;
    return { success: false, errors };
  }
};