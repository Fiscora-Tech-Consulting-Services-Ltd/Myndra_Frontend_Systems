import axios from "axios";

interface ThirdStepData {
  option: string;
}

export const submitThirdStepSelection = async (
  data: ThirdStepData,
  token: string
) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/instructor/third-step`,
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
    console.error("Third step error:", error.response?.data || error);
    return { success: false, errors: error.response?.data };
  }
};