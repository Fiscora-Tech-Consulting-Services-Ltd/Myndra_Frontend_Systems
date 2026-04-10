import axios from "axios";

interface FirstStepData {
  option: string;
}

// Call this from your FirstStep component
export const submitFirstStepSelection = async (data: FirstStepData, token: string) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/instructor/first-step`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // token from localStorage
        },
      }
    );

    return { success: true, data: response.data };
  } catch (error: any) {
    console.error("First step submission error:", error.response?.data || error);
    return { success: false, errors: error.response?.data };
  }
};