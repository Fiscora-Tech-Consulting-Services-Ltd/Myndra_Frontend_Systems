import axios from "axios";

interface SecondStepData {
  option: string;
}

export const submitSecondStepSelection = async (
  data: SecondStepData,
  token: string
) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/instructor/second-step`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return { success: true, data: response.data };
  } catch (error: any) {
    console.error("Second step error:", error.response?.data || error);
    return { success: false, errors: error.response?.data };
  }
};