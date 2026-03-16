import api from "../../../lib/api";

interface SignupData {
  email: string;
  first_name: string;
  last_name: string;
  password: string;
  country: string;
}

export const signupStudent = async (data: SignupData) => {
  const response = await api.post("/student/signup", data);
  return response.data;
};
